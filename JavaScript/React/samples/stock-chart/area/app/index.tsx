import { createRoot } from 'react-dom/client';
/**
 * Sample for Stock Chart with Area Series
 */
import * as React from "react";
import * as ReactDOM from "react-dom";
import {
    StockChartComponent, StockChartSeriesCollectionDirective, StockChartSeriesDirective, Inject, Crosshair,
    DateTime, LineSeries, SplineSeries, CandleSeries, HiloOpenCloseSeries, HiloSeries, RangeAreaSeries, Trendlines, AreaSeries
} from '@syncfusion/ej2-react-charts';
import {
    EmaIndicator, RsiIndicator, BollingerBands, TmaIndicator, MomentumIndicator, SmaIndicator, AtrIndicator,
    AccumulationDistributionIndicator, MacdIndicator, StochasticIndicator,ChartTheme,IStockChartEventArgs, Export
} from '@syncfusion/ej2-react-charts';
import { aapl } from '../stock-data';
import { SampleBase } from './sample-base';

export class Area extends SampleBase<{}, {}> {

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <StockChartComponent id='stockchartarea' 
                        primaryXAxis={{
                            valueType: 'DateTime',
                            majorGridLines: { color: 'transparent' },
                            crosshairTooltip: { enable: true },
                        }}
                        primaryYAxis={{
                            lineStyle: { color: 'transparent' },
                            majorTickLines: { color: 'transparent' },
                            crosshairTooltip: { enable: true }
                        }}
                        load={this.load.bind(this)}
                        seriesType={[]}
                        indicatorType={[]}
                        chartArea={{ border: { width: 0 } }}
                        crosshair={{ enable: true, lineType: 'Both' }}
                        title='AAPL Stock Price'
                    >
                        <Inject services={[DateTime, Crosshair, AreaSeries, LineSeries, SplineSeries, CandleSeries, HiloOpenCloseSeries, HiloSeries, RangeAreaSeries, Trendlines , Export,
                        EmaIndicator, RsiIndicator, BollingerBands, TmaIndicator, MomentumIndicator, SmaIndicator, AtrIndicator,
                        AccumulationDistributionIndicator, MacdIndicator, StochasticIndicator]} />
                        <StockChartSeriesCollectionDirective>
                            <StockChartSeriesDirective dataSource={aapl} xName='x' yName='high' type='Area' opacity={0.5}>
                            </StockChartSeriesDirective>
                        </StockChartSeriesCollectionDirective>
                    </StockChartComponent>
                </div>
            </div>
        )
    }
        
    public load(args: IStockChartEventArgs): void {
        let selectedTheme: string = location.hash.split('/')[1];
        selectedTheme = selectedTheme ? selectedTheme : 'Fluent2';
        args.stockChart.theme = (selectedTheme.charAt(0).toUpperCase() + selectedTheme.slice(1)).
         replace(/-dark/i, "Dark").replace(/contrast/i,  'Contrast') as  ChartTheme;
    };
        
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Area />);