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
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchAIForAssistViewPayload = void 0;
var ai_service_1 = require("../backend/ai-service");
var sf_ai_schema_1 = require("./sf-ai-schema");
function fetchAIForAssistViewPayload(text) {
    return __awaiter(this, void 0, void 0, function () {
        var isChart, cfg, leadIn;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    isChart = isChartRequest(text);
                    return [4 /*yield*/, fetchAIConfig(text)];
                case 1:
                    cfg = _a.sent();
                    (cfg.series || []).forEach(function (s) { return (s.visible = true); });
                    leadIn = isChart
                        ? getRandomLeadIn()
                        : "Here's a sample chart - include the keyword 'chart' (or 'graph', 'plot', 'pie', 'line', etc.) to describe the kind of visualisation you want.";
                    return [2 /*return*/, { Text: leadIn, CHART: true, ChartConfig: cfg }];
            }
        });
    });
}
exports.fetchAIForAssistViewPayload = fetchAIForAssistViewPayload;
// src/app/ai-smartChart/model/ai-input.ts
function buildChartSystemPrompt() {
    return "\nYou are a data visualization assistant.\nReturn ONLY JSON with this envelope and field names:\n- Must include \"props\" and \"properties\".\n- \"properties\" MUST include \"series\": array of series objects.\n- Do NOT return \"properties.data\".\n        ### Supported Chart Types\n        - **Chart Type**: Only 'cartesian' or 'circular'\n        - **Series Types**: Line, Column, Spline, Area, Pie, Doughnut\nShape:\n{\n  \"props\": {\n    \"chartType\": \"cartesian | circular\",\n    \"title\": \"<Chart Title>\",\n    \"showLegend\": true,\n    \"sideBySidePlacement\": true | false,\n    \"xAxis\": [ { \"type\": \"category | numerical | datetime | logarithmic\", \"title\": \"xvalue\", \"labelRotation\": 0 } ],\n    \"yAxis\": [ { \"type\": \"numerical | logarithmic\", \"title\": \"yvalue\", \"min\": 0 } ]\n  },\n  \"properties\": {\n    \"series\": [\n      {\n        \"type\": \"line | column | spline | area | pie | doughnut\",\n        \"name\": \"<Series Name>\",\n        \"dataSource\": [   { \"xvalue\": \"North\", \"yvalue\": 100 },\n                { \"xvalue\": \"South\", \"yvalue\": 80 },\n                { \"xvalue\": \"East\", \"yvalue\": 60 },\n                { \"xvalue\": \"West\", \"yvalue\": 90 } ],\n        \"tooltip\": true | false\n      }\n    ]\n  }\n}\nRules:\n- Infer chartType from keywords.\n- Title: Derive a meaningful title from the user input.\n- For cartesian charts, include xAxis and yAxis.\n- Use xvalue/yvalue pairs in dataSource.\n- Default showLegend to true.\n- Data Source: Always include 'xvalue' and 'yvalue' pairs.\n- Return ONLY JSON, no code fences.\n".trim();
}
function isChartRequest(text) {
    if (!text)
        return false;
    var t = text.toLowerCase();
    var keywords = [
        "chart", "graph", "plot", "visualize", "visualization", "data",
        "statistics", "bar", "pie", "line", "area", "column", "doughnut", "comparison", "track", "compare", "display"
    ];
    return keywords.some(function (k) { return t.includes(k); });
}
// src/app/ai-smartChart/model/ai-input.ts
function fetchAIConfig(text) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j;
    return __awaiter(this, void 0, void 0, function () {
        var schema, systemPrompt, raw, _k, extractJson, jsonStr, data, props, properties, pFallback, series, seriesTypes, chartType, anyCircular, cfg, xTitle, yTitle;
        return __generator(this, function (_l) {
            switch (_l.label) {
                case 0:
                    if (!text)
                        return [2 /*return*/, generateDefaultChartConfig('')];
                    schema = (0, sf_ai_schema_1.generateChartSchema)('chart');
                    systemPrompt = buildChartSystemPrompt();
                    _l.label = 1;
                case 1:
                    _l.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, (0, ai_service_1.serverAIRequest)({
                            messages: [
                                { role: 'system', content: systemPrompt },
                                { role: 'user', content: text }
                            ],
                            schema: schema
                        })];
                case 2:
                    raw = _l.sent();
                    return [3 /*break*/, 4];
                case 3:
                    _k = _l.sent();
                    raw = undefined;
                    return [3 /*break*/, 4];
                case 4:
                    if (!raw)
                        return [2 /*return*/, generateDefaultChartConfig(text)];
                    extractJson = function (s) {
                        var _a, _b, _c, _d;
                        var fenceJson = (_b = (_a = s.match(/```json\s*([\s\S]*?)```/i)) === null || _a === void 0 ? void 0 : _a[1]) === null || _b === void 0 ? void 0 : _b.trim();
                        if (fenceJson)
                            return fenceJson;
                        var fenceAny = (_d = (_c = s.match(/```\s*([\s\S]*?)```/i)) === null || _c === void 0 ? void 0 : _c[1]) === null || _d === void 0 ? void 0 : _d.trim();
                        if (fenceAny)
                            return fenceAny;
                        var first = s.indexOf('{');
                        var last = s.lastIndexOf('}');
                        if (first !== -1 && last !== -1 && last > first)
                            return s.slice(first, last + 1).trim();
                        return undefined;
                    };
                    jsonStr = extractJson(raw);
                    if (!jsonStr)
                        return [2 /*return*/, generateDefaultChartConfig(text)];
                    try {
                        data = JSON.parse(jsonStr);
                    }
                    catch (_m) {
                        return [2 /*return*/, generateDefaultChartConfig(text)];
                    }
                    props = (_a = data === null || data === void 0 ? void 0 : data.props) !== null && _a !== void 0 ? _a : {};
                    properties = (_b = data === null || data === void 0 ? void 0 : data.properties) !== null && _b !== void 0 ? _b : {};
                    pFallback = (_f = (_e = (_d = (_c = data === null || data === void 0 ? void 0 : data.props) === null || _c === void 0 ? void 0 : _c.properties) !== null && _d !== void 0 ? _d : data === null || data === void 0 ? void 0 : data.properties) !== null && _e !== void 0 ? _e : data === null || data === void 0 ? void 0 : data.props) !== null && _f !== void 0 ? _f : data;
                    series = Array.isArray(pFallback === null || pFallback === void 0 ? void 0 : pFallback.series) ? pFallback.series : [];
                    if (!series.length)
                        return [2 /*return*/, generateDefaultChartConfig(text)];
                    seriesTypes = new Set(series.map(function (s) { var _a; return String((_a = s === null || s === void 0 ? void 0 : s.type) !== null && _a !== void 0 ? _a : '').toLowerCase(); }));
                    chartType = (pFallback === null || pFallback === void 0 ? void 0 : pFallback.chartType) && (pFallback.chartType === 'cartesian' || pFallback.chartType === 'circular')
                        ? pFallback.chartType
                        : undefined;
                    if (!chartType) {
                        anyCircular = Array.from(seriesTypes).some(function (t) { return t === 'pie' || t === 'doughnut' || t === 'donut'; });
                        chartType = anyCircular ? 'circular' : 'cartesian';
                    }
                    cfg = {
                        chartType: chartType,
                        title: (_h = (_g = props === null || props === void 0 ? void 0 : props.title) !== null && _g !== void 0 ? _g : pFallback === null || pFallback === void 0 ? void 0 : pFallback.title) !== null && _h !== void 0 ? _h : 'Chart',
                        showLegend: (_j = (typeof (props === null || props === void 0 ? void 0 : props.legend) === 'boolean' ? props.legend : undefined)) !== null && _j !== void 0 ? _j : ((pFallback === null || pFallback === void 0 ? void 0 : pFallback.showLegend) !== undefined ? !!pFallback.showLegend : true),
                        sideBySidePlacement: !!(pFallback === null || pFallback === void 0 ? void 0 : pFallback.sideBySidePlacement),
                        series: series
                    };
                    if (chartType === 'cartesian') {
                        xTitle = props === null || props === void 0 ? void 0 : props.xAxis[0].title;
                        yTitle = props === null || props === void 0 ? void 0 : props.yAxis[0].title;
                        cfg.xAxis = Array.isArray(pFallback === null || pFallback === void 0 ? void 0 : pFallback.xAxis) && pFallback.xAxis.length
                            ? pFallback.xAxis
                            : [{ type: 'category', title: xTitle, labelRotation: 0 }];
                        cfg.yAxis = Array.isArray(pFallback === null || pFallback === void 0 ? void 0 : pFallback.yAxis) && pFallback.yAxis.length
                            ? pFallback.yAxis
                            : [{ type: 'numerical', title: yTitle, min: 0 }];
                    }
                    return [2 /*return*/, cfg];
            }
        });
    });
}
function getRandomLeadIn() {
    var lines = [
        "Here's the chart based on your request:",
        "Your data visualization is ready:",
        "Generated chart as per your input:",
        "This chart illustrates the information you asked for:",
        "Here's what your data looks like in chart form:",
        "Hope this chart helps you see the trends clearly!",
        "Transformed your idea into a visual story:",
        "Turning numbers into visuals—here's your chart!"
    ];
    return lines[Math.floor(Math.random() * lines.length)];
}
function generateDefaultChartConfig(text) {
    var lower = (text || '').toLowerCase();
    if (lower.includes('pie') || lower.includes('doughnut')) {
        return { chartType: 'circular', title: 'Sample Pie Chart', showLegend: true, series: [{
                    type: 'pie', name: 'Market Share', tooltip: true,
                    dataSource: [{ xvalue: 'A', yvalue: 40 }, { xvalue: 'B', yvalue: 30 }, { xvalue: 'C', yvalue: 20 }, { xvalue: 'D', yvalue: 10 }]
                }] };
    }
    if (lower.includes('line') || lower.includes('trend')) {
        return { chartType: 'cartesian', title: 'Sample Line Chart', showLegend: true,
            xAxis: [{ type: 'category', title: 'Time Period' }], yAxis: [{ type: 'numerical', title: 'Values' }],
            series: [{ type: 'line', name: 'Trend Data', tooltip: true,
                    dataSource: [{ xvalue: 'Q1', yvalue: 21 }, { xvalue: 'Q2', yvalue: 24 }, { xvalue: 'Q3', yvalue: 36 }, { xvalue: 'Q4', yvalue: 38 }] }] };
    }
    if (lower.includes('area')) {
        return { chartType: 'cartesian', title: 'Sample Area Chart', showLegend: true,
            xAxis: [{ type: 'category', title: 'Months' }], yAxis: [{ type: 'numerical', title: 'Revenue' }],
            series: [{ type: 'area', name: 'Revenue', tooltip: true,
                    dataSource: [{ xvalue: 'Jan', yvalue: 10 }, { xvalue: 'Feb', yvalue: 20 }, { xvalue: 'Mar', yvalue: 30 }, { xvalue: 'Apr', yvalue: 40 }, { xvalue: 'May', yvalue: 50 }, { xvalue: 'Jun', yvalue: 60 }] }] };
    }
    return { chartType: 'cartesian', title: 'Sample Column Chart', showLegend: true, sideBySidePlacement: true,
        xAxis: [{ type: 'category', title: 'Categories' }], yAxis: [{ type: 'numerical', title: 'Values' }],
        series: [{ type: 'column', name: 'Sales Data', tooltip: true,
                dataSource: [{ xvalue: 'Jan', yvalue: 35 }, { xvalue: 'Feb', yvalue: 28 }, { xvalue: 'Mar', yvalue: 34 }],
            }]
    };
}
