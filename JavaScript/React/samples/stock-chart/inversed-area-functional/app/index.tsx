import { createRoot } from 'react-dom/client';
/**
 * Sample for Stock Chart Default
 */
import * as React from "react";
import { useEffect } from "react";
import * as ReactDOM from "react-dom";
import { StockChartComponent, StockChartSeriesCollectionDirective, StockChartSeriesDirective, Inject, Crosshair, DateTime, AreaSeries, LineSeries, SplineSeries, CandleSeries, HiloOpenCloseSeries, HiloSeries, RangeAreaSeries, Trendlines, ChartTheme, IStockChartEventArgs } from '@syncfusion/ej2-react-charts';
import { EmaIndicator, RsiIndicator, BollingerBands, TmaIndicator, MomentumIndicator, SmaIndicator, AtrIndicator, AccumulationDistributionIndicator, MacdIndicator, StochasticIndicator, Export } from '@syncfusion/ej2-react-charts';
import { aapl } from '../stock-data';
import { updateSampleSection } from './sample-base';
import { loadStockChartTheme } from '../theme-color';
const InversedArea = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])

    const load = (args: IStockChartEventArgs): void => {
        loadStockChartTheme(args);
    };

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <StockChartComponent id='stockchartinversed' primaryXAxis={{ valueType: 'DateTime', isInversed: true, majorGridLines: { width: 0 }, crosshairTooltip: { enable: true } }} primaryYAxis={{ isInversed: true, lineStyle: { color: 'transparent' }, majorTickLines: { color: 'transparent', height: 0 }, crosshairTooltip: { enable: true } }} load={load.bind(this)} seriesType={[]} indicatorType={[]} chartArea={{ border: { width: 0 } }} crosshair={{ enable: true, lineType: 'Both' }} title='AAPL Stock Price'>
                    <Inject services={[DateTime, Crosshair, AreaSeries, LineSeries, SplineSeries, CandleSeries, HiloOpenCloseSeries, HiloSeries, RangeAreaSeries, Trendlines, EmaIndicator, RsiIndicator, BollingerBands, TmaIndicator, MomentumIndicator, SmaIndicator, AtrIndicator, Export, AccumulationDistributionIndicator, MacdIndicator, StochasticIndicator]} />
                    <StockChartSeriesCollectionDirective>
                        <StockChartSeriesDirective dataSource={aapl} xName='x' yName='high' type='Area' opacity={0.5} />
                    </StockChartSeriesCollectionDirective>
                </StockChartComponent>
            </div>
        </div>
    )
}
export default InversedArea;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<InversedArea />);