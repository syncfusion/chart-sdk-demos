"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.LiveCandlestickChart = void 0;
/**
 * Sample for Stock Chart with simulated real-time data
 */
var React = require("react");
var ej2_react_charts_1 = require("@syncfusion/ej2-react-charts");
var sample_base_1 = require("../common/sample-base");
var theme_color_1 = require("./theme-color");
var SAMPLE_CSS = "\n    .control-fluid {\n        padding: 0px !important;\n    }";
/**
 * Simulated one-minute candle in milliseconds.
 */
var ONE_MINUTE_MS = 60 * 1000;
/**
 * Tick frequency for updating the chart.
 * For demo purposes it is 100 ms so changes are visible quickly.
 */
var UPDATE_INTERVAL_MS = 100;
/**
 * After this many ticks, a brand-new one-minute candle is appended.
 */
var UPDATES_PER_CANDLE = 10;
/**
 * Animation is disabled for setData() because it is called frequently.
 */
var UPDATE_ANIMATION_DURATION = 0;
/**
 * Short animation when a new candle is added via addPoint().
 */
var ADD_ANIMATION_DURATION = 100;
/**
 * Multiplier used to amplify the random price walk so the chart
 * shows visible movement within the demo interval.
 */
var PRICE_MOVEMENT_MULTIPLIER = 2;
/**
 * Number of historical one-minute candles generated locally.
 */
var INITIAL_CANDLE_COUNT = 120;
/**
 * Starting price used when generating the historical data.
 */
var INITIAL_PRICE = 375;
/*
 * =====================================================
 * MODULE-LEVEL STATE
 * =====================================================
 *
 * Mirrors the original TS: `createInitialLocalData()` is
 * called once at module evaluation, immediately before the
 * chart is created, so `stockData` is populated from the
 * very first render.
 */
var stockData = createInitialLocalData();
var updateTimer = null;
var updateIndex = 0;
var isPageClosing = false;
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
    var candles = [];
    for (var index = 0; index < INITIAL_CANDLE_COUNT; index++) {
        var timestamp = startingTime + index * ONE_MINUTE_MS;
        var candle = createHistoricalCandle(timestamp, price);
        candles.push(candle);
        price = candle['close'];
    }
    return candles;
}
function setElementValue(elementId, value) {
    var element = document.getElementById(elementId);
    if (element) {
        element.textContent = value;
    }
}
function updateConnectionStatus(message, statusClass) {
    var element = document.getElementById('connection-status');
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
    setElementValue('open-value', formatPrice(candle.open));
    setElementValue('high-value', formatPrice(candle.high));
    setElementValue('low-value', formatPrice(candle.low));
    setElementValue('close-value', formatPrice(candle.close));
    setElementValue('volume-value', formatVolume(candle.volume));
    setElementValue('candle-status', status);
}
function getCandleSeries(chart) {
    if (chart && chart.series && chart.series.length &&
        typeof chart.series[0].setData === 'function' &&
        typeof chart.series[0].addPoint === 'function') {
        return chart.series[0];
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
function updateCurrentPoint(chart, candle) {
    var series = getCandleSeries(chart);
    if (!series) {
        return;
    }
    series.setData(candle, UPDATE_ANIMATION_DURATION);
}
function addNewPoint(chart, candle) {
    var series = getCandleSeries(chart);
    if (!series) {
        return;
    }
    series.addPoint(candle, ADD_ANIMATION_DURATION);
}
function processDynamicUpdate(chart) {
    if (isPageClosing || !stockData.length) {
        return;
    }
    var lastIndex = stockData.length - 1;
    var currentCandle = stockData[lastIndex];
    var shouldAddNewCandle = updateIndex > 0 && updateIndex % UPDATES_PER_CANDLE === 0;
    if (shouldAddNewCandle) {
        var newCandle = createNewCandle(currentCandle);
        stockData.push(newCandle);
        addNewPoint(chart, newCandle);
        updateMarketValues(newCandle, 'New simulated one-minute candle');
    }
    else {
        var updatedCandle = createUpdatedCandle(currentCandle);
        stockData[lastIndex] = updatedCandle;
        updateCurrentPoint(chart, updatedCandle);
        updateMarketValues(updatedCandle, 'Current candle updated');
    }
    updateIndex++;
}
function startDynamicUpdates(chart) {
    if (updateTimer !== null) {
        return;
    }
    updateTimer = window.setInterval(function () {
        processDynamicUpdate(chart);
    }, UPDATE_INTERVAL_MS);
}
var LiveCandlestickChart = /** @class */ (function (_super) {
    __extends(LiveCandlestickChart, _super);
    function LiveCandlestickChart() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.handleBeforeUnload = function () {
            isPageClosing = true;
            if (updateTimer !== null) {
                window.clearInterval(updateTimer);
                updateTimer = null;
            }
        };
        return _this;
    }
    LiveCandlestickChart.prototype.render = function () {
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("style", null, SAMPLE_CSS),
            React.createElement("style", null, "\n                        .local-stock-page {\n                            display: flex;\n                            flex-direction: column;\n                            gap: 12px;\n                            font-family: \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif;\n                        }\n\n                        .local-stock-page .app-header {\n                            display: flex;\n                            justify-content: space-between;\n                            align-items: center;\n                            padding: 4px 2px;\n                            gap: 12px;\n                            flex-wrap: wrap;\n                        }\n\n                        .local-stock-page .app-title {\n                            margin: 0;\n                            font-size: 20px;\n                            font-weight: 600;\n                            line-height: 1.4;\n                        }\n\n                        .local-stock-page .app-subtitle {\n                            display: block;\n                            margin-top: 2px;\n                            font-size: 12px;\n                            line-height: 1.5;\n                        }\n\n                        .local-stock-page .connection-status {\n                            display: inline-flex;\n                            align-items: center;\n                            justify-content: center;\n                            padding: 5px 12px;\n                            border-radius: 14px;\n                            font-size: 12px;\n                            font-weight: 500;\n                            white-space: nowrap;\n                        }\n\n                        .local-stock-page .connection-status.connecting {\n                            color: #92400e;\n                        }\n\n                        .local-stock-page .connection-status.error {\n                            color: #991b1b;\n                        }\n\n                        .local-stock-page .info-panel {\n                            display: grid;\n                            grid-template-columns: repeat(5, minmax(0, 1fr));\n                            gap: 12px;\n                            padding: 16px 20px;\n                            border: 1px solid #e5e7eb;\n                            border-radius: 8px;\n                        }\n\n                        .local-stock-page .info-cell {\n                            display: flex;\n                            flex-direction: column;\n                            gap: 5px;\n                            min-width: 0;\n                        }\n\n                        .local-stock-page .info-label {\n                            font-size: 11px;\n                            font-weight: 500;\n                            letter-spacing: 0.5px;\n                            text-transform: uppercase;\n                        }\n\n                        .local-stock-page .info-value {\n                            overflow: hidden;\n                            font-size: 18px;\n                            font-weight: 600;\n                            text-overflow: ellipsis;\n                            white-space: nowrap;\n                        }\n\n                        .local-stock-page .chart-shell {\n                            display: flex;\n                            flex-direction: column;\n                            gap: 6px;\n                        }\n\n                        .local-stock-page .status-row {\n                            display: flex;\n                            align-items: center;\n                            gap: 8px;\n                            padding: 0 2px;\n                            font-size: 12px;\n                            flex-wrap: wrap;\n                        }\n\n                        @media (max-width: 720px) {\n                            .local-stock-page .app-header {\n                                align-items: flex-start;\n                                flex-direction: column;\n                            }\n\n                            .local-stock-page .info-panel {\n                                grid-template-columns: repeat(2, minmax(0, 1fr));\n                                padding: 12px 16px;\n                            }\n\n                            .local-stock-page .info-value {\n                                font-size: 16px;\n                            }\n                        }\n\n                        @media (max-width: 420px) {\n                            .local-stock-page .info-panel {\n                                grid-template-columns: 1fr;\n                            }\n                        }\n                    "),
            React.createElement("div", { className: 'control-section' },
                React.createElement("div", { className: "local-stock-page" },
                    React.createElement("div", { className: "app-header" },
                        React.createElement("div", null,
                            React.createElement("h1", { className: "app-title" }, "Real-Time Candlestick Chart"),
                            React.createElement("span", { className: "app-subtitle" }, "Syncfusion EJ2 StockChart \u00B7 Simulated one-minute OHLCV data streaming")),
                        React.createElement("span", { id: "connection-status", className: "connection-status connecting", role: "status", "aria-live": "polite" }, "Initializing local data")),
                    React.createElement("div", { className: "info-panel", "aria-label": "Current candlestick OHLCV values" },
                        React.createElement("div", { className: "info-cell" },
                            React.createElement("span", { className: "info-label" }, "Open"),
                            React.createElement("span", { id: "open-value", className: "info-value", "aria-label": "Current candle open value" }, "\u2014")),
                        React.createElement("div", { className: "info-cell" },
                            React.createElement("span", { className: "info-label" }, "High"),
                            React.createElement("span", { id: "high-value", className: "info-value", "aria-label": "Current candle high value" }, "\u2014")),
                        React.createElement("div", { className: "info-cell" },
                            React.createElement("span", { className: "info-label" }, "Low"),
                            React.createElement("span", { id: "low-value", className: "info-value", "aria-label": "Current candle low value" }, "\u2014")),
                        React.createElement("div", { className: "info-cell" },
                            React.createElement("span", { className: "info-label" }, "Close"),
                            React.createElement("span", { id: "close-value", className: "info-value", "aria-label": "Current candle close value" }, "\u2014")),
                        React.createElement("div", { className: "info-cell" },
                            React.createElement("span", { className: "info-label" }, "Volume"),
                            React.createElement("span", { id: "volume-value", className: "info-value", "aria-label": "Current candle volume value" }, "\u2014"))),
                    React.createElement("div", { className: "chart-shell" },
                        React.createElement(ej2_react_charts_1.StockChartComponent, { id: 'stockChart', width: '100%', height: '100%', title: 'Real-Time Stock Market Data', chartArea: { border: { width: 0 } }, primaryXAxis: {
                                valueType: 'DateTime',
                                intervalType: 'Auto',
                                labelFormat: 'HH:mm',
                                lineStyle: { color: 'transparent' },
                                majorGridLines: { width: 1, color: '#e5e7eb' },
                                crosshairTooltip: { enable: false }
                            }, primaryYAxis: {
                                labelPosition: 'Outside',
                                lineStyle: { color: 'transparent' },
                                majorTickLines: { color: 'transparent', height: 0 },
                                majorGridLines: { width: 0.5, color: '#e5e7eb' },
                                crosshairTooltip: { enable: false }
                            }, crosshair: { enable: false }, tooltip: { enable: false }, load: this.load.bind(this), seriesType: [], indicatorType: [], trendlineType: [], periods: [
                                { text: '15m', interval: 15, intervalType: 'Minutes' },
                                { text: '1h', interval: 1, intervalType: 'Hours', selected: true },
                                { text: 'All' }
                            ], enableCustomRange: false },
                            React.createElement(ej2_react_charts_1.Inject, { services: [ej2_react_charts_1.DateTime, ej2_react_charts_1.Export, ej2_react_charts_1.CandleSeries, ej2_react_charts_1.LastValueLabel] }),
                            React.createElement(ej2_react_charts_1.StockChartSeriesCollectionDirective, null,
                                React.createElement(ej2_react_charts_1.StockChartSeriesDirective, { dataSource: stockData, type: 'Candle', xName: 'x', open: 'open', high: 'high', low: 'low', close: 'close', volume: 'volume', name: 'Local dynamic data', bullFillColor: '#90EE90', bearFillColor: '#FF7F7F', enableSolidCandles: true, border: { width: 1 }, animation: { enable: false }, lastValueLabel: {
                                        enable: true,
                                        background: '#FF7F7F',
                                        dashArray: '3,2',
                                        lineWidth: 0.5,
                                        font: { color: '#ffffff', size: '11px' }
                                    } }))),
                        React.createElement("div", { className: "status-row", "aria-live": "polite" },
                            React.createElement("span", { className: "info-label" }, "Last candle status"),
                            React.createElement("span", { id: "candle-status" }, "Initializing data stream"))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null,
                    "This",
                    React.createElement("a", { target: "_blank", rel: "noopener noreferrer", href: "https://www.syncfusion.com/react-components/react-stock-chart", "aria-label": "React Stock Chart with simulated real-time local data" }, "React Stock Chart"),
                    "example demonstrates a",
                    React.createElement("strong", null, "real-time candlestick chart"),
                    " driven by continuously updated local data. The chart starts with 120 simulated one-minute OHLCV candles and then dynamically updates the active candle or appends a new candle using ",
                    React.createElement("code", null, "series.setData()"),
                    " and",
                    React.createElement("code", null, "series.addPoint()"),
                    ".")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "In this example, the chart uses a plain in-memory array as its data source, so no network request is required. A timer simulates a real-time stock data stream by generating frequent price updates for one-minute OHLCV candles."),
                React.createElement("p", null, "Each generated record is processed in one of the following ways:"),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        "When the generated record has the",
                        React.createElement("strong", null, "same timestamp"),
                        " as the latest candle, the existing candle is updated using",
                        React.createElement("code", null, "series.setData(candle, 0)"),
                        ". Animation is disabled for this operation because updates occur frequently."),
                    React.createElement("li", null,
                        "When the generated record has a",
                        React.createElement("strong", null, "newer timestamp"),
                        ", a new one-minute candlestick is appended using",
                        React.createElement("code", null, "series.addPoint(candle, 100)"),
                        " with a short animation.")),
                React.createElement("p", null, "The open, high, low, close, and volume values shown above the chart represent the latest simulated candle. The values are refreshed whenever the local data stream updates the active candle or adds a new one."),
                React.createElement("p", null,
                    "You can replace the simulated data returned by",
                    React.createElement("code", null, "createInitialLocalData()"),
                    " with data from an API, WebSocket, or another local data source. The same update logic can be used to build real-time stock market visualizations, financial dashboards, and live trading charts."),
                React.createElement("br", null),
                React.createElement("p", { style: { fontWeight: 500 } },
                    React.createElement("strong", null, "Injecting modules")),
                React.createElement("p", null,
                    "The Stock Chart component features are divided into individual feature modules. To use the date-time axis, inject the",
                    React.createElement("code", null, "DateTime"),
                    " module using",
                    React.createElement("code", null, "StockChart.Inject(DateTime)"),
                    ". To render the candlestick series, inject the ",
                    React.createElement("code", null, "CandleSeries"),
                    " module using",
                    React.createElement("code", null, "StockChart.Inject(CandleSeries)"),
                    ". To display the latest data value on the chart axis, inject the",
                    React.createElement("code", null, "LastValueLabel"),
                    " module using",
                    React.createElement("code", null, "StockChart.Inject(LastValueLabel)"),
                    "."),
                React.createElement("p", null,
                    "More information about configuring the Stock Chart component is available in the",
                    React.createElement("a", { target: "_blank", rel: "noopener noreferrer", href: "https://ej2.syncfusion.com/react/documentation/stock-chart/getting-started/", "aria-label": "Navigate to the React Stock Chart getting started documentation" }, "Stock Chart documentation"),
                    "."))));
    };
    LiveCandlestickChart.prototype.load = function (args) {
        (0, theme_color_1.loadStockChartTheme)(args);
        var chart = args.stockChart;
        updateConnectionStatus('Local data ready', 'connected');
        updateMarketValues(stockData.length ? stockData[stockData.length - 1] : null, stockData.length ? 'Local data loaded' : 'No local data available');
        if (chart && chart.series && chart.series[0]) {
            startDynamicUpdates(chart);
        }
    };
    LiveCandlestickChart.prototype.componentDidMount = function () {
        _super.prototype.componentDidMount.call(this);
        isPageClosing = false;
        window.addEventListener('beforeunload', this.handleBeforeUnload);
    };
    LiveCandlestickChart.prototype.componentWillUnmount = function () {
        _super.prototype.componentWillUnmount.call(this);
        this.handleBeforeUnload();
        window.removeEventListener('beforeunload', this.handleBeforeUnload);
    };
    return LiveCandlestickChart;
}(sample_base_1.SampleBase));
exports.LiveCandlestickChart = LiveCandlestickChart;
