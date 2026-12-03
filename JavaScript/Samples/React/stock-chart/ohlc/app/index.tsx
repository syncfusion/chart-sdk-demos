import { createRoot } from 'react-dom/client';
/**
 * Sample for Stock Chart with Hilo open close
 */
import * as React from "react";
import * as ReactDOM from "react-dom";
import {
    StockChartComponent, StockChartSeriesCollectionDirective, StockChartSeriesDirective, Inject,ITooltipRenderEventArgs,IStockChartEventArgs,ChartTheme,
    DateTime, Tooltip, RangeTooltip, Crosshair, LineSeries, SplineSeries, CandleSeries, HiloOpenCloseSeries, HiloSeries, RangeAreaSeries, Trendlines
} from '@syncfusion/ej2-react-charts';
import {
    EmaIndicator, RsiIndicator, BollingerBands, TmaIndicator, MomentumIndicator, SmaIndicator, AtrIndicator,
    AccumulationDistributionIndicator, MacdIndicator, StochasticIndicator ,Export
} from '@syncfusion/ej2-react-charts';
import { googl } from '../stock-data';
import { SampleBase } from './sample-base';
import { EmitType } from '@syncfusion/ej2-base';

const SAMPLE_CSS = `
    .control-fluid {
        padding: 0px !important;
    }
        .charts {
            align :center
        }`;
export let tooltipRender: EmitType<ITooltipRenderEventArgs> = (args: ITooltipRenderEventArgs) => {
    if (args.text.split('<br/>')[4]) { 
    let target : number = parseInt(args.text.split('<br/>')[4].split('<b>')[1].split('</b>')[0]);
    let value : string = (target / 100000000).toFixed(1) + 'B';
    args.text = args.text.replace(args.text.split('<br/>')[4].split('<b>')[1].split('</b>')[0], value);
    }
};
export class OHLC extends SampleBase<{}, {}> {

    render() {
        return (
            <div className='control-pane'>
                <style>
                    {SAMPLE_CSS}
                </style>
                <div className='control-section'>
                    <StockChartComponent id='stockchartohlc'
                        primaryXAxis={{
                            valueType: 'DateTime',
                            majorGridLines: { width: 0 }, majorTickLines: { color: 'transparent' },
                            crosshairTooltip: { enable: true },
                        }}
                        primaryYAxis={{
                            labelFormat: 'n0',
                            lineStyle: { width: 0 }, rangePadding: 'None',
                            majorTickLines: { width: 0 }
                        }}
                        load={this.load.bind(this)}
                        chartArea={{ border: { width: 0 } }}
                        tooltip={{ enable: true, shared: true, position:'Nearest' }}
                        tooltipRender={tooltipRender}
                        crosshair={{ enable: true }}
                        title= 'AAPL Stock Price'
                    >
                        <Inject services={[DateTime, Tooltip, RangeTooltip, Crosshair, LineSeries, SplineSeries, CandleSeries, HiloOpenCloseSeries, HiloSeries, RangeAreaSeries, Trendlines, 
                        EmaIndicator, RsiIndicator, BollingerBands, TmaIndicator, MomentumIndicator, SmaIndicator, AtrIndicator, Export,
                        AccumulationDistributionIndicator, MacdIndicator, StochasticIndicator]} />
                        <StockChartSeriesCollectionDirective>
                            <StockChartSeriesDirective dataSource={googl} xName='x' high='high' low='low' open='open' close='close'
                                type='HiloOpenClose' bearFillColor={'#2ecd71'} bullFillColor={'#e74c3d'} animation={{ enable: true }}>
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
         replace(/-dark/i, "Dark").replace(/contrast/i,  'Contrast') as ChartTheme;
    };
        
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<OHLC />);