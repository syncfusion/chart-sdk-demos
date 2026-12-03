"use strict";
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
var ej2_react_interactive_chat_1 = require("@syncfusion/ej2-react-interactive-chat");
var ej2_react_charts_1 = require("@syncfusion/ej2-react-charts");
var ej2_react_charts_2 = require("@syncfusion/ej2-react-charts");
var ai_input_1 = require("./model/ai-input");
var chartAction_1 = require("./model/chartAction");
require("./smart-chart.css");
var PALETTE = [
    '#1089E9', '#08CDAA', '#F58400', '#9656FF', '#F9C200',
    '#F954A3', '#05BB3D', '#06B1E2', '#FF4E4E'
];
var SmartChart = function () {
    var aiAssistRef = (0, react_1.useRef)(null);
    var cartesianRef = (0, react_1.useRef)(null);
    var accumulationRef = (0, react_1.useRef)(null);
    var _a = (0, react_1.useState)(false), showHistory = _a[0], setShowHistory = _a[1];
    var _b = (0, react_1.useState)(true), showAssist = _b[0], setShowAssist = _b[1];
    var _c = (0, react_1.useState)([]), histories = _c[0], setHistories = _c[1];
    var _d = (0, react_1.useState)(null), currentHistory = _d[0], setCurrentHistory = _d[1];
    var _e = (0, react_1.useState)([
        'Visualize profit trends over time',
        'Display regional sales comparison',
        'Track monthly website traffic',
    ]), promptSuggestions = _e[0], setPromptSuggestions = _e[1];
    // ---- Axis mapping helpers ----
    var mapAxisType = function (type) {
        switch ((type !== null && type !== void 0 ? type : 'category').toLowerCase()) {
            case 'category': return 'Category';
            case 'numerical': return 'Double';
            case 'datetime': return 'DateTime';
            case 'logarithmic': return 'Logarithmic';
            default: return 'Category';
        }
    };
    var getPrimaryXAxis = function (cfg) {
        var _a, _b, _c, _d, _e, _f, _g;
        var axis = (_b = ((_a = cfg === null || cfg === void 0 ? void 0 : cfg.xAxis) !== null && _a !== void 0 ? _a : [])[0]) !== null && _b !== void 0 ? _b : {
            type: 'category',
            labelRotation: 0,
            majorGridLines: { width: 0 },
            majorTickLines: { width: 0 },
            lineStyle: { width: 0 },
        };
        return {
            title: (_c = axis.title) !== null && _c !== void 0 ? _c : 'X Axis',
            valueType: mapAxisType(axis.type),
            labelRotation: (_d = axis.labelRotation) !== null && _d !== void 0 ? _d : 0,
            majorGridLines: (_e = axis.majorGridLines) !== null && _e !== void 0 ? _e : { width: 0 },
            majorTickLines: (_f = axis.majorTickLines) !== null && _f !== void 0 ? _f : { width: 0 },
            lineStyle: (_g = axis.lineStyle) !== null && _g !== void 0 ? _g : { width: 0 },
        };
    };
    var getPrimaryYAxis = function (cfg) {
        var _a, _b, _c, _d, _e;
        var axis = (_b = ((_a = cfg === null || cfg === void 0 ? void 0 : cfg.yAxis) !== null && _a !== void 0 ? _a : [])[0]) !== null && _b !== void 0 ? _b : {
            majorGridLines: { width: 0 },
            majorTickLines: { width: 0 },
            lineStyle: { width: 0 },
        };
        return {
            title: (_c = axis.title) !== null && _c !== void 0 ? _c : 'Y Axis',
            valueType: mapAxisType(axis.type),
            minimum: typeof axis.min === 'number' ? axis.min : null,
            maximum: typeof axis.max === 'number' ? axis.max : null,
            majorTickLines: (_d = axis.majorTickLines) !== null && _d !== void 0 ? _d : { width: 0 },
            lineStyle: (_e = axis.lineStyle) !== null && _e !== void 0 ? _e : { width: 0 },
        };
    };
    var mapSeriesType = function (type) {
        switch ((type !== null && type !== void 0 ? type : 'column').toLowerCase()) {
            case 'line': return 'Line';
            case 'column': return 'Column';
            case 'spline': return 'Spline';
            case 'area': return 'Area';
            default: return 'Column';
        }
    };
    var mapAccumulationType = function (type) {
        switch ((type !== null && type !== void 0 ? type : 'pie').toLowerCase()) {
            case 'doughnut': return 'Doughnut';
            default: return 'Pie';
        }
    };
    var getSeriesFill = function (s, cfg) {
        if (s === null || s === void 0 ? void 0 : s.fill)
            return s.fill;
        var idx = ((cfg === null || cfg === void 0 ? void 0 : cfg.series) || []).findIndex(function (x) { return x === s; });
        return PALETTE[(idx >= 0 ? idx : 0) % PALETTE.length];
    };
    // ---- Post-load handlers (mirrors the Angular (load) hooks) ----
    var onCartesianLoaded = (0, react_1.useCallback)(function (evt, item) {
        var chart = cartesianRef.current;
        var resp = item === null || item === void 0 ? void 0 : item.response;
        if (!chart || !resp || resp.Applied)
            return;
        (0, chartAction_1.executeChartAction)({ ChartConfig: { series: resp.DeferredSeries } }, chart);
        resp.Applied = true;
    }, []);
    var onAccumulationLoaded = (0, react_1.useCallback)(function (evt, item) {
        var chart = accumulationRef.current;
        var resp = item === null || item === void 0 ? void 0 : item.response;
        if (!chart || !resp || resp.Applied)
            return;
        (0, chartAction_1.executeChartAction)({ ChartConfig: { series: resp.DeferredSeries } }, chart);
        resp.Applied = true;
    }, []);
    // ---- Toolbar / chat handlers ----
    var startNewChat = (0, react_1.useCallback)(function () {
        setPromptSuggestions([
            'Visualize profit trends over time',
            'Display regional sales comparison',
            'Track monthly website traffic',
        ]);
        setShowAssist(false);
        setTimeout(function () {
            setShowAssist(true);
        }, 0);
    }, []);
    var toggleHistory = (0, react_1.useCallback)(function () {
        setShowHistory(function (s) { return !s; });
    }, []);
    var onToolbarItemClicked = (0, react_1.useCallback)(function (args) {
        var _a, _b;
        var icon = (_b = (_a = args === null || args === void 0 ? void 0 : args.item) === null || _a === void 0 ? void 0 : _a.iconCss) !== null && _b !== void 0 ? _b : '';
        if (icon.includes('e-menu'))
            toggleHistory();
        else if (icon.includes('e-edit-notes'))
            startNewChat();
    }, [toggleHistory, startNewChat]);
    var toolbarSettings = {
        items: [
            { iconCss: 'e-icons e-menu', align: 'Right', cssClass: 'custom-btn', tooltip: 'Menu' },
            { iconCss: 'e-icons e-edit-notes', align: 'Right', cssClass: 'custom-btn', tooltip: 'New Chat' },
        ],
        itemClicked: onToolbarItemClicked,
    };
    var responseToolbarSettings = {
        items: [
            { iconCss: 'e-icons e-assist-like', align: 'Right', tooltip: 'Like' },
            { iconCss: 'e-icons e-assist-dislike', align: 'Right', tooltip: 'Dislike' },
        ],
    };
    // ---- Prompt handler (the (promptRequest) event) ----
    var onPromptRequest = (0, react_1.useCallback)(function (args) { return __awaiter(void 0, void 0, void 0, function () {
        var payloadObj, title;
        var _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0: return [4 /*yield*/, (0, ai_input_1.fetchAIForAssistViewPayload)(args.prompt)];
                case 1:
                    payloadObj = _c.sent();
                    (_a = aiAssistRef.current) === null || _a === void 0 ? void 0 : _a.addPromptResponse({ response: payloadObj });
                    title = ((_b = payloadObj === null || payloadObj === void 0 ? void 0 : payloadObj.ChartConfig) === null || _b === void 0 ? void 0 : _b.title) ||
                        String(args.prompt || '').trim() ||
                        'Untitled';
                    setHistories(function (prev) { return __spreadArray([
                        { title: title, date: new Date(), payload: payloadObj }
                    ], prev, true); });
                    return [2 /*return*/];
            }
        });
    }); }, []);
    // ---- History handlers ----
    var openHistory = (0, react_1.useCallback)(function (h) {
        setCurrentHistory(h);
        setShowAssist(false);
        setTimeout(function () {
            setShowAssist(true);
            setTimeout(function () {
                var _a;
                (_a = aiAssistRef.current) === null || _a === void 0 ? void 0 : _a.addPromptResponse({ response: h.payload });
            }, 0);
        }, 0);
    }, []);
    var deleteHistory = (0, react_1.useCallback)(function (h, e) {
        e.stopPropagation();
        setHistories(function (prev) { return prev.filter(function (x) { return x !== h; }); });
    }, []);
    // ---- bannerTemplate ----
    var bannerTemplate = function () { return (React.createElement("div", { className: "banner-content" },
        React.createElement("div", { className: "e-icons e-assistview-icon" }),
        React.createElement("h3", null, "How can I help you today?"),
        React.createElement("i", null, "To get started, provide input or choose a suggestion."))); };
    // ---- responseItemTemplate ----
    // Mirrors the Angular `responseItemTmpl` ng-template.
    var responseItemTemplate = function (props) {
        var item = props;
        var response = item === null || item === void 0 ? void 0 : item.response;
        if (!(response === null || response === void 0 ? void 0 : response.CHART)) {
            return (React.createElement("div", { className: "text-response" }, (response === null || response === void 0 ? void 0 : response.Text) ||
                "Include the keyword 'chart' or any other term commonly associated with data visualization in the prompt."));
        }
        var cfg = response.ChartConfig;
        return (React.createElement(React.Fragment, null,
            React.createElement("div", { className: "chart-text" }, (response === null || response === void 0 ? void 0 : response.Text) || "Here's the chart based on your request:"),
            React.createElement("div", { className: "chart-container" }, (cfg === null || cfg === void 0 ? void 0 : cfg.chartType) === 'cartesian' ? (React.createElement(ej2_react_charts_1.ChartComponent, { ref: function (instance) {
                    cartesianRef.current = instance;
                }, title: (cfg === null || cfg === void 0 ? void 0 : cfg.title) || 'Chart', chartArea: { border: { width: 0.5 } }, primaryXAxis: getPrimaryXAxis(cfg), primaryYAxis: getPrimaryYAxis(cfg), tooltip: { enable: true }, legendSettings: {
                    visible: (cfg === null || cfg === void 0 ? void 0 : cfg.showLegend) !== false,
                    position: 'Bottom',
                }, loaded: function (e) { return onCartesianLoaded(e, item); } },
                React.createElement(ej2_react_charts_1.Inject, { services: [
                        ej2_react_charts_1.LineSeries, ej2_react_charts_1.ColumnSeries, ej2_react_charts_1.SplineSeries, ej2_react_charts_1.AreaSeries,
                        ej2_react_charts_1.Legend, ej2_react_charts_1.Tooltip, ej2_react_charts_1.Category, ej2_react_charts_1.DateTime, ej2_react_charts_1.Logarithmic,
                    ] }),
                React.createElement(ej2_react_charts_1.SeriesCollectionDirective, null, ((cfg === null || cfg === void 0 ? void 0 : cfg.series) || []).map(function (s, i) { return (React.createElement(ej2_react_charts_1.SeriesDirective, { key: i, type: mapSeriesType(s.type), name: s.name, dataSource: s.dataSource || [], xName: "xvalue", yName: "yvalue", fill: getSeriesFill(s, cfg), width: s.width, marker: { visible: true, height: 7, width: 7, shape: 'Circle', isFilled: true } })); })))) : (React.createElement(ej2_react_charts_2.AccumulationChartComponent, { ref: function (instance) {
                    accumulationRef.current = instance;
                }, title: (cfg === null || cfg === void 0 ? void 0 : cfg.title) || 'Chart', tooltip: { enable: true }, legendSettings: {
                    visible: (cfg === null || cfg === void 0 ? void 0 : cfg.showLegend) !== false,
                    position: 'Bottom',
                }, loaded: function (e) { return onAccumulationLoaded(e, item); } },
                React.createElement(ej2_react_charts_1.Inject, { services: [ej2_react_charts_2.PieSeries, ej2_react_charts_2.AccumulationLegend, ej2_react_charts_2.AccumulationTooltip] }),
                React.createElement(ej2_react_charts_2.AccumulationSeriesCollectionDirective, null, ((cfg === null || cfg === void 0 ? void 0 : cfg.series) || []).map(function (s, i) { return (React.createElement(ej2_react_charts_2.AccumulationSeriesDirective, { key: i, type: mapAccumulationType(s.type), name: s.name, dataSource: s.dataSource || [], xName: "xvalue", yName: "yvalue", innerRadius: (s.type || '').toLowerCase() === 'doughnut' ? '70%' : '0%' })); })))))));
    };
    // ---- Render ----
    return (React.createElement("div", { className: 'control-pane' },
        React.createElement("div", { className: 'control-section' },
            React.createElement("div", { className: "smart-chart-layout" },
                React.createElement("div", { className: "assistview-pane" }, showAssist && (React.createElement("div", { className: "default-aiassistview" },
                    React.createElement(ej2_react_interactive_chat_1.AIAssistViewComponent, { id: "aiAssistView", ref: aiAssistRef, showHeader: true, width: "100%", height: "100%", toolbarSettings: toolbarSettings, promptSuggestions: promptSuggestions, responseToolbarSettings: responseToolbarSettings, bannerTemplate: bannerTemplate, responseItemTemplate: responseItemTemplate, promptRequest: onPromptRequest })))),
                showHistory && (React.createElement("div", { className: "history-pane" },
                    React.createElement("div", { className: "history-header" },
                        React.createElement("h3", null, "Chat History"),
                        React.createElement("button", { className: "icon-btn", onClick: toggleHistory, title: "Close", "aria-label": "Close" },
                            React.createElement("span", { className: "e-icons e-close" }))),
                    React.createElement("div", { className: "history-scroll" },
                        histories.map(function (h) { return (React.createElement("div", { key: h.title + String(h.date), className: 'history-item' +
                                (currentHistory === h ? ' active' : ''), onClick: function () { return openHistory(h); } },
                            React.createElement("div", { className: "history-text" },
                                React.createElement("div", { className: "history-title" }, h.title),
                                React.createElement("div", { className: "history-date" }, h.date.toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: '2-digit',
                                    year: 'numeric',
                                }))),
                            React.createElement("button", { className: "icon-btn danger", title: "Delete", onClick: function (e) { return deleteHistory(h, e); }, "aria-label": "Delete" },
                                React.createElement("span", { className: "e-icons e-trash" })))); }),
                        histories.length === 0 && (React.createElement("div", { className: "empty" }, "No history yet."))))))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null,
                "This sample demonstrates the Syncfusion ",
                React.createElement("strong", null, "AI Assist"),
                "component for the chart control. Type a natural-language prompt containing the keyword ",
                React.createElement("em", null, "chart"),
                " (or ",
                React.createElement("em", null, "graph"),
                ",",
                React.createElement("em", null, "plot"),
                ", ",
                React.createElement("em", null, "pie"),
                ", ",
                React.createElement("em", null, "line"),
                ", ",
                React.createElement("em", null, "column"),
                ",",
                React.createElement("em", null, "area"),
                ", etc.) and the assistant will return a chart configuration that the right-hand panel renders immediately.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null,
                "The ",
                React.createElement("strong", null, "AI Assist"),
                " panel accepts free-form user prompts and returns a structured ",
                React.createElement("code", null, "ChartConfig"),
                " payload describing the chart type, axes, series, and data points. The right-hand chart pane dynamically switches between a",
                React.createElement("code", null, "ChartComponent"),
                " (cartesian) and an",
                React.createElement("code", null, "AccumulationChartComponent"),
                " (pie / doughnut) based on the ",
                React.createElement("code", null, "chartType"),
                " field. The history pane keeps a scrollable list of past prompts so they can be re-opened."),
            React.createElement("p", null,
                React.createElement("strong", null, "Injecting Module")),
            React.createElement("p", null,
                "Chart features are split into per-module services. To render cartesian series inject ",
                React.createElement("code", null, "LineSeries"),
                ",",
                React.createElement("code", null, "ColumnSeries"),
                ", ",
                React.createElement("code", null, "SplineSeries"),
                ",",
                React.createElement("code", null, "AreaSeries"),
                ", ",
                React.createElement("code", null, "Category"),
                ",",
                React.createElement("code", null, "DateTime"),
                ", and ",
                React.createElement("code", null, "Logarithmic"),
                " as needed. For pie / doughnut series inject",
                React.createElement("code", null, "PieSeries"),
                ", ",
                React.createElement("code", null, "AccumulationLegend"),
                ", and",
                React.createElement("code", null, "AccumulationTooltip"),
                "."),
            React.createElement("p", null,
                "More information on the AI Assist control is available in the",
                React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/ai-assistview/getting-started/", "aria-label": "Navigate to the documentation for AI AssistView in React" }, "documentation section.")))));
};
exports.default = SmartChart;
