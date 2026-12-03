"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seriesOptions = exports.defaultInfo = exports.subTitleVal = exports.titleVal = exports.AiStockChart = void 0;
var React = require("react");
var react_1 = require("react");
var ej2_react_charts_1 = require("@syncfusion/ej2-react-charts");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
var ej2_react_splitbuttons_1 = require("@syncfusion/ej2-react-splitbuttons");
var ai_input_1 = require("./model/ai-input");
var chartAction_1 = require("./model/chartAction");
require("./stock-forecasting.css");
var titleVal = 'Stock Forecasting';
exports.titleVal = titleVal;
var subTitleVal = 'AI-powered candlestick/OHLC forecasting (35 days)';
exports.subTitleVal = subTitleVal;
var defaultInfo = {
    MSFT: { text: 'Microsoft Crp', close: 138.35, change: -2.0, percentChange: -0.22 },
    GOOG: { text: 'Alphabet Inc', close: 152.83, change: -2.0, percentChange: -0.22 },
    AMZN: { text: 'Amazon Inc', close: 222.27, change: -2.0, percentChange: -0.22 },
    TSLA: { text: 'Tesla Inc', close: 201.73, change: -2.0, percentChange: -0.22 }
};
exports.defaultInfo = defaultInfo;
var seriesOptions = ['Candle', 'Line', 'HiloOpenClose'];
exports.seriesOptions = seriesOptions;
var AiStockChart = function () {
    var chartRef = (0, react_1.useRef)(null);
    var baseDataLengthRef = (0, react_1.useRef)(0);
    var _a = (0, react_1.useState)([]), chartData = _a[0], setChartData = _a[1];
    var _b = (0, react_1.useState)(false), isLoading = _b[0], setIsLoading = _b[1];
    var _c = (0, react_1.useState)('MSFT'), selectedSymbol = _c[0], setSelectedSymbol = _c[1];
    var _d = (0, react_1.useState)(3), selectedRange = _d[0], setSelectedRange = _d[1];
    var _e = (0, react_1.useState)('Candle'), selectedSeriesType = _e[0], setSelectedSeriesType = _e[1];
    var _f = (0, react_1.useState)({
        valueType: 'DateTime',
        edgeLabelPlacement: 'Shift',
        labelFormat: 'MMM d',
        majorGridLines: { width: 0 },
        stripLines: []
    }), primaryXAxis = _f[0], setPrimaryXAxis = _f[1];
    var primaryYAxis = (0, react_1.useMemo)(function () { return ({ title: 'Price (USD)', labelFormat: 'n0', rangePadding: 'None' }); }, []);
    var legendSettings = (0, react_1.useMemo)(function () { return ({ visible: false }); }, []);
    var chartArea = (0, react_1.useMemo)(function () { return ({ border: { width: 0 } }); }, []);
    var tooltip = (0, react_1.useMemo)(function () { return ({ enable: true, shared: true, header: '' }); }, []);
    var symbols = [
        { text: 'MSFT', iconCss: 'e-logo-msft', id: 'MSFT' },
        { text: 'GOOG', iconCss: 'e-logo-goog', id: 'GOOG' },
        { text: 'AMZN', iconCss: 'e-logo-amzn', id: 'AMZN' },
        { text: 'TSLA', iconCss: 'e-logo-tsla', id: 'TSLA' }
    ];
    (0, react_1.useEffect)(function () {
        // ngOnInit equivalent
        loadChartData(selectedSymbol, selectedRange);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    var getSelectedIconClass = function () {
        switch (selectedSymbol) {
            case 'MSFT': return 'e-logo-msft';
            case 'GOOG': return 'e-logo-goog';
            case 'AMZN': return 'e-logo-amzn';
            case 'TSLA': return 'e-logo-tsla';
            default: return 'default-icon';
        }
    };
    var onStockItemSelected = function (args) {
        var id = args.item.id || args.item.text || 'MSFT';
        setSelectedSymbol(id);
        loadChartData(id, selectedRange);
    };
    var onSeriesChanged = function (e) {
        setSelectedSeriesType(((e === null || e === void 0 ? void 0 : e.value) || (e === null || e === void 0 ? void 0 : e.itemData)));
    };
    var filterDataByMonths = function (months) {
        setSelectedRange(months);
        loadChartData(selectedSymbol, months);
    };
    var showSpinnerById = function (id) {
        var el = document.getElementById(id);
        if (el)
            el.classList.add('visible');
    };
    var hideSpinnerById = function (id) {
        var el = document.getElementById(id);
        if (el)
            el.classList.remove('visible');
    };
    var filterByMonths = function (all, months) {
        if (!all.length)
            return [];
        var latest = all.reduce(function (a, b) { return (new Date(a.date) > new Date(b.date) ? a : b); });
        var cutoff = new Date(latest.date);
        cutoff.setMonth(cutoff.getMonth() - months + 1);
        return all
            .filter(function (p) { return new Date(p.date) >= cutoff; })
            .sort(function (a, b) { return +new Date(a.date) - +new Date(b.date); });
    };
    var loadChartData = function (symbol, months) { return __awaiter(void 0, void 0, void 0, function () {
        var url, res, raw, all, filtered, err_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    setIsLoading(true);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 4, 5, 6]);
                    url = "https://cdn.syncfusion.com/blazor/data/chart/".concat(symbol.toLowerCase(), "-data.json");
                    return [4 /*yield*/, fetch(url)];
                case 2:
                    res = _a.sent();
                    return [4 /*yield*/, res.json()];
                case 3:
                    raw = _a.sent();
                    all = (raw !== null && raw !== void 0 ? raw : []).map(function (r) {
                        var _a, _b, _c, _d, _e;
                        return ({
                            date: new Date((_a = r.Date) !== null && _a !== void 0 ? _a : r.date),
                            high: +((_b = r.High) !== null && _b !== void 0 ? _b : r.high),
                            low: +((_c = r.Low) !== null && _c !== void 0 ? _c : r.low),
                            open: +((_d = r.Open) !== null && _d !== void 0 ? _d : r.open),
                            close: +((_e = r.Close) !== null && _e !== void 0 ? _e : r.close)
                        });
                    });
                    filtered = filterByMonths(all, months);
                    setChartData(filtered);
                    baseDataLengthRef.current = filtered.length;
                    setPrimaryXAxis(function (prev) { return (__assign(__assign({}, prev), { stripLines: [] })); });
                    return [3 /*break*/, 6];
                case 4:
                    err_1 = _a.sent();
                    console.error('Failed to load chart data', err_1);
                    setChartData([]);
                    baseDataLengthRef.current = 0;
                    setPrimaryXAxis(function (prev) { return (__assign(__assign({}, prev), { stripLines: [] })); });
                    return [3 /*break*/, 6];
                case 5:
                    setIsLoading(false);
                    return [7 /*endfinally*/];
                case 6: return [2 /*return*/];
            }
        });
    }); };
    var showForecastStripLine = function (current) {
        var baseLen = baseDataLengthRef.current;
        if (!(current === null || current === void 0 ? void 0 : current.length) || current.length <= baseLen) {
            setPrimaryXAxis(function (prev) { return (__assign(__assign({}, prev), { stripLines: [] })); });
            return;
        }
        var start = current[baseLen].date;
        var end = current[current.length - 1].date;
        setPrimaryXAxis(function (prev) { return (__assign(__assign({}, prev), { stripLines: [
                {
                    start: start,
                    end: end,
                    visible: true,
                    color: '#E0E0E0',
                    opacity: 0.5,
                    zIndex: 'Behind'
                }
            ] })); });
    };
    var generatePrompt = function (lastN) {
        var _a;
        var lastDate = ((_a = lastN[lastN.length - 1]) === null || _a === void 0 ? void 0 : _a.date) || new Date();
        var startDate = new Date(lastDate);
        startDate.setDate(startDate.getDate() + 1);
        var prompt = "Generate 35 realistic financial data points suitable for candlestick, OHLC, and line charts in ':' format.\nUse the following format: yyyy-MM-dd: High: Low: Open: Close\nStart from ".concat(startDate.toISOString().slice(0, 10), " and increment by 1 day for each row.\n");
        for (var _i = 0, lastN_1 = lastN; _i < lastN_1.length; _i++) {
            var d = lastN_1[_i];
            var iso = new Date(d.date).toISOString().slice(0, 10);
            prompt += "".concat(iso, ": ").concat(d.high, ", ").concat(d.low, ", ").concat(d.open, ", ").concat(d.close, "\n");
        }
        prompt += "\n### STRICT OUTPUT REQUIREMENTS ###\n- Generate EXACTLY 35 rows.\n- Format: yyyy-MM-dd:High:Low:Open:Close\n- Mix upward/downward trends; no missing/duplicate dates; no extra text.\n- Values must be realistic and follow stock behavior.\n";
        return prompt;
    };
    var getChartStateSnapshot = function () { return ({
        primaryXAxis: primaryXAxis,
        primaryYAxis: primaryYAxis,
        legendSettings: legendSettings,
        chartArea: chartArea,
        series: [
            {
                type: selectedSeriesType,
                xName: 'date',
                yName: 'close',
                high: 'high',
                low: 'low',
                open: 'open',
                close: 'close'
            }
        ],
        title: titleVal,
        subTitle: subTitleVal,
        selectedSymbol: selectedSymbol,
        selectedRange: selectedRange
    }); };
    var processForecast = function () { return __awaiter(void 0, void 0, void 0, function () {
        var beforeLen, last10, prompt_1, chartHandle, proxiedChart, aiDelta, newData;
        var _a, _b, _c, _d;
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0:
                    if (!chartRef.current)
                        return [2 /*return*/];
                    showSpinnerById('chartSpinner');
                    _e.label = 1;
                case 1:
                    _e.trys.push([1, , 3, 4]);
                    beforeLen = chartData.length;
                    last10 = chartData.slice(Math.max(0, chartData.length - 10));
                    prompt_1 = generatePrompt(last10);
                    chartHandle = chartRef.current;
                    proxiedChart = (chartHandle && typeof chartHandle.setProperties === 'function')
                        ? chartHandle
                        : ((_a = chartHandle === null || chartHandle === void 0 ? void 0 : chartHandle.chart) !== null && _a !== void 0 ? _a : chartHandle);
                    return [4 /*yield*/, (0, ai_input_1.fetchAI)(prompt_1, proxiedChart, getChartStateSnapshot(), chartData)];
                case 2:
                    aiDelta = _e.sent();
                    (0, chartAction_1.executeChartAction)(aiDelta, proxiedChart);
                    newData = (_d = (_c = (_b = aiDelta === null || aiDelta === void 0 ? void 0 : aiDelta.props) === null || _b === void 0 ? void 0 : _b.series) === null || _c === void 0 ? void 0 : _c[0]) === null || _d === void 0 ? void 0 : _d.dataSource;
                    if (newData && newData.length > 0) {
                        setChartData(newData);
                        if (newData.length >= beforeLen) {
                            baseDataLengthRef.current = beforeLen;
                        }
                        showForecastStripLine(newData);
                    }
                    return [3 /*break*/, 4];
                case 3:
                    hideSpinnerById('chartSpinner');
                    return [7 /*endfinally*/];
                case 4: return [2 /*return*/];
            }
        });
    }); };
    // For parity with Angular getDefaultInfo lookup (silently used; Angular template doesn't render info panel)
    void defaultInfo[selectedSymbol];
    return (React.createElement("div", { className: 'control-pane' },
        React.createElement("div", { className: 'control-section' },
            React.createElement("div", { className: "left-panel" },
                React.createElement("div", { className: "symbol-row" },
                    React.createElement(ej2_react_splitbuttons_1.DropDownButtonComponent, { content: selectedSymbol, items: symbols, iconCss: getSelectedIconClass(), select: function (e) { return onStockItemSelected(e); }, cssClass: "e-primary" })),
                React.createElement("div", { className: "button-and-chart-controls" },
                    React.createElement("div", { className: "left-buttons" },
                        React.createElement("div", { className: "e-btn-group" },
                            React.createElement(ej2_react_buttons_1.ButtonComponent, { onClick: function () { return filterDataByMonths(3); } }, "3 Month"),
                            React.createElement(ej2_react_buttons_1.ButtonComponent, { onClick: function () { return filterDataByMonths(6); } }, "6 Month"),
                            React.createElement(ej2_react_buttons_1.ButtonComponent, { onClick: function () { return filterDataByMonths(12); } }, "1 Year"))),
                    React.createElement("div", { className: "chart-controls" },
                        React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { dataSource: seriesOptions, placeholder: "Select Chart Type", value: selectedSeriesType, change: function (e) { return onSeriesChanged(e); }, width: "150px", cssClass: "ddl-range" }),
                        React.createElement(ej2_react_buttons_1.ButtonComponent, { isPrimary: true, cssClass: "chart-action-button", onClick: function () { return processForecast(); }, iconCss: "e-icons e-ai-chat" }))),
                React.createElement("div", { style: { position: 'relative' } },
                    React.createElement(ej2_react_charts_1.ChartComponent, { ref: chartRef, id: "stock-chart", title: titleVal, subTitle: subTitleVal, primaryXAxis: primaryXAxis, primaryYAxis: primaryYAxis, legendSettings: legendSettings, tooltip: tooltip, height: "520", chartArea: chartArea },
                        React.createElement(ej2_react_charts_1.Inject, { services: [
                                ej2_react_charts_1.DateTime,
                                ej2_react_charts_1.LineSeries,
                                ej2_react_charts_1.CandleSeries,
                                ej2_react_charts_1.HiloOpenCloseSeries,
                                ej2_react_charts_1.Legend,
                                ej2_react_charts_1.Tooltip,
                                ej2_react_charts_1.StripLine
                            ] }),
                        React.createElement(ej2_react_charts_1.SeriesCollectionDirective, null,
                            React.createElement(ej2_react_charts_1.SeriesDirective, { dataSource: chartData, type: selectedSeriesType, xName: "date", yName: "close", high: "high", low: "low", open: "open", close: "close", name: "Price" }))),
                    React.createElement("div", { id: "chartSpinner", className: "chart-spinner-overlay".concat(isLoading ? ' visible' : '') },
                        React.createElement("div", { className: "loader" }))))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null,
                "This sample demonstrates AI-powered stock price forecasting for a configurable symbol (MSFT, GOOG, AMZN, or TSLA) and time range (3 / 6 / 9 / 12 months). Pick a symbol and series type, then click",
                React.createElement("strong", null, "AI Forecast"),
                " to ask the AI service to project the next 35 trading days of OHLC data.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null,
                "The chart visualises daily OHLC (open / high / low / close) data fetched from the Syncfusion CDN. The ",
                React.createElement("strong", null, "AI Forecast"),
                "action sends the most recent 10 trading days to the AI service, which returns a delta payload describing the projected candlesticks and the strip line that separates observed data from the forecast."),
            React.createElement("p", null,
                "The series can be toggled between",
                React.createElement("strong", null, "Candle"),
                ", ",
                React.createElement("strong", null, "Line"),
                ", and",
                React.createElement("strong", null, "HiloOpenClose"),
                " rendering, and the chart re-renders in place without losing its scroll / zoom state."),
            React.createElement("p", null,
                React.createElement("strong", null, "Injecting Module")),
            React.createElement("p", null,
                "To render OHLC / candlestick series, inject",
                React.createElement("code", null, "CandleSeries"),
                " and ",
                React.createElement("code", null, "HiloOpenCloseSeries"),
                "alongside ",
                React.createElement("code", null, "LineSeries"),
                ", ",
                React.createElement("code", null, "DateTime"),
                ",",
                React.createElement("code", null, "Legend"),
                ", ",
                React.createElement("code", null, "Tooltip"),
                ", and",
                React.createElement("code", null, "StripLine"),
                " into ",
                React.createElement("code", null, "services"),
                "."))));
};
exports.AiStockChart = AiStockChart;
exports.default = AiStockChart;
