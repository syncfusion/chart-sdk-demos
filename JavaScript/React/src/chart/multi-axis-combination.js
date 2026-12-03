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
exports.MultiAxisCombination = exports.additionalAxes = exports.primaryYAxis = exports.primaryXAxis = exports.climateData = void 0;
/**
 * Sample for a multi-axis combination chart.
 */
var React = require("react");
var ej2_react_charts_1 = require("@syncfusion/ej2-react-charts");
var ej2_base_1 = require("@syncfusion/ej2-base");
var sample_base_1 = require("../common/sample-base");
var theme_color_1 = require("./theme-color");
exports.climateData = [
    {
        Month: new Date(2025, 0, 1),
        TemperatureAnomaly: 1.75,
        AtmosphericCO2: 426.65,
        SeaIceExtent: 13.11
    },
    {
        Month: new Date(2025, 1, 1),
        TemperatureAnomaly: 1.59,
        AtmosphericCO2: 427.09,
        SeaIceExtent: 14.26
    },
    {
        Month: new Date(2025, 2, 1),
        TemperatureAnomaly: 1.60,
        AtmosphericCO2: 428.15,
        SeaIceExtent: 14.33
    },
    {
        Month: new Date(2025, 3, 1),
        TemperatureAnomaly: 1.51,
        AtmosphericCO2: 429.35,
        SeaIceExtent: 13.73
    },
    {
        Month: new Date(2025, 4, 1),
        TemperatureAnomaly: 1.40,
        AtmosphericCO2: 430.51,
        SeaIceExtent: 12.68
    },
    {
        Month: new Date(2025, 5, 1),
        TemperatureAnomaly: 1.42,
        AtmosphericCO2: 429.95,
        SeaIceExtent: 10.82
    },
    {
        Month: new Date(2025, 6, 1),
        TemperatureAnomaly: 1.37,
        AtmosphericCO2: 427.87,
        SeaIceExtent: 8.02
    },
    {
        Month: new Date(2025, 7, 1),
        TemperatureAnomaly: 1.39,
        AtmosphericCO2: 425.71,
        SeaIceExtent: 5.92
    },
    {
        Month: new Date(2025, 8, 1),
        TemperatureAnomaly: 1.44,
        AtmosphericCO2: 424.82,
        SeaIceExtent: 4.68
    },
    {
        Month: new Date(2025, 9, 1),
        TemperatureAnomaly: 1.48,
        AtmosphericCO2: 425.46,
        SeaIceExtent: 6.08
    },
    {
        Month: new Date(2025, 10, 1),
        TemperatureAnomaly: 1.53,
        AtmosphericCO2: 426.98,
        SeaIceExtent: 9.04
    },
    {
        Month: new Date(2025, 11, 1),
        TemperatureAnomaly: 1.55,
        AtmosphericCO2: 428.12,
        SeaIceExtent: 11.83
    }
];
exports.primaryXAxis = {
    valueType: 'DateTimeCategory',
    intervalType: 'Months',
    interval: 1,
    labelFormat: 'MMM',
    edgeLabelPlacement: 'Shift',
    plotOffsetLeft: 10,
    plotOffsetRight: 10,
    majorGridLines: {
        width: 0
    },
    minorGridLines: {
        width: 0
    },
    majorTickLines: {
        width: 0
    },
    lineStyle: {
        width: 0
    },
    labelStyle: {
        fontFamily: 'Segoe UI',
        fontWeight: '600',
        size: '12px'
    }
};
exports.primaryYAxis = {
    title: 'Temperature Anomaly (°C)',
    minimum: 1.2,
    maximum: 1.8,
    interval: 0.1,
    labelFormat: '{value}°C',
    edgeLabelPlacement: 'Shift',
    majorGridLines: {
        width: 1,
        dashArray: '3,4'
    },
    minorGridLines: {
        width: 0
    },
    majorTickLines: {
        width: 0
    },
    lineStyle: {
        width: 1.5,
        color: '#F97316'
    },
    labelStyle: {
        fontFamily: 'Segoe UI',
        fontWeight: '600',
        size: '12px',
        color: '#EA580C'
    },
    titleStyle: {
        fontFamily: 'Segoe UI',
        fontWeight: '700',
        size: '13px',
        color: '#EA580C',
        textAlignment: 'Center'
    }
};
exports.additionalAxes = [
    {
        name: 'CO2Axis',
        title: 'Atmospheric CO₂ (ppm)',
        opposedPosition: true,
        minimum: 422,
        maximum: 432,
        interval: 2,
        labelFormat: '{value} ppm',
        edgeLabelPlacement: 'Shift',
        majorGridLines: {
            width: 0
        },
        minorGridLines: {
            width: 0
        },
        majorTickLines: {
            width: 0
        },
        lineStyle: {
            width: 1.5,
            color: '#2563EB'
        },
        labelStyle: {
            fontFamily: 'Segoe UI',
            fontWeight: '600',
            size: '12px',
            color: '#2563EB'
        },
        titleStyle: {
            fontFamily: 'Segoe UI',
            fontWeight: '700',
            size: '13px',
            color: '#2563EB',
            textAlignment: 'Center'
        }
    },
    {
        name: 'SeaIceAxis',
        title: 'Arctic Sea Ice (million km²)',
        opposedPosition: true,
        minimum: 4,
        maximum: 16,
        interval: 2,
        labelFormat: '{value}M',
        edgeLabelPlacement: 'Shift',
        majorGridLines: {
            width: 0
        },
        minorGridLines: {
            width: 0
        },
        majorTickLines: {
            width: 0
        },
        lineStyle: {
            width: 1.5,
            color: '#059669'
        },
        labelStyle: {
            fontFamily: 'Segoe UI',
            fontWeight: '600',
            size: '12px',
            color: '#059669'
        },
        titleStyle: {
            fontFamily: 'Segoe UI',
            fontWeight: '700',
            size: '13px',
            color: '#059669',
            textAlignment: 'Center'
        }
    }
];
var SAMPLE_CSS = "\n    .control-fluid {\n        padding: 0 !important;\n    }\n\n    .climate-chart-container {\n        width: 100%;\n        box-sizing: border-box;\n        padding: 18px 20px 8px;\n        background: transparent;\n        border: 1px solid #dce5ef;\n        border-radius: 18px;\n        box-shadow:\n            0 1px 2px rgba(15, 23, 42, 0.03),\n            0 10px 28px rgba(15, 23, 42, 0.06);\n    }\n\n    .climate-feature-list {\n        margin: 12px 0;\n        padding-left: 24px;\n        list-style-type: disc;\n    }\n\n    .climate-feature-list li {\n        display: list-item;\n        margin-bottom: 6px;\n    }\n\n    .climate-insight {\n        position: relative;\n        width: 0;\n        height: 0;\n        pointer-events: none;\n    }\n\n    .climate-insight-marker {\n        position: absolute;\n        top: -7px;\n        left: -7px;\n        z-index: 3;\n        width: 14px;\n        height: 14px;\n        box-sizing: border-box;\n        border: 2px solid #fff;\n        background: currentColor;\n    }\n\n    .climate-insight-marker-circle {\n        border-radius: 50%;\n    }\n\n    .climate-insight-marker-diamond {\n        transform: rotate(45deg);\n    }\n\n    .climate-insight-marker-rectangle {\n        border-radius: 2px;\n    }\n\n    .climate-insight-leader {\n        position: absolute;\n        z-index: 2;\n        background: currentColor;\n        opacity: 0.55;\n    }\n\n    .climate-insight-pill {\n        position: absolute;\n        z-index: 2;\n        display: inline-flex;\n        align-items: center;\n        gap: 8px;\n        min-height: 32px;\n        box-sizing: border-box;\n        padding: 6px 12px 6px 8px;\n        border: 1px solid #dbe4ee;\n        border-radius: 8px;\n        background: var(--sf-chart-bg, #fff);\n        box-shadow: 0 6px 16px rgba(15, 23, 42, 0.12);\n        color: #334155;\n        font-family: \"Segoe UI\", sans-serif;\n        font-size: 11px;\n        font-weight: 600;\n        line-height: 14px;\n        white-space: nowrap;\n    }\n\n    .climate-insight-anchor-down .climate-insight-pill {\n        top: 34px;\n        left: 0;\n        transform: translate(-50%, 0);\n    }\n\n    .climate-insight-anchor-down .climate-insight-leader {\n        top: 9px;\n        left: 0;\n        width: 1.5px;\n        height: 23px;\n        transform: translateX(-50%);\n    }\n\n    .climate-insight-anchor-up .climate-insight-pill {\n        top: -34px;\n        left: 0;\n        transform: translate(-50%, -100%);\n    }\n\n    .climate-insight-anchor-up .climate-insight-leader {\n        top: -32px;\n        left: 0;\n        width: 1.5px;\n        height: 23px;\n        transform: translateX(-50%);\n    }\n\n    .climate-insight-anchor-right .climate-insight-pill {\n        top: 0;\n        left: 34px;\n        transform: translate(0, -50%);\n    }\n\n    .climate-insight-anchor-right .climate-insight-leader {\n        top: 0;\n        left: 9px;\n        width: 23px;\n        height: 1.5px;\n        transform: translateY(-50%);\n    }\n\n    .climate-chart-rtl .climate-insight-anchor-right .climate-insight-pill {\n        right: 34px;\n        left: auto;\n        transform: translate(0, -50%);\n    }\n\n    .climate-chart-rtl .climate-insight-anchor-right .climate-insight-leader {\n        right: 9px;\n        left: auto;\n        width: 23px;\n        height: 1.5px;\n        transform: translateY(-50%);\n    }\n\n    .climate-insight-pin {\n        width: 9px;\n        height: 9px;\n        flex: 0 0 9px;\n    }\n\n    .climate-insight-pin-circle {\n        border-radius: 50%;\n    }\n\n    .climate-insight-pin-diamond {\n        transform: rotate(45deg);\n    }\n\n    .climate-insight-pin-rectangle {\n        border-radius: 1.5px;\n    }\n\n    .climate-insight-label {\n        color: #334155;\n        font-weight: 600;\n    }\n\n    .climate-insight-value {\n        padding: 1px 6px;\n        border-radius: 4px;\n        background: rgba(15, 23, 42, 0.04);\n        font-weight: 700;\n    }\n\n    .climate-insight-blue {\n        color: #2563eb;\n    }\n\n    .climate-insight-blue .climate-insight-pin {\n        background: #2563eb;\n    }\n\n    .climate-insight-blue .climate-insight-value {\n        color: #1d4ed8;\n        background: rgba(37, 99, 235, 0.1);\n    }\n\n    .climate-insight-green {\n        color: #059669;\n    }\n\n    .climate-insight-green .climate-insight-pin {\n        background: #059669;\n    }\n\n    .climate-insight-green .climate-insight-value {\n        color: #047857;\n        background: rgba(5, 150, 105, 0.1);\n    }\n\n    .climate-insight-orange {\n        color: #ea580c;\n    }\n\n    .climate-insight-orange .climate-insight-pin {\n        background: #ea580c;\n    }\n\n    .climate-insight-orange .climate-insight-value {\n        color: #c2410c;\n        background: rgba(234, 88, 12, 0.1);\n    }\n\n    @media only screen and (max-width: 640px) {\n        .climate-chart-container {\n            padding: 12px 8px 6px;\n            border-radius: 12px;\n        }\n\n        .climate-insight-pill {\n            min-height: 26px;\n            gap: 5px;\n            padding: 4px 8px 4px 6px;\n            font-size: 10px;\n            line-height: 12px;\n        }\n\n        .climate-insight-marker {\n            top: -6px;\n            left: -6px;\n            width: 12px;\n            height: 12px;\n        }\n\n        .climate-insight-pin {\n            width: 7px;\n            height: 7px;\n            flex: 0 0 7px;\n        }\n\n        .climate-insight-anchor-down .climate-insight-pill {\n            top: 30px;\n        }\n\n        .climate-insight-anchor-down .climate-insight-leader {\n            top: 8px;\n            height: 20px;\n        }\n\n        .climate-insight-anchor-up .climate-insight-pill {\n            top: -30px;\n        }\n\n        .climate-insight-anchor-up .climate-insight-leader {\n            top: -28px;\n            height: 20px;\n        }\n\n        .climate-insight-anchor-right .climate-insight-pill {\n            left: 30px;\n        }\n\n        .climate-insight-anchor-right .climate-insight-leader {\n            left: 8px;\n            width: 20px;\n        }\n        .climate-chart-rtl .climate-insight-anchor-right .climate-insight-pill {\n            right: 30px;\n            left: auto;\n        }\n\n        .climate-chart-rtl .climate-insight-anchor-right .climate-insight-leader {\n            right: 8px;\n            left: auto;\n            width: 20px;\n        }\n\n        .climate-insight-value {\n            display: none;\n        }\n    }\n";
var co2AnnotationTemplate = function () { return (React.createElement("div", { className: "climate-insight climate-insight-blue climate-insight-anchor-down" },
    React.createElement("div", { className: "climate-insight-marker climate-insight-marker-diamond" }),
    React.createElement("div", { className: "climate-insight-leader" }),
    React.createElement("div", { className: "climate-insight-pill" },
        React.createElement("span", { className: "climate-insight-pin climate-insight-pin-diamond" }),
        React.createElement("span", { className: "climate-insight-label" }, "CO\u2082 seasonal peak"),
        React.createElement("span", { className: "climate-insight-value" }, "430.5 ppm")))); };
var seaIceAnnotationTemplate = function () { return (React.createElement("div", { className: "climate-insight climate-insight-green climate-insight-anchor-up" },
    React.createElement("div", { className: "climate-insight-marker climate-insight-marker-rectangle" }),
    React.createElement("div", { className: "climate-insight-leader" }),
    React.createElement("div", { className: "climate-insight-pill" },
        React.createElement("span", { className: "climate-insight-pin climate-insight-pin-rectangle" }),
        React.createElement("span", { className: "climate-insight-label" }, "Sea ice annual low"),
        React.createElement("span", { className: "climate-insight-value" }, "4.68 M km\u00B2")))); };
var temperatureAnnotationTemplate = function () { return (React.createElement("div", { className: "climate-insight climate-insight-orange climate-insight-anchor-right" },
    React.createElement("div", { className: "climate-insight-marker climate-insight-marker-circle" }),
    React.createElement("div", { className: "climate-insight-leader" }),
    React.createElement("div", { className: "climate-insight-pill" },
        React.createElement("span", { className: "climate-insight-pin climate-insight-pin-circle" }),
        React.createElement("span", { className: "climate-insight-label" }, "Hottest anomaly"),
        React.createElement("span", { className: "climate-insight-value" }, "+1.75\u00B0C")))); };
/**
 * Multi-axis combination chart sample.
 */
var MultiAxisCombination = /** @class */ (function (_super) {
    __extends(MultiAxisCombination, _super);
    function MultiAxisCombination() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    MultiAxisCombination.prototype.load = function (args) {
        (0, theme_color_1.loadChartTheme)(args);
        var chartElement = args.chart.element;
        if (args.chart.enableRtl) {
            chartElement.classList.add('climate-chart-rtl');
        }
        else {
            chartElement.classList.remove('climate-chart-rtl');
        }
    };
    MultiAxisCombination.prototype.onChartLoad = function (args) {
        var chart = document.getElementById('charts');
        if (chart) {
            chart.setAttribute('title', '');
        }
    };
    MultiAxisCombination.prototype.legendRender = function (args) {
        if (args.text === 'Temperature Anomaly (°C)') {
            args.shape = 'Circle';
            args.fill = '#F97316';
        }
        else if (args.text === 'Atmospheric CO₂ (ppm)') {
            args.shape = 'Diamond';
            args.fill = '#2563EB';
        }
        else if (args.text === 'Arctic Sea Ice (million km²)') {
            args.shape = 'Rectangle';
            args.fill = '#10B981';
        }
    };
    MultiAxisCombination.prototype.render = function () {
        return (React.createElement("div", { className: "control-pane" },
            React.createElement("style", null, SAMPLE_CSS),
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { className: "climate-chart-container" },
                    React.createElement(ej2_react_charts_1.ChartComponent, { id: "charts", style: {
                            display: 'block',
                            textAlign: 'center'
                        }, title: "Global Climate Pulse", subTitle: 'Monthly global climate signals during 2025 • ' +
                            'Copernicus C3S • NOAA GML • NSIDC', titleStyle: {
                            textAlignment: 'Near',
                            fontFamily: 'Segoe UI',
                            fontWeight: '700',
                            size: '24px',
                            textOverflow: 'Wrap'
                        }, subTitleStyle: {
                            textAlignment: 'Near',
                            fontFamily: 'Segoe UI',
                            fontWeight: '500',
                            size: '13px',
                            textOverflow: 'Wrap'
                        }, primaryXAxis: exports.primaryXAxis, primaryYAxis: exports.primaryYAxis, axes: exports.additionalAxes, tooltip: {
                            enable: true,
                            shared: true,
                            enableMarker: true,
                            opacity: 0.97,
                            header: '<b>${point.x}</b>',
                            format: '${series.name} : <b>${point.y}</b>'
                        }, crosshair: {
                            enable: true,
                            lineType: 'Vertical',
                            dashArray: '4,4',
                            line: {
                                width: 1
                            }
                        }, legendSettings: {
                            visible: true,
                            position: 'Bottom',
                            alignment: 'Center',
                            shapeWidth: 10,
                            shapeHeight: 10,
                            shapePadding: 8,
                            padding: 24,
                            enableHighlight: true,
                            toggleVisibility: false,
                            textStyle: {
                                fontFamily: 'Segoe UI',
                                fontWeight: '600',
                                size: '12px'
                            }
                        }, chartArea: {
                            border: {
                                width: 0
                            }
                        }, width: ej2_base_1.Browser.isDevice ? '100%' : '90%', load: this.load.bind(this), loaded: this.onChartLoad.bind(this), legendRender: this.legendRender.bind(this) },
                        React.createElement(ej2_react_charts_1.Inject, { services: [
                                ej2_react_charts_1.LineSeries,
                                ej2_react_charts_1.SplineSeries,
                                ej2_react_charts_1.AreaSeries,
                                ej2_react_charts_1.DateTimeCategory,
                                ej2_react_charts_1.Legend,
                                ej2_react_charts_1.Tooltip,
                                ej2_react_charts_1.Crosshair,
                                ej2_react_charts_1.ChartAnnotation,
                                ej2_react_charts_1.Highlight
                            ] }),
                        React.createElement(ej2_react_charts_1.AnnotationsDirective, null,
                            React.createElement(ej2_react_charts_1.AnnotationDirective, { content: co2AnnotationTemplate, x: new Date(2025, 4, 1), y: 430.51, coordinateUnits: "Point", region: "Chart", yAxisName: "CO2Axis" }),
                            React.createElement(ej2_react_charts_1.AnnotationDirective, { content: seaIceAnnotationTemplate, x: new Date(2025, 8, 1), y: 4.68, coordinateUnits: "Point", region: "Chart", yAxisName: "SeaIceAxis" }),
                            React.createElement(ej2_react_charts_1.AnnotationDirective, { content: temperatureAnnotationTemplate, x: new Date(2025, 0, 1), y: 1.75, coordinateUnits: "Point", region: "Chart" })),
                        React.createElement(ej2_react_charts_1.SeriesCollectionDirective, null,
                            React.createElement(ej2_react_charts_1.SeriesDirective, { dataSource: exports.climateData, type: "Area", name: "Arctic Sea Ice (million km\u00B2)", xName: "Month", yName: "SeaIceExtent", yAxisName: "SeaIceAxis", fill: "#10B981", opacity: 1, width: 2.5, border: {
                                    width: 2.5,
                                    color: '#059669'
                                }, linearGradient: {
                                    x1: 0,
                                    y1: 0,
                                    x2: 0,
                                    y2: 1,
                                    gradientColorStop: [
                                        {
                                            offset: 0,
                                            color: '#10B981',
                                            opacity: 0.30
                                        },
                                        {
                                            offset: 45,
                                            color: '#34D399',
                                            opacity: 0.15
                                        },
                                        {
                                            offset: 100,
                                            color: '#ECFDF5',
                                            opacity: 0.02
                                        }
                                    ]
                                }, marker: {
                                    visible: true,
                                    shape: 'Rectangle',
                                    width: 8,
                                    height: 8,
                                    isFilled: true,
                                    fill: '#10B981'
                                }, animation: {
                                    enable: true,
                                    duration: 1200,
                                    delay: 0
                                } }),
                            React.createElement(ej2_react_charts_1.SeriesDirective, { dataSource: exports.climateData, type: "Line", name: "Temperature Anomaly (\u00B0C)", xName: "Month", yName: "TemperatureAnomaly", fill: "#F97316", width: 4, linearGradient: {
                                    x1: 0,
                                    y1: 0,
                                    x2: 1,
                                    y2: 0,
                                    gradientColorStop: [
                                        {
                                            offset: 0,
                                            color: '#FB923C',
                                            opacity: 1
                                        },
                                        {
                                            offset: 55,
                                            color: '#F97316',
                                            opacity: 1
                                        },
                                        {
                                            offset: 100,
                                            color: '#C2410C',
                                            opacity: 1
                                        }
                                    ]
                                }, marker: {
                                    visible: true,
                                    shape: 'Circle',
                                    width: 8,
                                    height: 8,
                                    isFilled: true,
                                    fill: '#F97316'
                                }, animation: {
                                    enable: true,
                                    duration: 1400,
                                    delay: 450
                                } }),
                            React.createElement(ej2_react_charts_1.SeriesDirective, { dataSource: exports.climateData, type: "Spline", splineType: "Natural", name: "Atmospheric CO\u2082 (ppm)", xName: "Month", yName: "AtmosphericCO2", yAxisName: "CO2Axis", fill: "#2563EB", width: 3.5, linearGradient: {
                                    x1: 0,
                                    y1: 0,
                                    x2: 1,
                                    y2: 0,
                                    gradientColorStop: [
                                        {
                                            offset: 0,
                                            color: '#60A5FA',
                                            opacity: 1
                                        },
                                        {
                                            offset: 50,
                                            color: '#2563EB',
                                            opacity: 1
                                        },
                                        {
                                            offset: 100,
                                            color: '#1E40AF',
                                            opacity: 1
                                        }
                                    ]
                                }, marker: {
                                    visible: true,
                                    shape: 'Diamond',
                                    width: 8,
                                    height: 8,
                                    isFilled: true,
                                    fill: '#2563EB'
                                }, animation: {
                                    enable: true,
                                    duration: 1400,
                                    delay: 950
                                } }))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This example visualizes monthly global climate signals during 2025 using temperature anomaly, atmospheric CO\u2082, and Arctic sea ice extent data. Multiple axes are used to compare measurements with different units and value ranges in a single chart.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "The chart demonstrates how unrelated datasets with very different value ranges can be plotted together for a unified view of climate signals."),
                React.createElement("p", null, "In this example, you can see how to render and configure multiple axes in a single chart. The combination chart includes the following features:"),
                React.createElement("ul", { className: "climate-feature-list" },
                    React.createElement("li", null, "An area series for Arctic sea ice extent on the outer-right Y axis."),
                    React.createElement("li", null, "A line series for temperature anomalies on the primary Y axis."),
                    React.createElement("li", null, "A spline series for atmospheric CO\u2082 on the inner-right Y axis."),
                    React.createElement("li", null, "Distinct color-coded axes, labels, and legends for each measurement."),
                    React.createElement("li", null, "Annotations that highlight the temperature anomaly peak, seasonal CO\u2082 peak, and annual sea ice minimum.")),
                React.createElement("p", null,
                    React.createElement("code", null, "Tooltip"),
                    " and ",
                    React.createElement("code", null, "Crosshair"),
                    " are enabled in this example. Hover over a point or tap on one on touch-enabled devices to see the shared tooltip, and move the cursor along the chart to track values across the three axes."),
                React.createElement("p", null,
                    React.createElement("b", null, "Injecting Module")),
                React.createElement("p", null,
                    "Chart component features are segregated into individual feature-wise modules. To use line, spline, area, annotation, tooltip, legend, crosshair, highlight, and date-time category axis features, inject the required modules into",
                    React.createElement("code", null, "services"),
                    "."),
                React.createElement("p", null,
                    "More information on multiple axes can be found in this",
                    React.createElement("a", { target: "_blank", rel: "noopener noreferrer", href: "https://ej2.syncfusion.com/react/documentation/chart/axis-customization#multiple-axis", "aria-label": "Navigate to the documentation for multiple axes in React Chart component" }, "documentation section"),
                    "."))));
    };
    return MultiAxisCombination;
}(sample_base_1.SampleBase));
exports.MultiAxisCombination = MultiAxisCombination;
exports.default = MultiAxisCombination;
