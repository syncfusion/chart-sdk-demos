import { createRoot } from 'react-dom/client';
/**
 * Sample for Stacked Column with Smart Labels
 */
import * as React from 'react';
import {
    ChartComponent,
    SeriesCollectionDirective,
    SeriesDirective,
    Inject,
    Legend,
    Category,
    StackingColumnSeries,
    Tooltip,
    Highlight,
    DataLabel,
    ILoadedEventArgs,
    ITextRenderEventArgs
} from '@syncfusion/ej2-react-charts';
import { loadChartTheme } from '../theme-color';
import { Browser } from '@syncfusion/ej2-base';
import { SampleBase } from './sample-base';

export let data1: Object[] = [
    { x: 'Q1 2025', samsung: 72.3, apple: 56.2, xiaomi: 42.7, oppo: 7.4, vivo: 5.2, others: 70.7 },
    { x: 'Q2 2025', samsung: 75.9, apple: 57.1, xiaomi: 43.9, oppo: 6.2, vivo: 3.9, others: 4.9 },
    { x: 'Q3 2025', samsung: 80.1, apple: 60.3, xiaomi: 46.0, oppo: 4.8, vivo: 3.9, others: 78.9 },
    { x: 'Q4 2025', samsung: 85.5, apple: 62.7, xiaomi: 48.9, oppo: 6.4, vivo: 5.8, others: 81.5 }
];

const SERIES_COLORS: string[] = ['#6355C7', '#00AEE0', '#FFB400', '#4CAF50', '#E56590', '#9B59B6'];
const SMALL_VALUE_THRESHOLD: number = 3;

const SAMPLE_CSS = `
    .control-fluid {
        padding: 0px !important;
    }`;

export class StackedSmartLabels extends SampleBase<{}, {}> {

    public onChartLoad(args: ILoadedEventArgs): void {
        const chart = document.getElementById('charts');
        if (chart) {
            chart.setAttribute('title', '');
        }
    }

    public load(args: ILoadedEventArgs): void {
        loadChartTheme(args);
    }

    private createSmartLabelSettings(seriesColor: string): any {
        return {
            visible: true,
            position: 'Top',
            format: '{value}M',
            labelIntersectAction: 'RelocateHorizontally',
            font: {
                color: '#FFFFFF',
                fontWeight: '700',
                size: Browser.isDevice ? '10px' : '12px',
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
    }

    private hideTinyLabels(args: ITextRenderEventArgs): void {
        if (!args.point || typeof args.point.y !== 'number') {
            return;
        }
        if (args.point.y < SMALL_VALUE_THRESHOLD) {
            args.cancel = true;
        }
    }

    render() {
        return (
            <div className='control-pane'>
                <style>{SAMPLE_CSS}</style>
                <div className='control-section'>
                    <ChartComponent
                        id='charts'
                        style={{ textAlign: 'center' }}
                        primaryXAxis={{
                            valueType: 'Category',
                            visible: true,
                            majorGridLines: { width: 0 },
                            majorTickLines: { width: 0 }
                        }}
                        primaryYAxis={{
                            visible: true,
                            title: 'Shipments (Millions of Units)',
                            labelFormat: '{value}M',
                            minimum: 0,
                            maximum: 400,
                            interval: 50,
                            majorGridLines: { color: '#E2E8F0', width: 1 },
                            majorTickLines: { width: 0 },
                            lineStyle: { width: 0 }
                        }}
                        chartArea={{ background: 'transparent', border: { width: 0 } }}
                        width='100%'
                        title='Global Smartphone Shipments by Vendor (2025)'
                        subTitle='Smart labels automatically reposition small stacked-segment labels to avoid overlap.'
                        legendSettings={{ visible: true, position: 'Bottom', enableHighlight: true }}
                        tooltip={{
                            enable: true,
                            shared: true,
                            format: '${series.name}: <b>${point.y}</b>',
                            header: '${point.x}'
                        }}
                        load={this.load.bind(this)}
                        loaded={this.onChartLoad.bind(this)}
                        textRender={this.hideTinyLabels.bind(this)}
                    >
                        <Inject services={[StackingColumnSeries, Category, DataLabel, Tooltip, Legend, Highlight]} />
                        <SeriesCollectionDirective>
                            <SeriesDirective dataSource={data1} xName='x' yName='samsung' type='StackingColumn' name='Samsung' fill={SERIES_COLORS[0]} columnWidth={0.5} marker={{ dataLabel: this.createSmartLabelSettings(SERIES_COLORS[0]) }} />
                            <SeriesDirective dataSource={data1} xName='x' yName='apple' type='StackingColumn' name='Apple' fill={SERIES_COLORS[1]} columnWidth={0.5} marker={{ dataLabel: this.createSmartLabelSettings(SERIES_COLORS[1]) }} />
                            <SeriesDirective dataSource={data1} xName='x' yName='xiaomi' type='StackingColumn' name='Xiaomi' fill={SERIES_COLORS[2]} columnWidth={0.5} marker={{ dataLabel: this.createSmartLabelSettings(SERIES_COLORS[2]) }} />
                            <SeriesDirective dataSource={data1} xName='x' yName='oppo' type='StackingColumn' name='OPPO' fill={SERIES_COLORS[3]} columnWidth={0.5} marker={{ dataLabel: this.createSmartLabelSettings(SERIES_COLORS[3]) }} />
                            <SeriesDirective dataSource={data1} xName='x' yName='vivo' type='StackingColumn' name='vivo' fill={SERIES_COLORS[4]} columnWidth={0.5} marker={{ dataLabel: this.createSmartLabelSettings(SERIES_COLORS[4]) }} />
                            <SeriesDirective dataSource={data1} xName='x' yName='others' type='StackingColumn' name='Others' fill={SERIES_COLORS[5]} columnWidth={0.5} marker={{ dataLabel: this.createSmartLabelSettings(SERIES_COLORS[5]) }} />
                        </SeriesCollectionDirective>
                    </ChartComponent>
                </div>
            </div>
        )
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<StackedSmartLabels />);