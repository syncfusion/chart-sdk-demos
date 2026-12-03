import { createRoot } from 'react-dom/client';
/**
 * Sample for Stock Chart with Default
 */
import * as React from "react";
import {
    StockChartComponent, StockChartSeriesCollectionDirective, StockChartSeriesDirective, Inject,
    DateTimeCategory, AreaSeries, CandleSeries, HiloOpenCloseSeries, HiloSeries, LineSeries, SplineSeries,
    Trendlines, RangeTooltip, Tooltip, Crosshair, ITooltipRenderEventArgs, IStockChartEventArgs, ChartTheme

} from '@syncfusion/ej2-react-charts';
import {
    EmaIndicator, RsiIndicator, BollingerBands, TmaIndicator, MomentumIndicator, SmaIndicator, AtrIndicator,
    AccumulationDistributionIndicator, MacdIndicator, StochasticIndicator, Export
} from '@syncfusion/ej2-react-charts';
import { updateSampleSection } from './sample-base';
import { datetimeCategoryData  } from '../stock-data';
import { loadStockChartTheme } from '../theme-color';


function DatetimeCategoryAxis() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])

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
                    tooltip={{ enable: true, header: 'AAPL Stock Price', format: '${point.x}: <b>${point.y}</b>' }}
                    crosshair={{ enable: true }}
                    load={load.bind(this)}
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
    function tooltipRender(args: ITooltipRenderEventArgs): void {
        if (args.text.split('<br/>')[4]) {
            let target: number = parseFloat(args.text.split('<br/>')[4].split('<b>')[1].split('</b>')[0]);
            let value: string = (target / 100000000).toFixed(1) + 'B';
            args.text = args.text.replace(args.text.split('<br/>')[4].split('<b>')[1].split('</b>')[0], value);
        }
    }
    function load(args: IStockChartEventArgs): void {
        loadStockChartTheme(args);
    }
}
export default DatetimeCategoryAxis;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<DatetimeCategoryAxis />);