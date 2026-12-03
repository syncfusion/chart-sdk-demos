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
exports.StackedSmartLabels = exports.data1 = void 0;
/**
 * Sample for Stacked Column with Smart Labels
 */
var React = require("react");
var ej2_react_charts_1 = require("@syncfusion/ej2-react-charts");
var theme_color_1 = require("./theme-color");
var ej2_base_1 = require("@syncfusion/ej2-base");
var sample_base_1 = require("../common/sample-base");
exports.data1 = [
    { x: 'Q1 2025', samsung: 72.3, apple: 56.2, xiaomi: 42.7, oppo: 7.4, vivo: 5.2, others: 70.7 },
    { x: 'Q2 2025', samsung: 75.9, apple: 57.1, xiaomi: 43.9, oppo: 6.2, vivo: 3.9, others: 4.9 },
    { x: 'Q3 2025', samsung: 80.1, apple: 60.3, xiaomi: 46.0, oppo: 4.8, vivo: 3.9, others: 78.9 },
    { x: 'Q4 2025', samsung: 85.5, apple: 62.7, xiaomi: 48.9, oppo: 6.4, vivo: 5.8, others: 81.5 }
];
var SERIES_COLORS = ['#6355C7', '#00AEE0', '#FFB400', '#4CAF50', '#E56590', '#9B59B6'];
var SMALL_VALUE_THRESHOLD = 3;
var SAMPLE_CSS = "\n    .control-fluid {\n        padding: 0px !important;\n    }";
var StackedSmartLabels = /** @class */ (function (_super) {
    __extends(StackedSmartLabels, _super);
    function StackedSmartLabels() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    StackedSmartLabels.prototype.onChartLoad = function (args) {
        var chart = document.getElementById('charts');
        if (chart) {
            chart.setAttribute('title', '');
        }
    };
    StackedSmartLabels.prototype.load = function (args) {
        (0, theme_color_1.loadChartTheme)(args);
    };
    StackedSmartLabels.prototype.createSmartLabelSettings = function (seriesColor) {
        return {
            visible: true,
            position: 'Top',
            format: '{value}M',
            labelIntersectAction: 'RelocateHorizontally',
            font: {
                color: '#FFFFFF',
                fontWeight: '700',
                size: ej2_base_1.Browser.isDevice ? '10px' : '12px',
                fontFamily: 'Segoe UI'
            },
            margin: { left: 24, right: 24, top: 12, bottom: 12 },
            smartLabelSettings: {
                background: seriesColor,
                border: { color: seriesColor, width: 1.5 },
                connectorLineStyle: { color: seriesColor, width: 2 },
                pointerShape: 'Arrow'
            },
            rx: 7,
            ry: 7
        };
    };
    StackedSmartLabels.prototype.hideTinyLabels = function (args) {
        if (!args.point || typeof args.point.y !== 'number') {
            return;
        }
        if (args.point.y < SMALL_VALUE_THRESHOLD) {
            args.cancel = true;
        }
    };
    StackedSmartLabels.prototype.render = function () {
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("style", null, SAMPLE_CSS),
            React.createElement("div", { className: 'control-section' },
                React.createElement(ej2_react_charts_1.ChartComponent, { id: 'charts', style: { textAlign: 'center' }, primaryXAxis: {
                        valueType: 'Category',
                        visible: true,
                        majorGridLines: { width: 0 },
                        majorTickLines: { width: 0 }
                    }, primaryYAxis: {
                        visible: true,
                        title: 'Shipments (Millions of Units)',
                        labelFormat: '{value}M',
                        minimum: 0,
                        maximum: 400,
                        interval: 50,
                        majorGridLines: { color: '#E2E8F0', width: 1 },
                        majorTickLines: { width: 0 },
                        lineStyle: { width: 0 }
                    }, chartArea: { background: 'transparent', border: { width: 0 } }, width: '100%', title: 'Global Smartphone Shipments by Vendor (2025)', subTitle: 'Smart labels automatically reposition small stacked-segment labels to avoid overlap.', legendSettings: { visible: true, position: 'Bottom', enableHighlight: true }, tooltip: {
                        enable: true,
                        shared: true,
                        format: '${series.name}: <b>${point.y}</b>',
                        header: '${point.x}'
                    }, load: this.load.bind(this), loaded: this.onChartLoad.bind(this), textRender: this.hideTinyLabels.bind(this) },
                    React.createElement(ej2_react_charts_1.Inject, { services: [ej2_react_charts_1.StackingColumnSeries, ej2_react_charts_1.Category, ej2_react_charts_1.DataLabel, ej2_react_charts_1.Tooltip, ej2_react_charts_1.Legend, ej2_react_charts_1.Highlight] }),
                    React.createElement(ej2_react_charts_1.SeriesCollectionDirective, null,
                        React.createElement(ej2_react_charts_1.SeriesDirective, { dataSource: exports.data1, xName: 'x', yName: 'samsung', type: 'StackingColumn', name: 'Samsung', fill: SERIES_COLORS[0], columnWidth: 0.5, marker: { dataLabel: this.createSmartLabelSettings(SERIES_COLORS[0]) } }),
                        React.createElement(ej2_react_charts_1.SeriesDirective, { dataSource: exports.data1, xName: 'x', yName: 'apple', type: 'StackingColumn', name: 'Apple', fill: SERIES_COLORS[1], columnWidth: 0.5, marker: { dataLabel: this.createSmartLabelSettings(SERIES_COLORS[1]) } }),
                        React.createElement(ej2_react_charts_1.SeriesDirective, { dataSource: exports.data1, xName: 'x', yName: 'xiaomi', type: 'StackingColumn', name: 'Xiaomi', fill: SERIES_COLORS[2], columnWidth: 0.5, marker: { dataLabel: this.createSmartLabelSettings(SERIES_COLORS[2]) } }),
                        React.createElement(ej2_react_charts_1.SeriesDirective, { dataSource: exports.data1, xName: 'x', yName: 'oppo', type: 'StackingColumn', name: 'OPPO', fill: SERIES_COLORS[3], columnWidth: 0.5, marker: { dataLabel: this.createSmartLabelSettings(SERIES_COLORS[3]) } }),
                        React.createElement(ej2_react_charts_1.SeriesDirective, { dataSource: exports.data1, xName: 'x', yName: 'vivo', type: 'StackingColumn', name: 'vivo', fill: SERIES_COLORS[4], columnWidth: 0.5, marker: { dataLabel: this.createSmartLabelSettings(SERIES_COLORS[4]) } }),
                        React.createElement(ej2_react_charts_1.SeriesDirective, { dataSource: exports.data1, xName: 'x', yName: 'others', type: 'StackingColumn', name: 'Others', fill: SERIES_COLORS[5], columnWidth: 0.5, marker: { dataLabel: this.createSmartLabelSettings(SERIES_COLORS[5]) } })))),
            React.createElement("div", { id: 'action-description' },
                React.createElement("p", null, "This React stacked column chart example demonstrates smart labels on stacked segments. Data labels are automatically repositioned when space is limited, so the chart stays readable.")),
            React.createElement("div", { id: 'description' },
                React.createElement("p", null, "This example demonstrates the smart label feature in a stacked column chart. When a stacked segment does not have enough space to display a data label, the label is automatically moved outside the segment and connected using a callout line."),
                React.createElement("p", null,
                    React.createElement("code", null, "Smart Labels"),
                    " provide intelligent label placement with the following features:"),
                React.createElement("ul", null,
                    React.createElement("li", null, "Automatic repositioning of labels when space is limited"),
                    React.createElement("li", null, "Connector lines linking relocated labels to their corresponding segments"),
                    React.createElement("li", null, "Series-based label and connector styling"),
                    React.createElement("li", null, "Customizable label formatting and positioning options")),
                React.createElement("p", null,
                    React.createElement("code", null, "Tooltips"),
                    " are enabled in this example. To see the tooltip in action, hover over a point or tap on a point in touch-enabled devices."),
                React.createElement("p", { style: { fontWeight: 500 } },
                    React.createElement("b", null, "Injecting Module")),
                React.createElement("p", null,
                    "Chart component features are segregated into individual feature-wise modules. To use stacking column series with smart labels, we need to inject ",
                    React.createElement("code", null, "StackingColumnSeries"),
                    " and ",
                    React.createElement("code", null, "DataLabel"),
                    " modules."),
                React.createElement("p", null,
                    "More information on the stacking column series with smart labels can be found in this ",
                    React.createElement("a", { target: '_blank', href: 'https://ej2.syncfusion.com/documentation/chart/data-labels/', "aria-label": 'Navigate to the documentation for Smart Labels in React Chart component' }, "documentation section"),
                    "."))));
    };
    return StackedSmartLabels;
}(sample_base_1.SampleBase));
exports.StackedSmartLabels = StackedSmartLabels;
