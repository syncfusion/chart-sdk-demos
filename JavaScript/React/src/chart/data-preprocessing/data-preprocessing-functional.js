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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var ej2_react_charts_1 = require("@syncfusion/ej2-react-charts");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var chartAction_1 = require("./model/chartAction");
var ai_input_1 = require("./model/ai-input");
require("./data-preprocessing.css");
var AssistiveChart = function () {
    var chartRef = (0, react_1.useRef)(null);
    var _a = (0, react_1.useState)(false), isLoading = _a[0], setIsLoading = _a[1];
    // ----- Chart configuration (matches Angular component) -----
    var title = 'E-Commerce Website Traffic Data';
    var subTitle = 'AI-powered data cleaning and preprocessing for tracking hourly website visitors';
    var primaryXAxis = {
        valueType: 'DateTime',
        minimum: new Date(2024, 6, 1, 0, 0, 0),
        maximum: new Date(2024, 6, 1, 23, 0, 0),
        labelFormat: 'h a',
        edgeLabelPlacement: 'Shift',
        majorGridLines: { width: 0 },
    };
    var primaryYAxis = { minimum: 140, maximum: 320, interval: 30 };
    var legendSettings = { visible: true, position: 'Top' };
    var chartArea = { border: { width: 0 } };
    var tooltip = { enable: true };
    var pointColorMapping = 'color';
    // ----- Original dataset (matches Angular originalList) -----
    var originalList = [
        { time: new Date(2024, 6, 1, 0, 0, 0), visitors: 150 },
        { time: new Date(2024, 6, 1, 1, 0, 0), visitors: 160 },
        { time: new Date(2024, 6, 1, 2, 0, 0), visitors: 155 },
        { time: new Date(2024, 6, 1, 3, 0, 0), visitors: null },
        { time: new Date(2024, 6, 1, 4, 0, 0), visitors: 170 },
        { time: new Date(2024, 6, 1, 5, 0, 0), visitors: 175 },
        { time: new Date(2024, 6, 1, 6, 0, 0), visitors: 145 },
        { time: new Date(2024, 6, 1, 7, 0, 0), visitors: 180 },
        { time: new Date(2024, 6, 1, 8, 0, 0), visitors: null },
        { time: new Date(2024, 6, 1, 9, 0, 0), visitors: 185 },
        { time: new Date(2024, 6, 1, 10, 0, 0), visitors: 200 },
        { time: new Date(2024, 6, 1, 11, 0, 0), visitors: null },
        { time: new Date(2024, 6, 1, 12, 0, 0), visitors: 220 },
        { time: new Date(2024, 6, 1, 13, 0, 0), visitors: 230 },
        { time: new Date(2024, 6, 1, 14, 0, 0), visitors: null },
        { time: new Date(2024, 6, 1, 15, 0, 0), visitors: 250 },
        { time: new Date(2024, 6, 1, 16, 0, 0), visitors: 260 },
        { time: new Date(2024, 6, 1, 17, 0, 0), visitors: 270 },
        { time: new Date(2024, 6, 1, 18, 0, 0), visitors: null },
        { time: new Date(2024, 6, 1, 19, 0, 0), visitors: 280 },
        { time: new Date(2024, 6, 1, 20, 0, 0), visitors: 250 },
        { time: new Date(2024, 6, 1, 21, 0, 0), visitors: 290 },
        { time: new Date(2024, 6, 1, 22, 0, 0), visitors: 300 },
        { time: new Date(2024, 6, 1, 23, 0, 0), visitors: null },
    ];
    var processChartData = function () { return __awaiter(void 0, void 0, void 0, function () {
        var prompt_1, aiData;
        var _a, _b, _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    if (!chartRef.current)
                        return [2 /*return*/];
                    showSpinnerById('chartSpinner');
                    _d.label = 1;
                case 1:
                    _d.trys.push([1, , 3, 4]);
                    prompt_1 = generatePrompt(originalList);
                    return [4 /*yield*/, (0, ai_input_1.fetchAI)(prompt_1, chartRef.current, getChartStateSnapshot(), originalList)];
                case 2:
                    aiData = _d.sent();
                    (0, chartAction_1.executeChartAction)(aiData, chartRef.current);
                    if ((_c = (_b = (_a = aiData === null || aiData === void 0 ? void 0 : aiData.props) === null || _a === void 0 ? void 0 : _a.series) === null || _b === void 0 ? void 0 : _b[0]) === null || _c === void 0 ? void 0 : _c.dataSource) {
                        setChartData(__spreadArray([], aiData.props.series[0].dataSource, true));
                    }
                    return [3 /*break*/, 4];
                case 3:
                    hideSpinnerById('chartSpinner');
                    return [7 /*endfinally*/];
                case 4: return [2 /*return*/];
            }
        });
    }); };
    // ----- Prompt + chart-state helpers (Angular private methods) -----
    function generatePrompt(data) {
        var fmt = function (d) {
            return "".concat(d.getFullYear(), "-").concat((d.getMonth() + 1)
                .toString()
                .padStart(2, '0'), "-").concat(d
                .getDate()
                .toString()
                .padStart(2, '0'), "-").concat(d.getHours().toString().padStart(2, '0'), "-").concat(d
                .getMinutes()
                .toString()
                .padStart(2, '0'), "-").concat(d.getSeconds().toString().padStart(2, '0'));
        };
        var header = 'Clean the following e-commerce website traffic data, resolve outliers and fill missing values:\n';
        var lines = data
            .map(function (d) { return "".concat(fmt(d.time), ": ").concat(d.visitors === null ? 'null' : d.visitors); })
            .join('\n');
        var footer = '\nand the output cleaned data should be in the yyyy-MM-dd-HH-m-ss:Value format, no other explanation required';
        return header + lines + footer;
    }
    // Add a `color` field on every point so Syncfusion's
    // pointColorMapping='color' can paint the line per-point.
    // Red highlights any point whose value is missing.
    var buildColored = function (list) {
        return list.map(function (p) { return (__assign(__assign({}, p), { color: p.visitors == null ? '#D84227' : '#0066CC' })); });
    };
    var _b = (0, react_1.useState)(buildColored(originalList)), chartData = _b[0], setChartData = _b[1];
    function getChartStateSnapshot() {
        return {
            primaryXAxis: primaryXAxis,
            primaryYAxis: primaryYAxis,
            legendSettings: legendSettings,
            chartArea: chartArea,
            series: [
                {
                    type: 'MultiColoredLine',
                    xName: 'time',
                    yName: 'visitors',
                    pointColorMapping: pointColorMapping
                },
            ],
            title: title,
            subTitle: subTitle
        };
    }
    // Spinner helpers - mirror the Angular standalone helpers.
    var showSpinnerById = function (id) {
        var el = document.getElementById(id);
        if (!el)
            return;
        el.classList.add('visible');
    };
    var hideSpinnerById = function (id) {
        var el = document.getElementById(id);
        if (!el)
            return;
        el.classList.remove('visible');
    };
    return (React.createElement("div", { className: 'control-pane' },
        React.createElement("div", { className: 'control-section' },
            React.createElement(ej2_react_charts_1.ChartComponent, { ref: chartRef, id: "ai-chart", chartArea: chartArea, title: title, subTitle: subTitle, primaryXAxis: primaryXAxis, primaryYAxis: primaryYAxis, legendSettings: legendSettings, tooltip: tooltip, height: "520" },
                React.createElement(ej2_react_charts_1.Inject, { services: [ej2_react_charts_1.DateTime, ej2_react_charts_1.MultiColoredLineSeries, ej2_react_charts_1.LineSeries, ej2_react_charts_1.Legend, ej2_react_charts_1.Tooltip] }),
                React.createElement(ej2_react_charts_1.SeriesCollectionDirective, null,
                    React.createElement(ej2_react_charts_1.SeriesDirective, { dataSource: chartData, xName: "time", yName: "visitors", name: "Visitors", type: "MultiColoredLine", pointColorMapping: pointColorMapping }))),
            React.createElement("div", { id: "chartSpinner", className: "chart-spinner-overlay" },
                React.createElement("div", { className: "loader" })),
            React.createElement(ej2_react_buttons_1.ButtonComponent, { className: "chart-action-button", isPrimary: true, iconCss: "e-icons e-ai-chat", onClick: processChartData, disabled: isLoading, title: "AI Clean (fill missing values & resolve outliers)" })),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null,
                "This sample demonstrates AI-powered data cleaning and preprocessing for an e-commerce website's hourly traffic data. Click the",
                React.createElement("strong", null, "AI Clean"),
                " button to automatically fill missing values and resolve outliers with the help of the AI assist service.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null,
                "The chart visualises hourly visitor counts for a single day. Several hourly slots are intentionally left as ",
                React.createElement("code", null, "null"),
                " in the original data so that the AI can impute them. The",
                React.createElement("strong", null, "AI Clean"),
                " action sends the dataset to the AI service, which returns a cleaned version that fills the gaps and smooths outliers. Originally missing slots are highlighted in",
                React.createElement("code", null, "#D84227"),
                " so they remain visually distinguishable from real, observed values."),
            React.createElement("p", null,
                React.createElement("strong", null, "Injecting Module")),
            React.createElement("p", null,
                "To render a ",
                React.createElement("code", null, "MultiColoredLine"),
                " series, inject the",
                React.createElement("code", null, "MultiColoredLineSeries"),
                " and ",
                React.createElement("code", null, "LineSeries"),
                "modules into ",
                React.createElement("code", null, "services"),
                ". The colour of each point is driven by a ",
                React.createElement("code", null, "pointColorMapping"),
                " field, so missing values can be drawn in a distinct colour without a second series."))));
};
exports.default = AssistiveChart;
