import { createRoot } from 'react-dom/client';
/**
 * Sample for Stock Chart without Peroid Selector
 */
import * as React from "react";
import * as ReactDOM from "react-dom";
import {
    StockChartComponent, StockChartSeriesCollectionDirective, StockChartSeriesDirective, Inject, Crosshair,
    DateTime, AreaSeries, LineSeries, SplineSeries, CandleSeries, HiloOpenCloseSeries, HiloSeries,
     RangeAreaSeries, Trendlines, IStockChartEventArgs,ChartTheme
} from '@syncfusion/ej2-react-charts';
import {
    EmaIndicator, RsiIndicator, BollingerBands, TmaIndicator, MomentumIndicator, SmaIndicator, AtrIndicator,
    AccumulationDistributionIndicator, MacdIndicator, StochasticIndicator ,Export, RangeTooltip
} from '@syncfusion/ej2-react-charts';
import { aapl } from '../stock-data';
import { SampleBase } from './sample-base';

const SAMPLE_CSS = `
#gradient-chart stop {
    stop-color: #BDEDE9;
}
#gradient-chart stop[offset="0"] {
    stop-opacity: 1;
}
#gradient-chart stop[offset="1"] {
    stop-opacity: 0.4;
}
#tailwind-dark-gradient-chart stop {
    stop-color: #8B5CF6;
}

#tailwind3-dark-gradient-chart stop {
    stop-color: #8029F1;
}
#tailwind-gradient-chart stop {
    stop-color: #5A61F6;
}

#tailwind3-gradient-chart stop {
    stop-color: #2F4074;
}
#fluent-gradient-chart stop {
    stop-color: #614570;
}
#fluent-dark-gradient-chart stop {
    stop-color: #8AB113;
}
#material3-gradient-chart stop {
    stop-color: #6355C7;
}
#material3-dark-gradient-chart stop {
    stop-color: #4EAAFF;
}
#control-container {
    padding: 0px !important;
}`;
export class PeriodSelector extends SampleBase<{}, {}> {

    render() {
        return (
            <div className='control-pane'>
                <style>
                    {SAMPLE_CSS}
                </style>
                <div className='control-section'>
                    <StockChartComponent id='stockchartperiod' 
                        primaryYAxis={{
                            lineStyle: { color: 'transparent' },
                            majorTickLines: { color: 'transparent', width: 0 }                            
                        }}
                        primaryXAxis={{ majorGridLines: { color: 'transparent' },crosshairTooltip: { enable: true } }}
                        load={this.load.bind(this)}
                        chartArea={{ border: { width: 0 } }}
                        tooltip={{ enable: true }}
                        crosshair={{enable: true }}
                        enablePeriodSelector={false}
                    >
                        <Inject services={[DateTime, AreaSeries, Crosshair,LineSeries, SplineSeries, CandleSeries, HiloOpenCloseSeries, HiloSeries, RangeAreaSeries, Trendlines,
                        EmaIndicator, RsiIndicator, BollingerBands, TmaIndicator, MomentumIndicator, SmaIndicator, AtrIndicator, Export, RangeTooltip,
                        AccumulationDistributionIndicator, MacdIndicator, StochasticIndicator]} />
                        <StockChartSeriesCollectionDirective>
                            <StockChartSeriesDirective dataSource={aapl} type='Area' xName='x' yName='open' opacity={0.5}>
                            </StockChartSeriesDirective>
                        </StockChartSeriesCollectionDirective>
                    </StockChartComponent>
                    <div>
                        <svg style={{ height: '0' }}>
                            <defs>
                                <linearGradient id="gradient-chart" x1="0" x2="0" y1="0" y2="1">
                                    <stop offset="0" />
                                    <stop offset="1" />
                                </linearGradient>
                                <linearGradient id="fluent-gradient-chart" x1="0" x2="0" y1="0" y2="1">
                                   <stop offset="0"></stop>
                                   <stop offset="1"></stop>
                                </linearGradient>
                                <linearGradient id="fluent-dark-gradient-chart" x1="0" x2="0" y1="0" y2="1">
                                   <stop offset="0"></stop>
                                   <stop offset="1"></stop>
                                </linearGradient>
                                <linearGradient id="material3-gradient-chart" x1="0" x2="0" y1="0" y2="1">
                                    <stop offset="0"></stop>
                                    <stop offset="1"></stop>
                                </linearGradient>
                                <linearGradient id="tailwind3-gradient-chart" style={{ opacity: 0.75 }} className="chart-gradient" x1="0" x2="0" y1="0" y2="1">
                                    <stop offset="0"></stop>
                                    <stop offset="1"></stop>
                                </linearGradient>
                                <linearGradient id="tailwind3-dark-gradient-chart" style={{ opacity: 0.75 }} className="chart-gradient" x1="0" x2="0" y1="0" y2="1">
                                    <stop offset="0"></stop>
                                    <stop offset="1"></stop>
                                </linearGradient>
                                <linearGradient id="material3-dark-gradient-chart" x1="0" x2="0" y1="0" y2="1">
                                    <stop offset="0"></stop>
                                    <stop offset="1"></stop>
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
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
root.render(<PeriodSelector />);