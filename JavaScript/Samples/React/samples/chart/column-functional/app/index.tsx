import { createRoot } from 'react-dom/client';
/**
 * Sample for the Column Series
 */
import * as React from "react";
import { useEffect } from 'react';
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, ColumnSeries, Category, Legend, Tooltip, Highlight, ILoadedEventArgs, IAxisLabelRenderEventArgs, ITooltipRenderEventArgs } from '@syncfusion/ej2-react-charts';
import { Browser } from '@syncfusion/ej2-base';
import { updateSampleSection } from './sample-base';
import { loadChartTheme } from '../theme-color';

export let columnData: Object[] = [
    { country: 'Chile', walnuts: 175000, almonds: 11300 },
    { country: 'European Union', walnuts: 140000, almonds: 135000 },
    { country: 'Turkey', walnuts: 67000, almonds: 24000 },
    { country: 'India', walnuts: 33000, almonds: 4200 },
    { country: 'Australia', walnuts: 12000, almonds: 154000 }
];

const SAMPLE_CSS = `
    .control-fluid {
        padding: 0px !important;
    }`;
const Column = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])

    const loaded = (args: ILoadedEventArgs): void => {
        let chart: Element = document.getElementById('charts');
        chart.setAttribute('title', '');
    };
    const load = (args: ILoadedEventArgs): void => {
        loadChartTheme(args);
    };
    const axisLabelRender = (args: IAxisLabelRenderEventArgs): void => {
        const value: number = parseInt(args.text.replace(/,/g, ''), 10);
        if (value >= 1000) {
            args.text = value / 1000 + 'K';
        }
    };
    const tooltipRender = (args: ITooltipRenderEventArgs) => {
        if (args.text) {
            let value: string = args.point.y.toLocaleString('en-US');
            args.text = `${args.series.name}: <b>${value}</b>`;
        }
    };
    
    return (
        <div className='control-pane'>
            <style>{SAMPLE_CSS}</style>
            <div className='control-section'>
                <ChartComponent id='charts' style={{ textAlign: "center" }} primaryXAxis={{ valueType: 'Category', interval: 1, labelIntersectAction: Browser.isDevice ? 'None' : 'Trim', labelRotation: Browser.isDevice ? -45 : 0, majorGridLines: { width: 0 }, majorTickLines: { width: 0 } }} primaryYAxis={{ title: 'Metric Tons', interval: 40000, majorTickLines: { width: 0 }, lineStyle: { width: 0 } }} legendSettings={{ visible: true, enableHighlight: true, shapeWidth: 9, shapeHeight: 9 }} chartArea={{ border: { width: 0 }, margin: { bottom: 12 } }} tooltip={{ enable: true, header: '<b>${point.x}</b>', format: '${series.name}: <b>${point.y}</b>', enableHighlight: true }} width={Browser.isDevice ? '100%' : '75%'} title='Walnuts and Almonds Estimated Production for 2023' subTitle='Source: fas.usda.gov' loaded={loaded.bind(this)} load={load.bind(this)} axisLabelRender={axisLabelRender.bind(this)} tooltipRender={tooltipRender.bind(this)}>
                    <Inject services={[ColumnSeries, Category, Legend, Tooltip, Highlight]} />
                    <SeriesCollectionDirective >
                        <SeriesDirective dataSource={columnData} xName='country' yName='walnuts' name='Walnuts' type='Column' cornerRadius={{ topLeft: 4, topRight: 4 }} columnSpacing={0.4} legendShape='Rectangle'/>
                        <SeriesDirective dataSource={columnData} xName='country' yName='almonds' name='Almonds' type='Column' cornerRadius={{ topLeft: 4, topRight: 4 }} columnSpacing={0.4} legendShape='Rectangle'/>
                    </SeriesCollectionDirective>
                </ChartComponent>
            </div>
        </div>
    )
}
export default Column;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Column />);