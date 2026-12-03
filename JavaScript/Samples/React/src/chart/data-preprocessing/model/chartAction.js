"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.executeChartAction = void 0;
var executeChartAction = function (data, chart, includedProps) {
    if (data === null || data === void 0 ? void 0 : data.props) {
        chart.setProperties(data.props, false);
    }
};
exports.executeChartAction = executeChartAction;
