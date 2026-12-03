import { createRoot } from 'react-dom/client';
/**
 * Sample for Range Area Series
 */
import * as React from 'react';
import { useEffect } from 'react';
import { ChartComponent, SeriesCollectionDirective, Highlight, LineSeries, ILoadedEventArgs, ISeriesRenderEventArgs, ChartTheme, Tooltip, DateTime, Crosshair, SeriesDirective, Inject, Category, RangeAreaSeries } from '@syncfusion/ej2-react-charts';
import { updateSampleSection } from './sample-base';
import { Browser } from '@syncfusion/ej2-base';
import { chartDataValues } from '../financial-data';
import { loadChartTheme } from '../theme-color';
const SAMPLE_CSS = `
    .control-fluid {
        padding: 0px !important;
    }`;
const RangeArea = () => {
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
        <div className="control-pane">
            <style>{SAMPLE_CSS}</style>
            <div className="control-section">
                <ChartComponent id="charts" style={{ textAlign: 'center' }} load={load.bind(this)} primaryXAxis={{ valueType: 'DateTime', labelFormat: 'dd MMM', majorGridLines: { width: 0 },   edgeLabelPlacement: (Browser.isDevice) ? 'Shift' : 'Hide' }} legendSettings={{ visible: false }} primaryYAxis={{ labelFormat: '{value}˚C',minimum: -10,maximum: 25,interval: 5,lineStyle: { width: 0 }, majorTickLines: { width: 0 } }} chartArea={{ border: { width: 0 } }} width={Browser.isDevice ? '100%' : '75%'} title="Temperature Variation by Month" loaded={onChartLoad.bind(this)} tooltip={{ enable: true, shared: false, format: 'Temperature : <b>${point.low} - ${point.high}</b>', header: '<b>${point.x}</b>', showNearestTooltip: true }}>
                    <Inject services={[RangeAreaSeries, LineSeries, Category, DateTime,Tooltip]} />
                    <SeriesCollectionDirective>
                        <SeriesDirective dataSource={chartDataValues} enableTooltip={true}  border={{width: 2}} xName="x" high="high" opacity={0.4} marker={{ visible: false, height: 7, width: 7, opacity: 1, dataLabel: { visible: false, position: 'Outer' } }} low="low" animation={{ enable: true }} type="RangeArea"></SeriesDirective>
                    </SeriesCollectionDirective>
                </ChartComponent>
            </div>
        </div>
    )   
}
export default RangeArea;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<RangeArea />);