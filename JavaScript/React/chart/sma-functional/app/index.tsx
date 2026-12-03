import { createRoot } from 'react-dom/client';
/**
 * Sample for SMA indicator
 */
import * as React from "react";
import { useEffect } from 'react';
import * as ReactDOM from "react-dom";
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, Legend, DateTime, Logarithmic, Tooltip, CandleSeries, DataLabel, Crosshair, Zoom, ILoadedEventArgs, LineSeries, SmaIndicator, IndicatorsDirective, IndicatorDirective, ChartTheme } from '@syncfusion/ej2-react-charts';
import { chartValues } from '../financial-data';
import { Browser, EmitType } from '@syncfusion/ej2-base';
import { updateSampleSection } from './sample-base';
import { loadChartTheme } from '../theme-color';
const SAMPLE_CSS = `
    .control-fluid {
        padding: 0px !important;
    }`;
const SMA = () => {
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
            <style>{SAMPLE_CSS}</style>
            <div className='control-section'>
                <ChartComponent id='charts' load={load.bind(this)} style={{ textAlign: "center" }} primaryXAxis={{ valueType: 'DateTime', majorGridLines: { width: 0 }, zoomFactor: 0.2, zoomPosition: 0.6, crosshairTooltip: { enable: true } }} primaryYAxis={{ title: 'Price (in Million)', labelFormat: '${value}M', minimum: 50, maximum: 170, interval: 30, majorGridLines: { width: 1 }, lineStyle: { width: 0 }, majorTickLines: { width: 0 } }} width={Browser.isDevice ? '100%' : '75%'} tooltip={{ enable: true, shared: true }} chartArea={{ border: { width: 0 } }} crosshair={{ enable: true, lineType: 'Vertical' }} zoomSettings={{ enableSelectionZooming: true, mode: 'X', enablePan: true }} title='AAPL Stock Price 2012-2017' legendSettings={{ visible:false }} loaded={onChartLoad.bind(this)}>
                    <Inject services={[CandleSeries, SmaIndicator, Tooltip, DateTime,Legend, Logarithmic, DataLabel, Crosshair, Zoom, LineSeries]} />
                    <SeriesCollectionDirective>
                        <SeriesDirective dataSource={chartValues} xName='period' yName='silver' name='Apple Inc' low='low' open='open' close='close' high='high' volume='volume' type='Candle' bearFillColor= '#2ecd71' bullFillColor= '#e74c3d' animation={{ enable: false }} />
                    </SeriesCollectionDirective>
                    <IndicatorsDirective>
                        <IndicatorDirective type='Sma' fill='#6063ff' seriesName='Apple Inc' period={14} />
                    </IndicatorsDirective>
                </ChartComponent>
            </div>
        </div >
    )
}
export default SMA;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<SMA />);