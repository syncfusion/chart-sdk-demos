ej.base.enableRipple(window.ripple)
/*
 * Wrap the entire module body in an IIFE so every `var`
 * and `function` declared below lives in this file's
 * closure, not on the global object. Without this, the
 * `var stockChart = null;` declaration at the top of
 * this file is a global property, and the live-candlestick
 * sample's module also declares `var stockChart = null;`
 * as a global property at its top level. Both files then
 * share the same `stockChart` global, so when one sample
 * re-evaluates its module (the registry teardown removes
 * and re-adds the <script> tag), the freshly re-run
 * `var stockChart = null;` clobbers the OTHER sample's
 * `stockChart` reference, causing setData() / addPoint()
 * to silently no-op against a chart the user can still
 * see on screen (the "frozen candle" bug). Hoisting
 * the entire module into a closure eliminates the
 * collision entirely. The `this.default` function we
 * attach is the only export; everything else (state,
 * helpers, websocket, timers) stays private to this
 * sample.
 */
(function () {
'use strict';

/*
 * The sample browser evaluates this file as a plain
 * function call, so once we enter the IIFE the bare
 * keyword `this` is `undefined` under 'use strict'. The
 * contract this file relies on is that
 * ` ... }` assigns the entry
 * point onto whatever object the sample browser passes
 * in (usually `window` or its own `default` host). Capture
 * that host here, before strict-mode makes `this`
 * undefined, so the assignment at the bottom of the file
 * still works. If we somehow ran without an outer host,
 * fall back to `window` so the assignment is at least a
 * no-op rather than a TypeError.
 */
var moduleHost = (typeof this !== 'undefined' && this) || window;

/*
 * =====================================================
 * CONFIGURATION
 * =====================================================
 */

var SYMBOL = 'BTCUSDT';

/*
 * Historical data uses one-minute candles.
 * Each trade between 10:30:00.000 and 10:30:59.999
 * belongs to the candle whose x = 10:30:00.000.
 */
var HISTORICAL_INTERVAL = '1m';

/*
 * Width of a one-minute candle in milliseconds.
 */
var CANDLE_INTERVAL_MS = 60 * 1000;

/*
 * One hour in milliseconds - the rolling window length
 * applied after every new live minute.
 */
var ONE_HOUR_MS = 60 * 60 * 1000;

/*
 * One hour contains 60 one-minute candles.
 */
var MAX_CANDLES = 60;

/*
 * Binance public REST URL.
 */
var REST_URL = 'https://data-api.binance.vision/api/v3/klines';

/*
 * Binance aggregate-trade WebSocket.
 * Multiple trades may arrive during the same minute.
 */
var SOCKET_URL =
    'wss://stream.binance.com:9443/ws/' +
    SYMBOL.toLowerCase() +
    '@aggTrade';

/*
 * Animation duration (ms) for setData - applied to the
 * current, in-progress candle.
 */
var UPDATE_ANIMATION_DURATION = 300;

/*
 * Animation duration (ms) for addPoint - applied to a
 * freshly minted one-minute candle.
 */
var ADD_ANIMATION_DURATION = 300;

/*
 * Reconnect delay (ms) when the WebSocket drops.
 */
var RECONNECT_DELAY_MS = 3000;

/*
 * =====================================================
 * APPLICATION STATE
 * =====================================================
 */

var stockData = [];
var stockChart = null;
var activeChart = null;

var socket = null;
var reconnectTimer = null;
var isPageClosing = false;

/*
 * Increments every time the sample is (re-)entered.
 * Captured by every WebSocket / reconnect / message
 * callback so stale callbacks from a previous mount
 * no-op against a new chart instance. This prevents
 * the "leaked state" bug where navigating from one
 * sample to another (or re-entering the same sample)
 * leaves the previous WebSocket firing setData() /
 * addPoint() against a destroyed StockChart.
 */
var sampleInstanceId = 0;

/*
 * Used to ignore duplicate aggregate trade messages
 * (Binance may re-deliver the latest trade after a
 * brief disconnect).
 */
var lastProcessedTradeId = null;

/*
 * =====================================================
 * HTML ELEMENT IDS
 * =====================================================
 *
 * Lookups happen inside each helper, not at module-load
 * time. The sample browser can inject the control section
 * after the JS module is evaluated, so a reference captured
 * at module load would point to a detached node and the
 * update would silently no-op.
 */

var ELEMENT_IDS = {
    connectionStatus: 'connection-status',
    candleStatus: 'candle-status',
    candleTime: 'candle-time',
    openValue: 'open-value',
    highValue: 'high-value',
    lowValue: 'low-value',
    closeValue: 'close-value',
    volumeValue: 'volume-value'
};

/*
 * =====================================================
 * DISPLAY HELPERS
 * =====================================================
 */

function setElementValue(elementId, value) {
    var el = document.getElementById(elementId);
    if (el) {
        el.textContent = value;
    }
}

function updateConnectionStatus(message, statusClass) {
    var el = document.getElementById(ELEMENT_IDS.connectionStatus);
    if (!el) {
        return;
    }
    el.textContent = message;
    el.className = 'connection-status ' + statusClass;
}

function updateMarketValues(candle, status) {
    if (!candle) {
        return;
    }
    setElementValue(
        ELEMENT_IDS.candleTime,
        candle.x.toLocaleString()
    );
    setElementValue(
        ELEMENT_IDS.openValue,
        candle.open.toFixed(2)
    );
    setElementValue(
        ELEMENT_IDS.highValue,
        candle.high.toFixed(2)
    );
    setElementValue(
        ELEMENT_IDS.lowValue,
        candle.low.toFixed(2)
    );
    setElementValue(
        ELEMENT_IDS.closeValue,
        candle.close.toFixed(2)
    );
    setElementValue(
        ELEMENT_IDS.volumeValue,
        candle.volume.toFixed(8)
    );
    setElementValue(
        ELEMENT_IDS.candleStatus,
        status
    );
}

/*
 * =====================================================
 * CANDLE HELPERS
 * =====================================================
 */

/*
 * Bucket a millisecond timestamp to the start of its UTC minute.
 *
 * Examples:
 *  10:30:05 -> 10:30:00
 *  10:30:17 -> 10:30:00
 *  10:30:42 -> 10:30:00
 *  10:30:59 -> 10:30:00
 *  10:31:00 -> 10:31:00
 */
function getCandleStart(timestamp) {
    return Math.floor(timestamp / CANDLE_INTERVAL_MS) * CANDLE_INTERVAL_MS;
}

/*
 * First trade received in a new UTC minute.
 * The first trade price becomes open, high, low and close.
 */
function createCandleFromTrade(trade) {
    var candleStart = getCandleStart(trade.timestamp);
    return {
        x: new Date(candleStart),
        open: trade.price,
        high: trade.price,
        low: trade.price,
        close: trade.price,
        volume: trade.quantity
    };
}

/*
 * Another trade inside the same UTC minute.
 * Open is preserved, close becomes the latest price, and
 * high / low are extended only when the new price is more
 * extreme than the current values.
 */
function updateCandleFromTrade(currentCandle, trade) {
    return {
        x: currentCandle.x,
        open: currentCandle.open,
        high: Math.max(currentCandle.high, trade.price),
        low: Math.min(currentCandle.low, trade.price),
        close: trade.price,
        volume: currentCandle.volume + trade.quantity
    };
}

/*
 * Map one Binance historical kline row to a CandleData object.
 *
 *     [openTime, open, high, low, close, volume, closeTime, ...]
 */
function mapHistoricalKline(kline) {
    return {
        x: new Date(Number(kline[0])),
        open: Number(kline[1]),
        high: Number(kline[2]),
        low: Number(kline[3]),
        close: Number(kline[4]),
        volume: Number(kline[5])
    };
}

function isValidCandle(candle) {
    return !!candle &&
        candle.x instanceof Date &&
        !isNaN(candle.x.getTime()) &&
        isFinite(candle.open) &&
        isFinite(candle.high) &&
        isFinite(candle.low) &&
        isFinite(candle.close) &&
        isFinite(candle.volume);
}

function removeDuplicateCandles(candles) {
    var map = {};
    candles.forEach(function (c) {
        map[c.x.getTime()] = c;
    });
    return Object.keys(map)
        .map(function (k) { return map[k]; })
        .sort(function (a, b) { return a.x.getTime() - b.x.getTime(); });
}

/*
 * =====================================================
 * HISTORICAL DATA
 * =====================================================
 */

/*
 * Loads the previous one hour of historical one-minute candles.
 * Returns a promise so initialization can chain the chart
 * creation step after the data is in place.
 */
function loadHistoricalData() {
    var endTime = Date.now();
    var startTime = endTime - ONE_HOUR_MS;

    var url =
        REST_URL +
        '?symbol=' + encodeURIComponent(SYMBOL) +
        '&interval=' + encodeURIComponent(HISTORICAL_INTERVAL) +
        '&startTime=' + startTime +
        '&endTime=' + endTime +
        '&limit=1000';
    console.log('Historical URL:', url);

    return fetch(url)
        .then(function (response) {
            if (!response.ok) {
                throw new Error(
                    'Historical request failed: ' +
                    response.status + ' ' + response.statusText
                );
            }
            return response.json();
        })
        .then(function (result) {
            if (!Array.isArray(result)) {
                throw new Error('Unexpected historical response.');
            }

            stockData = result
                .map(mapHistoricalKline)
                .filter(isValidCandle)
                .filter(function (candle) {
                    var time = candle.x.getTime();
                    return time >= startTime && time <= endTime;
                });

            stockData = removeDuplicateCandles(stockData);

            /*
             * Keep up to 60 one-minute candles.
             */
            stockData = stockData.slice(-MAX_CANDLES);

            if (!stockData.length) {
                throw new Error('No historical data was returned.');
            }

            updateMarketValues(
                stockData[stockData.length - 1],
                'Historical candle loaded'
            );
            console.log('Historical candle count:', stockData.length);
        });
}

/*
 * =====================================================
 * STOCK CHART
 * =====================================================
 */

function createStockChart() {
    stockChart = new ej.charts.StockChart({
        chartArea: { border: { width: 0 } },
        title: 'Bitcoin / USDT - Live Market Chart',
        primaryXAxis: {
            valueType: 'DateTime',
            lineStyle: { color: 'transparent' },
            labelFormat: 'HH:mm',
            majorGridLines: { width: 0 },
            crosshairTooltip: { enable: false }
        },
        primaryYAxis: {
            labelPosition: 'Outside',
            majorGridLines: { width: 0.5 },
            lineStyle: { color: 'transparent' },
            majorTickLines: { color: 'transparent', height: 0 },
            crosshairTooltip: { enable: false }
        },
        crosshair: { enable: false },
        tooltip: { enable: false, shared: false },
        series: [
            {
                dataSource: stockData.slice(),
                type: 'Candle',
                xName: 'x',
                open: 'open',
                high: 'high',
                low: 'low',
                close: 'close',
                volume: 'volume',
                name: SYMBOL,
                bullFillColor: '#26a69a',
                bearFillColor: '#ef5350',
                enableSolidCandles: true,
                border: { width: 1, color: 'Black' },
                lastValueLabel: {
                    enable: true,
                    dashArray: '3,2',
                    lineWidth: 0.5,
                    font: { size: '10px' }
                }
            }
        ],
        /*
         * Hide unrelated selector items.
         */
        seriesType: [],
        indicatorType: [],
        trendlineType: [],
        /*
         * All buttons use the same one-minute candle data.
         * Only the visible range changes.
         */
        periods: [
            { text: '15 Min', interval: 15, intervalType: 'Minutes', selected: true },
            { text: '30 Min', interval: 30, intervalType: 'Minutes' },
            { text: '1 Hr', interval: 60, intervalType: 'Minutes' }
        ],
        enableCustomRange: false,
        // custom code start
        load: function (args) {
            var selectedTheme = location.hash.split('/')[1];
            selectedTheme = selectedTheme ? selectedTheme : 'Fluent2';
            args.stockChart.theme = (selectedTheme.charAt(0).toUpperCase() +
                selectedTheme.slice(1)).replace(/-dark/i, 'Dark').replace(/contrast/i, 'Contrast').replace(/-highContrast/i, 'HighContrast');
        }
        // custom code end
    });
    stockChart.appendTo('#stockChart');
    activeChart = stockChart;
}


function disposeSample() {
    sampleInstanceId++;
    isPageClosing = false;

    if (reconnectTimer !== null) {
         clearTimeout(reconnectTimer);
        reconnectTimer = null;
    }
    if (socket) {
        try {
            socket.onclose = null;
            socket.onmessage = null;
            socket.onopen = null;
            socket.onerror = null;
            socket.close();
        } catch (e) {
            /* Already closed. */
        }
        socket = null;
    }

    activeChart = null;
    stockChart = null;
    stockData = [];
    lastProcessedTradeId = null;
}


function getCandleSeries() {
    if (
        stockChart &&
        stockChart.series &&
        stockChart.series.length &&
        typeof stockChart.series[0].setData === 'function' &&
        typeof stockChart.series[0].addPoint === 'function'
    ) {
        return stockChart.series[0];
    }
    if (
        stockChart &&
        stockChart.chart &&
        stockChart.chart.series &&
        stockChart.chart.series.length &&
        typeof stockChart.chart.series[0].setData === 'function' &&
        typeof stockChart.chart.series[0].addPoint === 'function'
    ) {
        return stockChart.chart.series[0];
    }
    return null;
}


function updateCurrentPoint(candle) {
    var series = getCandleSeries();
    if (!series) {
        console.warn('Candle series is not ready.');
        return;
    }
    series.setData(candle, UPDATE_ANIMATION_DURATION);
}


function addNewPoint(candle) {
    var series = getCandleSeries();
    if (!series) {
        console.warn('Candle series is not ready.');
        return;
    }
    series.addPoint(candle, ADD_ANIMATION_DURATION);
}


function trimOldCandles() {
    if (!stockData.length) {
        return;
    }
    var latestTime = stockData[stockData.length - 1].x.getTime();
    var minimumTime = latestTime - ONE_HOUR_MS;
    while (stockData.length && stockData[0].x.getTime() < minimumTime) {
        stockData.shift();
    }
    while (stockData.length > MAX_CANDLES) {
        stockData.shift();
    }
}


function processLiveTrade(trade) {
    if (
        !trade ||
        !isFinite(trade.timestamp) ||
        !isFinite(trade.price) ||
        !isFinite(trade.quantity)
    ) {
        console.warn('Invalid trade:', trade);
        return;
    }

    /*
     * Ignore an exact duplicate aggregate trade message.
     */
    if (trade.tradeId === lastProcessedTradeId) {
        return;
    }
    lastProcessedTradeId = trade.tradeId;

    /*
     * Convert the exact trade timestamp into the opening
     * timestamp of the corresponding minute.
     */
    var incomingCandleTime = getCandleStart(trade.timestamp);

    /*
     * When no data exists yet, create the first point.
     */
    if (!stockData.length) {
        var firstCandle = createCandleFromTrade(trade);
        stockData.push(firstCandle);
        addNewPoint(firstCandle);
        updateMarketValues(firstCandle, 'New candle');
        return;
    }

    var lastIndex = stockData.length - 1;
    var lastCandle = stockData[lastIndex];
    var lastCandleTime = lastCandle.x.getTime();

    if (incomingCandleTime === lastCandleTime) {
        var updatedCandle = updateCandleFromTrade(lastCandle, trade);
        stockData[lastIndex] = updatedCandle;
        updateCurrentPoint(updatedCandle);
        updateMarketValues(updatedCandle, 'Live candle updated');
        console.log('Same minute, setData:', {
            tradeTime: new Date(trade.timestamp),
            candle: updatedCandle
        });
        return;
    }


    if (incomingCandleTime > lastCandleTime) {
        var newCandle = createCandleFromTrade(trade);
        stockData.push(newCandle);
        addNewPoint(newCandle);
        trimOldCandles();
        updateMarketValues(newCandle, 'New live candle');
        console.log('New minute, addPoint:', {
            tradeTime: new Date(trade.timestamp),
            candle: newCandle
        });
        return;
    }

    /* Older trade ignored. */
    console.log('Older trade ignored:', new Date(trade.timestamp));
}


function connectWebSocket(myInstanceId) {
    if (isPageClosing) {
        return;
    }
    if (myInstanceId !== sampleInstanceId) {
        return;
    }
    if (
        socket &&
        (socket.readyState === WebSocket.OPEN ||
         socket.readyState === WebSocket.CONNECTING)
    ) {
        return;
    }

    var ws = new WebSocket(SOCKET_URL);
    socket = ws;

    ws.onopen = function () {
        if (myInstanceId !== sampleInstanceId) {
            return;
        }
        updateConnectionStatus(
            'Connected: ' + SYMBOL + ' live trades',
            'connected'
        );
        console.log('Binance aggregate-trade WebSocket connected.');
    };

    ws.onmessage = function (event) {
        if (myInstanceId !== sampleInstanceId) {
            return;
        }
        try {
            var message = JSON.parse(event.data);
            if (message.e !== 'aggTrade') {
                return;
            }
            /*
             * Binance field mapping:
             *  a = aggregate trade ID
             *  T = trade timestamp
             *  p = trade price
             *  q = trade quantity
             */
            var trade = {
                tradeId: Number(message.a),
                timestamp: Number(message.T),
                price: Number(message.p),
                quantity: Number(message.q)
            };
            processLiveTrade(trade);
        } catch (error) {
            console.error('Unable to process WebSocket data:', error);
        }
    };

    ws.onerror = function (event) {
        if (myInstanceId !== sampleInstanceId) {
            return;
        }
        console.error('Binance WebSocket error:', event);
        updateConnectionStatus(
            'Binance WebSocket error',
            'error'
        );
    };

    ws.onclose = function () {
        if (socket === ws) {
            socket = null;
        }
        if (isPageClosing || myInstanceId !== sampleInstanceId) {
            return;
        }
        updateConnectionStatus(
            'Connection closed. Reconnecting...',
            'error'
        );
        if (reconnectTimer !== null) {
           clearTimeout(reconnectTimer);
        }
        reconnectTimer = setTimeout(function () {
            connectWebSocket(myInstanceId);
        }, RECONNECT_DELAY_MS);
    };
}

/*
 * =====================================================
 * INITIALIZATION
 * =====================================================
 */

function initialize(myInstanceId) {
    loadHistoricalData()
        .then(function () {
            /*
             * If the user navigated to a different sample
             * while the REST request was in flight, the
             * resolved data is no longer relevant. Skip
             * mounting the chart and let disposeSample()
             * clean up.
             */
            if (myInstanceId !== sampleInstanceId || isPageClosing) {
                return;
            }
            /*
             * Historical data must be loaded before
             * creating the StockChart - the series is
             * bound to that array.
             */
            createStockChart();

            connectWebSocket(myInstanceId);
        })
        .catch(function (error) {
            if (myInstanceId !== sampleInstanceId) {
                return;
            }
            console.error('Initialization failed:', error);
            updateConnectionStatus(
                error && error.message ? error.message : 'Initialization failed',
                'error'
            );
        });
}

addEventListener('beforeunload', function () {
    isPageClosing = true;
    if (reconnectTimer !== null) {
       clearTimeout(reconnectTimer);
        reconnectTimer = null;
    }
    if (socket) {
        socket.onclose = null;
        socket.close();
        socket = null;
    }
});

/*
 * =====================================================
 * SAMPLE ENTRY
 * =====================================================
 */

/*
 * Assign the entry point onto the host object captured
 * at the top of the IIFE (typically `window`). The original
 * code used `this.default = ...` which worked when the file
 * was a top-level script (where `this` is the global object),
 * but inside the IIFE under 'use strict', `this` is undefined
 * and that assignment throws TypeError. See the `moduleHost`
 * comment near the top of this file for the full rationale.
 */
moduleHost.default = function () {

    disposeSample();
    var REGISTRY_KEY = 'stock-chart/_liveSampleTeardowns';
    var registry = window[REGISTRY_KEY] = window[REGISTRY_KEY] || {};
    var myKey = 'stock-chart/binance-live-market-chart';
    Object.keys(registry).forEach(function (key) {
        if (key !== myKey && typeof registry[key] === 'function') {
            try {
                registry[key]();
            } catch (e) {
                /* The previous sample's teardown may already be done. */
            }
            delete registry[key];
        }
    });
    registry[myKey] = function () {
        disposeSample();
        /*
         * CRITICAL: Force the next visit to re-evaluate this
         * .js file. The JS sample browser's loadScriptfile()
         * caches <script> tags by src and never re-runs the
         * module body on revisit. Without this removal, all
         * the var declarations at the top of this file keep
         * their old values (stocksData, socket, reconnectTimer,
         * sampleInstanceId, activeChart, stockChart) and
         * this.default reuses stale state.
         */
        var cachedTag = document.querySelector('script[src="src/stock-chart/binance-live-market-chart.js"]');
        if (cachedTag && cachedTag.parentNode) {
            cachedTag.parentNode.removeChild(cachedTag);
        }
        /*
         * The sample browser also caches the this.default
         * function in its execFunction map. Clear our entry
         * so the next visit picks up the fresh this.default
         * that the re-evaluated script will assign.
         */
        if (typeof execFunction !== 'undefined' && execFunction['stock-chart/binance-live-market-chart']) {
            delete execFunction['stock-chart/binance-live-market-chart'];
        }
        if (window.default) {
            window.default = undefined;
        }
    };

    var myInstanceId = sampleInstanceId;
    initialize(myInstanceId);


})();
