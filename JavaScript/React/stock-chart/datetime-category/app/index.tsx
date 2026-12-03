import { createRoot } from 'react-dom/client';
/**
 * Sample for Stock Chart with Default
 */
import * as React from "react";
import * as ReactDOM from "react-dom";
import {
    StockChartComponent, StockChartSeriesCollectionDirective, StockChartSeriesDirective, Inject,
    DateTimeCategory, AreaSeries, CandleSeries, HiloOpenCloseSeries, HiloSeries, LineSeries, SplineSeries,
    Trendlines, RangeTooltip, Tooltip, Crosshair, ITooltipRenderEventArgs, IStockChartEventArgs, ChartTheme, IRangeTooltipRenderEventArgs
} from '@syncfusion/ej2-react-charts';
import {
    EmaIndicator, RsiIndicator, BollingerBands, TmaIndicator, MomentumIndicator, SmaIndicator, AtrIndicator,
    AccumulationDistributionIndicator, MacdIndicator, StochasticIndicator, Export
} from '@syncfusion/ej2-react-charts';
import { SampleBase } from './sample-base';
import { datetimeCategoryData } from '../stock-data';


export class DatetimeCategoryAxis extends SampleBase<{}, {}> {

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <StockChartComponent id='stockchartdefault'
                        primaryXAxis={{
                            majorGridLines: { width: 0 },
                            crosshairTooltip: { enable: true },
                            valueType: 'DateTimeCategory'
                        }}
                        primaryYAxis={{
                            lineStyle: { width: 0 },
                            majorTickLines: { width: 0 }
                        }}
                        chartArea={{ border: { width: 0 } }}
                        tooltip={{  enable: true, header: 'AAPL Stock Price', format: '${point.x}: <b>${point.y}</b>'}}
                        crosshair={{ enable: true }}
                        load={this.load.bind(this)}
                        title='AAPL Stock Price'>
                        <Inject services={[DateTimeCategory, AreaSeries, CandleSeries, HiloOpenCloseSeries, HiloSeries, LineSeries, SplineSeries,
                            AccumulationDistributionIndicator, AtrIndicator, BollingerBands, EmaIndicator, MomentumIndicator,
                            MacdIndicator, RsiIndicator, SmaIndicator, StochasticIndicator, Trendlines, TmaIndicator, RangeTooltip, Tooltip, Crosshair, Export]} />
                        <StockChartSeriesCollectionDirective>
                            <StockChartSeriesDirective dataSource={datetimeCategoryData} type='Spline'>
                            </StockChartSeriesDirective>
                        </StockChartSeriesCollectionDirective>
                    </StockChartComponent>
                </div>
            </div>
        )
    }
    public tooltipRender(args: ITooltipRenderEventArgs): void {
        if (args.text.split('<br/>')[4]) {
            let target: number = parseFloat(args.text.split('<br/>')[4].split('<b>')[1].split('</b>')[0]);
            let value: string = (target / 100000000).toFixed(1) + 'B';
            args.text = args.text.replace(args.text.split('<br/>')[4].split('<b>')[1].split('</b>')[0], value);
        }
    };
    public load(args: IStockChartEventArgs): void {
        let selectedTheme: string = location.hash.split('/')[1];
        selectedTheme = selectedTheme ? selectedTheme : 'Fluent2';
        args.stockChart.theme = (selectedTheme.charAt(0).toUpperCase() + selectedTheme.slice(1)).
            replace(/-dark/i, "Dark").replace(/contrast/i, 'Contrast').replace(/-highContrast/i, 'HighContrast') as ChartTheme;
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<DatetimeCategoryAxis />);