import { createRoot } from 'react-dom/client';
/**
 * Sample for rtl series
 */
import * as React from "react";
import { useEffect } from "react";
import * as ReactDOM from "react-dom";
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, ChartTheme, Legend, Category, Tooltip, ColumnSeries, ILoadedEventArgs, DataLabel, IAxisLabelRenderEventArgs, Highlight } from '@syncfusion/ej2-react-charts';
import { PropertyPane } from './property-pane';
import { EmitType } from '@syncfusion/ej2-base';
import { Browser } from '@syncfusion/ej2-base';
import { updateSampleSection } from './sample-base';
import { loadChartTheme } from '../theme-color';
export let data1 = [
    { x: 2016, y: 1000 },
    { x: 2017, y: 1170 },
    { x: 2018, y: 660 },
    { x: 2019, y: 1030 },
];
export let data2 = [
    { x: 2016, y: 400 },
    { x: 2017, y: 460 },
    { x: 2018, y: 1120 },
    { x: 2019, y: 540 },
];
export let data3 = [
    { x: 2016, y: 200 },
    { x: 2017, y: 250 },
    { x: 2018, y: 300 },
    { x: 2019, y: 350 },
];
const SAMPLE_CSS = `
    .control-fluid {
        padding: 0px !important;
    }`;
const RTL = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    const onChartLoad = (args: ILoadedEventArgs): void => {
        let chart: Element = document.getElementById('charts');
        chart.setAttribute('title', '');
    };
    const load = (args: ILoadedEventArgs): void => {
        loadChartTheme(args);
    };
    const labelRender = (args: IAxisLabelRenderEventArgs): void => {
        if (args.axis.orientation === 'Horizontal') {
            args.cancel = args.value === 2015 || args.value === 2020;
        }
    }
    return (
        <div className='control-pane'>
            <style>{SAMPLE_CSS}</style>
            <div className='control-section'>
                <ChartComponent id="charts" style={{ textAlign: 'center' }} load={load.bind(this)} enableRtl={true} primaryXAxis={{ valueType: 'Double', majorGridLines: { width: 0 }, minimum: 2015, maximum: 2020, interval: 1, majorTickLines: {width : 0}, minorTickLines: {width: 0} }} primaryYAxis={{ valueType: 'Double', minimum: 0, maximum: 1200, interval: 200, labelFormat: '{value}B', lineStyle: { width: 0 }, majorTickLines: { width: 0 } }} chartArea={{ border: { width: 0 }, margin: { bottom: 12 } }} tooltip={{ enable: true, enableHighlight: true }} width={Browser.isDevice ? '100%' : '75%'} title="Company Performance" legendSettings={{ visible:true , enableHighlight: true}} loaded={onChartLoad.bind(this)} axisLabelRender={labelRender.bind(this)}>
                    <Inject services={[ColumnSeries, Legend, Tooltip, Category, Highlight, DataLabel]} />
                    <SeriesCollectionDirective>
                        <SeriesDirective dataSource={data1} columnSpacing= {0.1} xName="x" yName="y" name="Sales" type="Column" ></SeriesDirective>
                        <SeriesDirective dataSource={data2} columnSpacing= {0.1} xName="x" yName="y" name="Expense" type="Column" ></SeriesDirective>
                        <SeriesDirective dataSource={data3} columnSpacing= {0.1} xName="x" yName="y" name="Profit" type="Column" ></SeriesDirective>
                    </SeriesCollectionDirective>
                </ChartComponent>
            </div>
        </div>
    )
}
export default RTL;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<RTL />);