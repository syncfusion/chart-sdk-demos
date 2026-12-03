import { createRoot } from 'react-dom/client';
/**
 * Sample for Stock Chart with Area Series
 */
import * as React from "react";
import { useEffect } from "react";
import * as ReactDOM from "react-dom";
import { StockChartComponent, StockChartSeriesCollectionDirective, StockChartSeriesDirective, Inject, Crosshair, DateTime, LineSeries, SplineSeries, CandleSeries, HiloOpenCloseSeries, HiloSeries, RangeAreaSeries, Trendlines, AreaSeries } from '@syncfusion/ej2-react-charts';
import { EmaIndicator, RsiIndicator, BollingerBands, TmaIndicator, MomentumIndicator, SmaIndicator, AtrIndicator, AccumulationDistributionIndicator, MacdIndicator, StochasticIndicator, ChartTheme, IStockChartEventArgs, Export } from '@syncfusion/ej2-react-charts';
import { aapl } from '../stock-data';
import { updateSampleSection } from './sample-base';
import { loadStockChartTheme } from '../theme-color';
const Area = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])

    const load = (args: IStockChartEventArgs): void => {
        loadStockChartTheme(args);
    };

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <StockChartComponent id='stockchartarea' primaryXAxis={{ valueType: 'DateTime', majorGridLines: { color: 'transparent' }, crosshairTooltip: { enable: true } }} primaryYAxis={{ lineStyle: { color: 'transparent' }, majorTickLines: { color: 'transparent', height: 0 }, crosshairTooltip: { enable: true } }} load={load.bind(this)} seriesType={[]} indicatorType={[]} chartArea={{ border: { width: 0 } }} crosshair={{ enable: true, lineType: 'Both' }} title='AAPL Stock Price'>
                    <Inject services={[DateTime, Crosshair, AreaSeries, LineSeries, SplineSeries, CandleSeries, HiloOpenCloseSeries, HiloSeries, RangeAreaSeries, Trendlines, Export, EmaIndicator, RsiIndicator, BollingerBands, TmaIndicator, MomentumIndicator, SmaIndicator, AtrIndicator, AccumulationDistributionIndicator, MacdIndicator, StochasticIndicator]} />
                    <StockChartSeriesCollectionDirective>
                        <StockChartSeriesDirective dataSource={aapl} xName='x' yName='high' type='Area' opacity={0.5} />
                    </StockChartSeriesCollectionDirective>
                </StockChartComponent>
            </div>
        </div>
    )
}
export default Area;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Area />);