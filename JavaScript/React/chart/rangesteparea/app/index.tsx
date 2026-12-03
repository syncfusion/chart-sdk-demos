import { createRoot } from 'react-dom/client';
/**
 * Sample for Range Step Area Series
 */
import * as React from "react";
import * as ReactDOM from "react-dom";
import {
    ChartComponent, SeriesCollectionDirective, Highlight, DateTime, SeriesDirective, Inject, ILoadedEventArgs, ChartTheme, Tooltip, RangeStepAreaSeries, IPointRenderEventArgs } from '@syncfusion/ej2-react-charts';
import { SampleBase } from './sample-base';
import { Browser } from '@syncfusion/ej2-base';
import { chartDataValues } from '../financial-data';

const SAMPLE_CSS = `
      .control-fluid {
          padding: 0px !important;
      }`;
export class RangeStepArea extends SampleBase<{}, {}> {
    private chartInstance: ChartComponent;

    render() {
        return (
            <div className='control-pane'>
                <style>
                    {SAMPLE_CSS}
                </style>
                <div className='control-section'>
                    <ChartComponent id='charts' ref={chart => this.chartInstance = chart} style={{ textAlign: "center" }}
                        load={this.load.bind(this)}
                        primaryXAxis={{    valueType: 'DateTime',
                        labelFormat: 'dd MMM',
                        edgeLabelPlacement: (Browser.isDevice) ? 'Shift' : 'Hide',
                        majorGridLines: { width: 0 } }}
                        primaryYAxis={{   labelFormat: '{value}˚C',
                        lineStyle: { width: 0 },
                        minimum: -10,
                        maximum: 25,
                        interval: 5,
                        majorTickLines: { width: 0 } }}
                        chartArea={{ border: { width: 0 } }}
                        tooltip={{ enable: true, format:'Temperature : <b>${point.low} - ${point.high}</b>', header: '<b>${point.x}</b>', shared: false, showNearestTooltip: true }}
                        width={Browser.isDevice ? '100%' : '75%'}
                        title='Temperature Variation by Month'
                        loaded={this.onChartLoad.bind(this)}>
                        <Inject services={[RangeStepAreaSeries, DateTime, Tooltip, Highlight]} />
                        <SeriesCollectionDirective>
                            <SeriesDirective dataSource={chartDataValues} border={{ width: 2 }} xName='x' high='high' opacity={0.5}
                                marker={{ visible: false }} low='low' animation={{ enable: true }} name='England' type='RangeStepArea'>
                            </SeriesDirective>
                        </SeriesCollectionDirective>
                    </ChartComponent>
                 </div>
             </div>
         )
     }
     public onChartLoad(args: ILoadedEventArgs): void {
         let chart: Element = document.getElementById('charts');
         chart.setAttribute('title', '');
     };
 
     public load(args: ILoadedEventArgs): void {
         let selectedTheme: string = location.hash.split('/')[1];
         selectedTheme = selectedTheme ? selectedTheme : 'Fluent2';
         args.chart.theme = (selectedTheme.charAt(0).toUpperCase() + selectedTheme.slice(1)).replace(/-dark/i, "Dark").replace(/contrast/i,'Contrast').replace(/-highContrast/i, 'HighContrast') as ChartTheme;
         switch (selectedTheme) {
            case 'bootstrap5':
                {
                    args.chart.series[0].fill = '#BDD9F5';
                    args.chart.series[0].border.color = '#539DE3';
                }
                break;
            case 'fluent':
                {
                    args.chart.series[0].fill = '#C3A6DB';
                    args.chart.series[0].border.color = '#9E71C2';
                }
                break;
        }
     };
 }
 
const root = createRoot(document.getElementById('sample') as Element);
root.render(<RangeStepArea />);