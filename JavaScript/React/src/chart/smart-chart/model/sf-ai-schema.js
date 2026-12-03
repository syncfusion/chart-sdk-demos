"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateChartSchema = void 0;
var generateChartSchema = function (componentType) { return ({
    title: 'Syncfusion Universal AI Chart Response',
    type: 'object',
    props: {
        componentType: { type: 'string', const: componentType },
        properties: {
            type: 'object',
            properties: {
                chartType: { type: 'string', enum: ['cartesian', 'circular'] },
                title: { type: 'string' },
                showLegend: { type: 'boolean', default: true },
                sideBySidePlacement: { type: 'boolean', default: false },
                xAxis: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            type: { type: 'string', enum: ['category', 'numerical', 'datetime', 'logarithmic'] },
                            title: { type: 'string' },
                            min: { type: 'number' },
                            max: { type: 'number' },
                            labelRotation: { type: 'number' }
                        },
                        required: ['type']
                    }
                },
                yAxis: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            type: { type: 'string', enum: ['double', 'datetime', 'logarithmic'] },
                            title: { type: 'string' },
                            min: { type: 'number' },
                            max: { type: 'number' },
                            labelRotation: { type: 'number' }
                        },
                        required: ['type']
                    }
                },
                series: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            type: { type: 'string', enum: ['line', 'column', 'spline', 'area', 'pie', 'doughnut'] },
                            name: { type: 'string' },
                            tooltip: { type: 'boolean', default: true },
                            dataSource: {
                                type: 'array',
                                items: {
                                    type: 'object',
                                    properties: {
                                        xvalue: { anyOf: [{ type: 'string' }, { type: 'number' }] },
                                        yvalue: { type: 'number' }
                                    },
                                    required: ['xvalue', 'yvalue']
                                },
                                minItems: 1
                            },
                            fill: { type: 'string' },
                            width: { type: 'number' },
                            marker: {
                                type: 'object',
                                properties: {
                                    visible: { type: 'boolean' },
                                    width: { type: 'number' },
                                    height: { type: 'number' }
                                }
                            }
                        },
                        required: ['type', 'name', 'dataSource']
                    },
                    minItems: 1
                }
            },
            description: 'Full chart config. Use only supported chart/series types and valid axis objects.'
        },
        required: ['componentType', 'properties']
    },
    includedProps: {
        type: 'array',
        items: { type: 'string' },
        default: ['Axes', 'Series', 'Legend', 'Tooltip', 'SideBySidePlacement', 'Title']
    },
    ignoreProps: {
        type: 'array',
        items: { type: 'string' },
        default: [
            'dataSourceBinding',
            'height', 'width', 'locale', 'enableRtl', 'cssClass',
            'theme', 'palette', 'annotations'
        ]
    },
    explanation: { type: 'string' },
    confidence: { type: 'number', minimum: 0, maximum: 1 },
    required: ['props', 'explanation', 'includedProps', 'ignoreProps', 'confidence'],
    additionalProperties: true
}); };
exports.generateChartSchema = generateChartSchema;
