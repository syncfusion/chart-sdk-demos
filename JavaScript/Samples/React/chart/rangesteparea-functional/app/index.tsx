import { createRoot } from 'react-dom/client';
/**
 * Sample for Range Area Series
 */
import * as React from "react";
import { useEffect } from 'react';
import * as ReactDOM from "react-dom";
import { EmitType } from '@syncfusion/ej2-base';
import { ChartComponent, SeriesCollectionDirective, Highlight, DateTime, SeriesDirective, Inject, ILoadedEventArgs, ChartTheme, Tooltip, RangeStepAreaSeries, IPointRenderEventArgs } from '@syncfusion/ej2-react-charts';
import { updateSampleSection } from './sample-base';
import { Browser } from '@syncfusion/ej2-base';
import { chartDataValues } from '../financial-data';
import { loadChartTheme } from '../theme-color';
const SAMPLE_CSS = `
    .control-fluid {
        padding: 0px !important;
    }`;
const RangeStepArea = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])

    const onChartLoad = (args: ILoadedEventArgs): void => {
        let chart: Element = document.getElementById('charts');
        chart.setAttribute('title', '');
    };
    const load = (args: ILoadedEventArgs): void => {
        loadChartTheme(args);
        switch (args.chart.theme) {
            case 'Bootstrap5':
                {
                    args.chart.series[0].fill = '#BDD9F5';
                    args.chart.series[0].border.color = '#539DE3';
                }
                break;
            case 'Fluent':
                {
                    args.chart.series[0].fill = '#C3A6DB';
                    args.chart.series[0].border.color = '#9E71C2';
                }
                break;
        }
    };
    return (
        <div className='control-pane'>
            <style> {SAMPLE_CSS} </style>
            <div className='control-section'>
                <ChartComponent id='charts' style={{ textAlign: "center" }} load={load.bind(this)} primaryXAxis={{ valueType: 'DateTime', labelFormat: 'dd MMM', edgeLabelPlacement: (Browser.isDevice) ? 'Shift' : 'Hide', majorGridLines: { width: 0 }  }} primaryYAxis={{  labelFormat: '{value}˚C', lineStyle: { width: 0 }, minimum: -10, maximum: 25, interval: 5, majorTickLines: { width: 0 } }} chartArea={{ border: { width: 0 } }} tooltip={{ enable: true, format:'Temperature : <b>${point.low} - ${point.high}</b>', header: '<b>${point.x}</b>', shared: false, showNearestTooltip: true }} width={Browser.isDevice ? '100%' : '75%'} title='Temperature Variation by Month' loaded={onChartLoad.bind(this)}>
                    <Inject services={[RangeStepAreaSeries, DateTime, Tooltip, Highlight]} />
                    <SeriesCollectionDirective>
                        <SeriesDirective dataSource={chartDataValues} border={{ width: 2 }} xName='x' high='high' opacity={0.5} marker={{ visible: false }} low='low' animation={{ enable: true }}  type='RangeStepArea' />
                    </SeriesCollectionDirective>
                </ChartComponent>
            </div>
        </div>
    )
}
export default RangeStepArea;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<RangeStepArea />);