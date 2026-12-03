define(["require", "exports", "../common/culture-loader", "@syncfusion/ej2-charts", "./theme-color"], function (require, exports, culture_loader_1, ej2_charts_1, theme_color_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    ej2_charts_1.StockChart.Inject(ej2_charts_1.DateTime, ej2_charts_1.Export, ej2_charts_1.CandleSeries, ej2_charts_1.LastValueLabel);
    var ONE_MINUTE_MS = 60 * 1000;
    var UPDATE_INTERVAL_MS = 100;
    var UPDATES_PER_CANDLE = 10;
    var UPDATE_ANIMATION_DURATION = 0;
    var ADD_ANIMATION_DURATION = 100;
    var PRICE_MOVEMENT_MULTIPLIER = 2;
    var INITIAL_CANDLE_COUNT = 120;
    var INITIAL_PRICE = 375;
    var stockData = [];
    var stockChart = null;
    var updateTimer = null;
    var updateIndex = 0;
    var isPageClosing = false;
    var ELEMENT_IDS = {
        stockChart: 'stockChart',
        connectionStatus: 'connection-status',
        candleStatus: 'candle-status',
        openValue: 'open-value',
        highValue: 'high-value',
        lowValue: 'low-value',
        closeValue: 'close-value',
        volumeValue: 'volume-value'
    };
    function setElementValue(elementId, value) {
        var element = document.getElementById(elementId);
        if (element) {
            element.textContent = value;
        }
    }
    function updateConnectionStatus(message, statusClass) {
        var element = document.getElementById(ELEMENT_IDS.connectionStatus);
        if (!element) {
            return;
        }
        element.textContent = message;
        element.className = 'connection-status ' + statusClass;
    }
    function formatPrice(value) {
        if (!isFinite(value)) {
            return '—';
        }
        return Number(value).toFixed(2);
    }
    function formatVolume(value) {
        if (!isFinite(value)) {
            return '—';
        }
        return Number(value).toFixed(4);
    }
    function updateMarketValues(candle, status) {
        if (!candle) {
            return;
        }
        setElementValue(ELEMENT_IDS.openValue, formatPrice(candle.open));
        setElementValue(ELEMENT_IDS.highValue, formatPrice(candle.high));
        setElementValue(ELEMENT_IDS.lowValue, formatPrice(candle.low));
        setElementValue(ELEMENT_IDS.closeValue, formatPrice(candle.close));
        setElementValue(ELEMENT_IDS.volumeValue, formatVolume(candle.volume));
        setElementValue(ELEMENT_IDS.candleStatus, status);
    }
    function correctFloat(value) {
        return Number(value.toFixed(4));
    }
    function randomBetween(minimum, maximum) {
        return minimum + Math.random() * (maximum - minimum);
    }
    function getCurrentMinute() {
        return Math.floor(Date.now() / ONE_MINUTE_MS) * ONE_MINUTE_MS;
    }
    function createHistoricalCandle(timestamp, openingPrice) {
        var movement = randomBetween(-1.5, 1.5);
        var close = correctFloat(Math.max(1, openingPrice + movement));
        var high = correctFloat(Math.max(openingPrice, close) + randomBetween(0.05, 0.7));
        var low = correctFloat(Math.max(1, Math.min(openingPrice, close) - randomBetween(0.05, 0.7)));
        return {
            x: new Date(timestamp),
            open: correctFloat(openingPrice),
            high: high,
            low: low,
            close: close,
            volume: correctFloat(randomBetween(1, 30))
        };
    }
    function createInitialLocalData() {
        var currentMinute = getCurrentMinute();
        var startingTime = currentMinute - (INITIAL_CANDLE_COUNT - 1) * ONE_MINUTE_MS;
        var price = INITIAL_PRICE;
        stockData = [];
        for (var index = 0; index < INITIAL_CANDLE_COUNT; index++) {
            var timestamp = startingTime + index * ONE_MINUTE_MS;
            var candle = createHistoricalCandle(timestamp, price);
            stockData.push(candle);
            price = candle['close'];
        }
    }
    function getCandleSeries() {
        if (stockChart && stockChart.series && stockChart.series.length &&
            typeof stockChart.series[0].setData === 'function' &&
            typeof stockChart.series[0].addPoint === 'function') {
            return stockChart.series[0];
        }
        if (stockChart && stockChart.chart && stockChart.chart.series &&
            stockChart.chart.series.length &&
            typeof stockChart.chart.series[0].setData === 'function' &&
            typeof stockChart.chart.series[0].addPoint === 'function') {
            return stockChart.chart.series[0];
        }
        return null;
    }
    function createUpdatedCandle(currentCandle) {
        var movement = correctFloat((Math.random() - 0.5) * PRICE_MOVEMENT_MULTIPLIER);
        var newClose = correctFloat(Math.max(1, currentCandle.close + movement));
        return {
            x: currentCandle.x,
            open: currentCandle.open,
            high: correctFloat(Math.max(currentCandle.high, newClose)),
            low: correctFloat(Math.min(currentCandle.low, newClose)),
            close: newClose,
            volume: correctFloat(currentCandle.volume + randomBetween(0.01, 0.3))
        };
    }
    function createNewCandle(previousCandle) {
        var openingPrice = previousCandle.close;
        return {
            x: new Date(previousCandle.x.getTime() + ONE_MINUTE_MS),
            open: openingPrice,
            high: openingPrice,
            low: openingPrice,
            close: openingPrice,
            volume: correctFloat(randomBetween(0.1, 1))
        };
    }
    function updateCurrentPoint(candle) {
        var series = getCandleSeries();
        if (!series) {
            return;
        }
        series.setData(candle, UPDATE_ANIMATION_DURATION);
    }
    function addNewPoint(candle) {
        var series = getCandleSeries();
        if (!series) {
            return;
        }
        series.addPoint(candle, ADD_ANIMATION_DURATION);
    }
    function processDynamicUpdate() {
        if (isPageClosing || !stockData.length) {
            return;
        }
        var lastIndex = stockData.length - 1;
        var currentCandle = stockData[lastIndex];
        var shouldAddNewCandle = updateIndex > 0 && updateIndex % UPDATES_PER_CANDLE === 0;
        if (shouldAddNewCandle) {
            var newCandle = createNewCandle(currentCandle);
            stockData.push(newCandle);
            addNewPoint(newCandle);
            updateMarketValues(newCandle, 'New simulated one-minute candle');
        }
        else {
            var updatedCandle = createUpdatedCandle(currentCandle);
            stockData[lastIndex] = updatedCandle;
            updateCurrentPoint(updatedCandle);
            updateMarketValues(updatedCandle, 'Current candle updated');
        }
        updateIndex++;
    }
    function startDynamicUpdates() {
        if (updateTimer !== null) {
            return;
        }
        updateTimer = window.setInterval(processDynamicUpdate, UPDATE_INTERVAL_MS);
    }
    window.default = function () {
        (0, culture_loader_1.loadCultureFiles)();
        createInitialLocalData();
        updateConnectionStatus('Local data ready', 'connected');
        updateMarketValues((stockData.length ? stockData[stockData.length - 1] : null), stockData.length ? 'Local data loaded' : 'No local data available');
        stockChart = new ej2_charts_1.StockChart({
            width: '100%',
            height: '100%',
            title: 'Dynamic Data in Syncfusion StockChart',
            chartArea: { border: { width: 0 } },
            primaryXAxis: {
                valueType: 'DateTime',
                intervalType: 'Auto',
                labelFormat: 'HH:mm',
                lineStyle: { color: 'transparent' },
                majorGridLines: { width: 1, color: '#e5e7eb' },
                crosshairTooltip: { enable: false }
            },
            primaryYAxis: {
                labelPosition: 'Outside',
                lineStyle: { color: 'transparent' },
                majorTickLines: { color: 'transparent', height: 0 },
                majorGridLines: { width: 0.5, color: '#e5e7eb' },
                crosshairTooltip: { enable: false }
            },
            crosshair: { enable: false },
            tooltip: { enable: false },
            theme: 'Bootstrap5',
            series: [
                {
                    dataSource: stockData,
                    type: 'Candle',
                    xName: 'x',
                    open: 'open',
                    high: 'high',
                    low: 'low',
                    close: 'close',
                    volume: 'volume',
                    name: 'Local dynamic data',
                    bullFillColor: '#90EE90',
                    bearFillColor: '#FF7F7F',
                    enableSolidCandles: true,
                    border: { width: 1 },
                    animation: { enable: false },
                    lastValueLabel: {
                        enable: true,
                        background: '#FF7F7F',
                        dashArray: '3,2',
                        lineWidth: 0.5,
                        font: { color: '#ffffff', size: '11px' }
                    }
                }
            ],
            seriesType: [],
            indicatorType: [],
            trendlineType: [],
            periods: [
                { text: '15m', interval: 15, intervalType: 'Minutes' },
                { text: '1h', interval: 1, intervalType: 'Hours', selected: true },
                { text: 'All' }
            ],
            enableCustomRange: false,
            load: function (args) {
                (0, theme_color_1.loadStockChartTheme)(args);
            },
            loaded: function () {
                startDynamicUpdates();
            }
        });
        stockChart.appendTo('#stockChart');
        window.addEventListener('beforeunload', function () {
            isPageClosing = true;
            if (updateTimer !== null) {
                window.clearInterval(updateTimer);
                updateTimer = null;
            }
        });
    };
});
