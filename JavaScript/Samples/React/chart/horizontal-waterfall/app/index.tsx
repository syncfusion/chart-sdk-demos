import { createRoot } from 'react-dom/client';
import * as React from "react";
import {
    ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject,
    Legend, DateTime, Logarithmic, Tooltip, WaterfallSeries, DataLabel, Category, Crosshair, Zoom, ILoadedEventArgs, ITextRenderEventArgs,
    IAxisLabelRenderEventArgs, ChartTheme, ILegendRenderEventArgs
} from '@syncfusion/ej2-react-charts';
import { SampleBase } from './sample-base';
import { Browser } from '@syncfusion/ej2-base';
import { IPointRenderEventArgs, ITooltipRenderEventArgs } from '@syncfusion/ej2-charts';

export let data: object[] = [
    { x: 'JAN', y: 55 },
    { x: 'MAR', y: 42 },
    { x: 'JUNE', y: -12 },
    { x: 'AUG', y: 40 },
    { x: 'OCT', y: -26 },
    { x: 'DEC', y: 45 },
    { x: '2023' }
];

const SAMPLE_CSS = `
    .control-fluid {
        padding: 0px !important;
    }
`;

export class HorizontalWaterfall extends SampleBase<{}, {}> {

    private onChartLoad = (args: ILoadedEventArgs): void => {
        let chart: Element = document.getElementById('charts');
        if (chart) {
            chart.setAttribute('title', '');
        }
    };

    private load = (args: ILoadedEventArgs): void => {
        let selectedTheme: string = location.hash.split('/')[1];
        selectedTheme = selectedTheme ? selectedTheme : 'Fluent2';
        args.chart.theme = (selectedTheme.charAt(0).toUpperCase() + selectedTheme.slice(1)).replace(/-dark/i, 'Dark').replace(/contrast/i, 'Contrast').replace(/-highContrast/i, 'HighContrast') as ChartTheme;
    };

    private legendRender = (args: ILegendRenderEventArgs): void => {
        if (args.text === 'JAN') {
            args.text = 'Increase';
        }
        else if (args.text === 'OCT') {
            args.text = 'Decrease';
            args.fill = '#e56590';
        }
        else if (args.text === '2023') {
            args.text = 'Total';
            args.fill = '#4E81BC';
        }
        else {
            args.cancel = true;
        }
    };

    render() {
        return (
            <div className='control-pane'>
                <style>{SAMPLE_CSS}</style>
                <div className='control-section'>
                    <ChartComponent
                        id='charts'
                        load={this.load}
                        style={{ textAlign: "center" }}
                        primaryXAxis={{
                            valueType: 'Category',
                            edgeLabelPlacement: 'Shift',
                            majorGridLines: { width: 1 },
                            majorTickLines: { width: 0 },
                            isInversed: true
                        }}
                        primaryYAxis={{
                            minimum: 0, maximum: 150, interval: 25,
                            labelFormat: '{value}K',
                            edgeLabelPlacement: 'Shift',
                            majorGridLines: { width: 0 },
                            majorTickLines: { width: 0 },
                            lineStyle: { width: 0 }
                        }}
                        tooltip={{
                            enable: true,
                            format: '<b>${point.x}</b> <br> Product Revenue : <b>${point.y}</b>',
                            header: " "
                        }}
                        width={Browser.isDevice ? '100%' : '75%'}
                        legendSettings={{ mode: 'Point', toggleVisibility: false }}
                        title='Revenue Variation'
                        loaded={this.onChartLoad}
                        legendRender={this.legendRender}
                        isTransposed={true}
                    >
                        <Inject services={[WaterfallSeries, Category, Tooltip, DateTime, Zoom, Logarithmic, Crosshair, Legend, DataLabel]} />
                        <SeriesCollectionDirective>
                            <SeriesDirective
                                dataSource={data}
                                border={{ color: 'black', width: 0.2 }}
                                xName='x'
                                yName='y'
                                type='Waterfall'
                                name="Increases"
                                marker={{ dataLabel: { visible: true, position: 'Middle' } }}
                                columnWidth={0.5}
                                connector={{ color: '#5F6A6A', width: 0.8, dashArray: '1,2' }}
                                cornerRadius={{ topLeft: 3, bottomLeft: 3, bottomRight: 3, topRight: 3 }}
                                negativeFillColor='#e56590'
                                sumIndexes= {[6]}
                            />
                        </SeriesCollectionDirective>
                    </ChartComponent>
                </div>
            </div>
        );
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<HorizontalWaterfall />);