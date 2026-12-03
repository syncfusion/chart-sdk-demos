import { createRoot } from 'react-dom/client';
/**
 * Sample for Stock Chart with Plot Line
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
const PlotLine = () => {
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
                <StockChartComponent id='stockchartplotline' primaryXAxis={{ valueType: 'DateTime', majorGridLines: { color: 'transparent' } }} primaryYAxis={{ stripLines: [{ start: 150, sizeType: 'Pixel', size: 1, color: 'green', dashArray: '10,5' },
            { start: 190, sizeType: 'Pixel', size: 1, color: 'red', dashArray: '10,5' }], lineStyle: { color: 'transparent' }, majorTickLines: { color: 'transparent', height: 0 } }} load={load.bind(this)} indicatorType={[]} seriesType={[]} trendlineType={['Linear', 'Exponential', 'Polynomial', 'Logarithmic', 'MovingAverage']} chartArea={{ border: { width: 0 } }} title='Plot line on Y axis'>
                    <Inject services={[DateTime, StripLine, LineSeries, SplineSeries, CandleSeries, HiloOpenCloseSeries, HiloSeries, RangeAreaSeries, Trendlines, EmaIndicator, RsiIndicator, BollingerBands, TmaIndicator, MomentumIndicator, SmaIndicator, AtrIndicator, Export, AccumulationDistributionIndicator, MacdIndicator, StochasticIndicator]} />
                    <StockChartSeriesCollectionDirective>
                        <StockChartSeriesDirective dataSource={amzn} xName='x' yName='close' type='Line' />
                    </StockChartSeriesCollectionDirective>
                </StockChartComponent>
            </div>
        </div>
    )
}
export default PlotLine;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<PlotLine />);