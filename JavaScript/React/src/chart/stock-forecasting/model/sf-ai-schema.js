"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateChartSchema = void 0;
// src/app/models/sf-ai-schema.ts
var generateChartSchema = function (componentType) {
    if (componentType === void 0) { componentType = 'Chart'; }
    return ({
        title: 'Syncfusion Universal AI Response (Chart)',
        type: 'object',
        props: {
            componentType: { type: 'string', const: componentType },
            properties: { type: 'object', properties: {} },
        },
        includedProps: {
            type: 'array',
            items: { type: 'string' },
            default: ['DataSource'],
        },
        ignoreProps: {
            type: 'array',
            items: { type: 'string' },
            default: [
                'primaryXAxis',
                'primaryYAxis',
                'legendSettings',
                'chartArea',
                'series.type',
                'theme',
                'palettes',
                'tooltip',
                'locale',
                'enableRtl',
                'cssClass',
                'created',
                'destroyed',
                'height',
                'width',
            ],
        },
        explanation: { type: 'string' },
        confidence: { type: 'number', minimum: 0, maximum: 1 },
        required: ['props', 'explanation', 'includedProps', 'ignoreProps', 'confidence'],
        additionalProperties: true
    });
};
exports.generateChartSchema = generateChartSchema;
