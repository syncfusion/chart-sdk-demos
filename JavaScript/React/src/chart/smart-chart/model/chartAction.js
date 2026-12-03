"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.executeChartAction = void 0;
var executeChartAction = function (data, chart) {
    var _a, _b;
    if (!((_a = data === null || data === void 0 ? void 0 : data.ChartConfig) === null || _a === void 0 ? void 0 : _a.series) || !((_b = chart) === null || _b === void 0 ? void 0 : _b.series))
        return;
    var incoming = data.ChartConfig.series;
    chart.series.forEach(function (s, i) {
        var _a;
        s.dataSource = Array.isArray((_a = incoming[i]) === null || _a === void 0 ? void 0 : _a.dataSource) ? incoming[i].dataSource : [];
    });
    chart.setProperties(data.ChartConfig.series, true);
};
exports.executeChartAction = executeChartAction;
