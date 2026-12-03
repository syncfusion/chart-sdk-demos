import { createRoot } from 'react-dom/client';
/**
 * Sample for Dynamic Stock Chart
 */
import * as React from "react";
import { useEffect } from "react";
import * as ReactDOM from "react-dom";
import { StockChartComponent, StockChartSeriesCollectionDirective, StockChartSeriesDirective, Inject, DateTime, StripLine, LineSeries, SplineSeries, CandleSeries, HiloOpenCloseSeries, HiloSeries, RangeAreaSeries, Trendlines, ChartTheme, IStockChartEventArgs } from '@syncfusion/ej2-react-charts';
import { EmaIndicator, RsiIndicator, BollingerBands, TmaIndicator, MomentumIndicator, SmaIndicator, AtrIndicator, AccumulationDistributionIndicator, MacdIndicator, StochasticIndicator, Export } from '@syncfusion/ej2-react-charts';
import { updateSampleSection } from './sample-base';
import { amzn } from '../stock-data';
import { loadStockChartTheme } from '../theme-color';
const SAMPLE_CSS = `
    .control-fluid {
        padding: 0px !important;
    }
    .charts {
        align :center
    }`;
const StripLines = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])

    const load = (args: IStockChartEventArgs): void => {
        loadStockChartTheme(args);
    };

    return (
        <div className='control-pane'>
            <style>{SAMPLE_CSS}</style>
            <div className='control-section'>
            <StockChartComponent id='stockchartstripline' primaryXAxis={{ valueType: 'DateTime', majorGridLines: { width: 0 } }} primaryYAxis={{ lineStyle: { color: 'transparent' }, majorTickLines: { color: 'transparent', height: 0 }, stripLines: [{ start: 340, end: 380, color: '#3CB371', opacity: 0.1 }] }} load={load.bind(this)} indicatorType={[]} seriesType={[]} trendlineType={['Linear', 'Exponential', 'Polynomial', 'Logarithmic', 'MovingAverage']} title={'AAPL Historical'} chartArea={{ border: { width: 0 } }}>
                    <Inject services={[DateTime, StripLine, LineSeries, SplineSeries, CandleSeries, HiloOpenCloseSeries, HiloSeries, RangeAreaSeries, Trendlines, EmaIndicator, RsiIndicator, BollingerBands, TmaIndicator, MomentumIndicator, SmaIndicator, AtrIndicator, Export, AccumulationDistributionIndicator, MacdIndicator, StochasticIndicator]} />
                    <StockChartSeriesCollectionDirective>
                        <StockChartSeriesDirective dataSource={amzn} xName='x' yName='close' type='Line' />
                    </StockChartSeriesCollectionDirective>
                </StockChartComponent>
            </div>
        </div>
    )
}
export default StripLines;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<StripLines />);