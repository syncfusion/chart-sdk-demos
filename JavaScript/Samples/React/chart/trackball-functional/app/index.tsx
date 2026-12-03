import { createRoot } from 'react-dom/client';
/**
 * Sample for Trackball in chart
 */
import * as React from "react";
import { useEffect } from "react";
import * as ReactDOM from "react-dom";
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, LineSeries, DateTime, Tooltip, Crosshair, Legend, ILoadedEventArgs, ChartTheme, Highlight } from '@syncfusion/ej2-react-charts';
import { john, andrew, thomas, mark, william } from '../trackball-data';
import { updateSampleSection } from './sample-base';
import { Browser } from '@syncfusion/ej2-base';
import { loadChartTheme } from '../theme-color';
const TrackballChart = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    const onChartLoad = (args: ILoadedEventArgs): void => {
        let chart: Element = document.getElementById('charts');
        chart.setAttribute('title', '');
    };
    const load = (args: ILoadedEventArgs): void => {
        loadChartTheme(args);
    };
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <ChartComponent id='charts' style={{ textAlign: "center" }} primaryXAxis={{ minimum: new Date(2000, 1, 1), maximum: new Date(2006, 2, 11), valueType: 'DateTime', skeleton: 'y', lineStyle: { width: 0 }, majorGridLines: { width: 0 }, edgeLabelPlacement: 'Shift' }} width={Browser.isDevice ? '100%' : '75%'} chartArea={{ border: { width: 0 }, margin: { bottom: 12 } }} load={load.bind(this)} primaryYAxis={{ title: 'Revenue (in Million)', labelFormat: '{value}M', majorTickLines: { width: 0 }, minimum: 10, maximum: 80, lineStyle: { width: 0 } }} legendSettings={{ visible: true , enableHighlight: true}} title='Average Sales per Person' loaded={onChartLoad.bind(this)} tooltip={{ enable: true, shared: true }} crosshair={{ enable: true, snapToData: true, lineType: 'Vertical' }}>
                    <Inject services={[LineSeries, DateTime, Tooltip, Crosshair, Legend, Highlight]} />
                    <SeriesCollectionDirective>
                        <SeriesDirective dataSource={john} xName='x' yName='y' width={2} name='John' type='Line' marker={{ visible: true, isFilled: true, width: 7, height: 7 }} />
                        <SeriesDirective dataSource={andrew} xName='x' yName='y' width={2} name='Andrew' type='Line' marker={{ visible: true, isFilled: true, width: 7, height: 7 }} />
                        <SeriesDirective dataSource={thomas} xName='x' yName='y' width={2} name='Thomas' type='Line' marker={{ visible: true, isFilled: true, width: 7, height: 7 }} />
                    </SeriesCollectionDirective>
                </ChartComponent>
            </div>
        </div>
    )
}
export default TrackballChart;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<TrackballChart />);