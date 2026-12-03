define(["require", "exports", "../common/culture-loader", "@syncfusion/ej2-charts"], function (require, exports, culture_loader_1, ej2_charts_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    ej2_charts_1.StockChart.Inject(ej2_charts_1.DateTime, ej2_charts_1.Export, ej2_charts_1.Crosshair, ej2_charts_1.CandleSeries, ej2_charts_1.LastValueLabel);
    var SYMBOL = 'BTCUSDT';
    var HISTORICAL_INTERVAL = '1m';
    var CANDLE_INTERVAL_MS = 60 * 1000;
    var ONE_HOUR_MS = 60 * 60 * 1000;
    var MAX_CANDLES = 60;
    var REST_URL = 'https://data-api.binance.vision/api/v3/klines';
    var SOCKET_URL = 'wss://stream.binance.com:9443/ws/' +
        SYMBOL.toLowerCase() +
        '@aggTrade';
    var UPDATE_ANIMATION_DURATION = 300;
    var ADD_ANIMATION_DURATION = 300;
    var RECONNECT_DELAY_MS = 3000;
    var stockData = [];
    var stockChart = null;
    var socket = null;
    var reconnectTimer = null;
    var isPageClosing = false;
    var lastProcessedTradeId = null;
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
        setElementValue(ELEMENT_IDS.candleTime, candle.x.toLocaleString());
        setElementValue(ELEMENT_IDS.openValue, candle.open.toFixed(2));
        setElementValue(ELEMENT_IDS.highValue, candle.high.toFixed(2));
        setElementValue(ELEMENT_IDS.lowValue, candle.low.toFixed(2));
        setElementValue(ELEMENT_IDS.closeValue, candle.close.toFixed(2));
        setElementValue(ELEMENT_IDS.volumeValue, candle.volume.toFixed(8));
        setElementValue(ELEMENT_IDS.candleStatus, status);
    }
    function getCandleStart(timestamp) {
        return Math.floor(timestamp / CANDLE_INTERVAL_MS) * CANDLE_INTERVAL_MS;
    }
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
    function loadHistoricalData() {
        var endTime = Date.now();
        var startTime = endTime - ONE_HOUR_MS;
        var url = REST_URL +
            '?symbol=' + encodeURIComponent(SYMBOL) +
            '&interval=' + encodeURIComponent(HISTORICAL_INTERVAL) +
            '&startTime=' + startTime +
            '&endTime=' + endTime +
            '&limit=1000';
        updateConnectionStatus('Loading previous one-hour data...', 'connecting');
        console.log('Historical URL:', url);
        return fetch(url)
            .then(function (response) {
            if (!response.ok) {
                throw new Error('Historical request failed: ' +
                    response.status + ' ' + response.statusText);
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
            stockData = stockData.slice(-MAX_CANDLES);
            if (!stockData.length) {
                throw new Error('No historical data was returned.');
            }
            updateMarketValues(stockData[stockData.length - 1], 'Historical candle loaded');
            console.log('Historical candle count:', stockData.length);
        });
    }
    function createStockChart() {
        stockChart = new ej2_charts_1.StockChart({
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
            theme: 'Bootstrap5',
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
                        background: 'Black',
                        dashArray: '3,2',
                        lineWidth: 0.5,
                        font: { size: '10px' }
                    }
                }
            ],
            seriesType: [],
            indicatorType: [],
            trendlineType: [],
            periods: [
                { text: '15 Min', interval: 15, intervalType: 'Minutes', selected: true },
                { text: '30 Min', interval: 30, intervalType: 'Minutes' },
                { text: '1 Hr', interval: 60, intervalType: 'Minutes' }
            ],
            enableCustomRange: false,
            load: function (args) {
            }
        });
        stockChart.appendTo('#stockChart');
    }
    function getCandleSeries() {
        if (stockChart &&
            stockChart.series &&
            stockChart.series.length) {
            return stockChart.series[0];
        }
        if (stockChart &&
            stockChart.chart &&
            stockChart.chart.series &&
            stockChart.chart.series.length) {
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
        if (!trade ||
            !isFinite(trade.timestamp) ||
            !isFinite(trade.price) ||
            !isFinite(trade.quantity)) {
            console.warn('Invalid trade:', trade);
            return;
        }
        if (trade.tradeId === lastProcessedTradeId) {
            return;
        }
        lastProcessedTradeId = trade.tradeId;
        var incomingCandleTime = getCandleStart(trade.timestamp);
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
        console.log('Older trade ignored:', new Date(trade.timestamp));
    }
    function connectWebSocket() {
        if (isPageClosing) {
            return;
        }
        if (socket &&
            (socket.readyState === WebSocket.OPEN ||
                socket.readyState === WebSocket.CONNECTING)) {
            return;
        }
        updateConnectionStatus('Connecting to Binance live trades...', 'connecting');
        console.log('WebSocket URL:', SOCKET_URL);
        socket = new WebSocket(SOCKET_URL);
        socket.onopen = function () {
            updateConnectionStatus('Connected: ' + SYMBOL + ' live trades', 'connected');
            console.log('Binance aggregate-trade WebSocket connected.');
        };
        socket.onmessage = function (event) {
            try {
                var message = JSON.parse(event.data);
                if (message.e !== 'aggTrade') {
                    return;
                }
                var trade = {
                    tradeId: Number(message.a),
                    timestamp: Number(message.T),
                    price: Number(message.p),
                    quantity: Number(message.q)
                };
                processLiveTrade(trade);
            }
            catch (error) {
                console.error('Unable to process WebSocket data:', error);
            }
        };
        socket.onerror = function (event) {
            console.error('Binance WebSocket error:', event);
            updateConnectionStatus('Binance WebSocket error', 'error');
        };
        socket.onclose = function () {
            socket = null;
            if (isPageClosing) {
                return;
            }
            updateConnectionStatus('Connection closed. Reconnecting...', 'error');
            if (reconnectTimer !== null) {
                window.clearTimeout(reconnectTimer);
            }
            reconnectTimer = window.setTimeout(connectWebSocket, RECONNECT_DELAY_MS);
        };
    }
    function initialize() {
        loadHistoricalData()
            .then(function () {
            createStockChart();
            connectWebSocket();
        })
            .catch(function (error) {
            console.error('Initialization failed:', error);
            updateConnectionStatus(error instanceof Error ? error.message : 'Initialization failed', 'error');
        });
    }
    window.addEventListener('beforeunload', function () {
        isPageClosing = true;
        if (reconnectTimer !== null) {
            window.clearTimeout(reconnectTimer);
            reconnectTimer = null;
        }
        if (socket) {
            socket.onclose = null;
            socket.close();
            socket = null;
        }
    });
    window.default = function () {
        (0, culture_loader_1.loadCultureFiles)();
        initialize();
    };
});
