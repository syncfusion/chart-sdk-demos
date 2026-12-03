import { createRoot } from 'react-dom/client';
/**
 * Sample for 100 percent Stacking Column series
 */
import * as React from "react";
import { useEffect } from 'react';
import * as ReactDOM from "react-dom";
import { Chart3DComponent, Chart3DSeriesCollectionDirective, Chart3DSeriesDirective, Inject, Legend3D, Category3D, StackingColumnSeries3D, Tooltip3D, Chart3DLoadedEventArgs, ChartTheme, Highlight3D } from '@syncfusion/ej2-react-charts';
import { updateSampleSection } from './sample-base';
import { Browser } from '@syncfusion/ej2-base';
import { load3DChartTheme } from '../theme-color';
export let data: any[] = [
    { x: '2013', y: 9628912, y1: 4298390, y2: 2842133, y3: 2006366 },
    { x: '2014', y: 9609326, y1: 4513769, y2: 3016710, y3: 2165566 },
    { x: '2015', y: 7485587, y1: 4543838, y2: 3034081, y3: 2279503 },
    { x: '2016', y: 7793066, y1: 4999266, y2: 2945295, y3: 2359756 },
    { x: '2017', y: 6856880, y1: 5235842, y2: 3302336, y3: 2505741 }
];
const SAMPLE_CSS = `
    .control-fluid {
        padding: 0px !important;
    }`;
const StackedColumn100 = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])

    const onChartLoad = (args: Chart3DLoadedEventArgs): void => {
        let chart: Element = document.getElementById('charts');
        chart.setAttribute('title', '');
    };
    const load = (args: Chart3DLoadedEventArgs): void => {
        load3DChartTheme(args);
    };
    return (
        <div className='control-pane'>
            <style>{SAMPLE_CSS}</style>
            <div className='control-section'>
                <Chart3DComponent id='charts' style={{ textAlign: "center" }} legendSettings={{ enableHighlight: true }} primaryXAxis={{
                    valueType: 'Category',
                    labelPlacement: 'BetweenTicks'
                }} primaryYAxis={{
                    rangePadding: 'None',
                    interval: Browser.isDevice ? 25 : 20,
                }} wallColor='transparent' height="400" enableRotation={true} rotation={7} tilt={10} depth={100} width={Browser.isDevice ? '100%' : '75%'} load={load.bind(this)} title='Motor Vehicle Production by Manufacturer' loaded={onChartLoad.bind(this)} tooltip={{ enable: true, format: '${point.x} : <b>${point.y} (${point.percentage}%)</b>' }}>
                    <Inject services={[StackingColumnSeries3D, Legend3D, Tooltip3D, Category3D, Highlight3D]} />
                    <Chart3DSeriesCollectionDirective>
                        <Chart3DSeriesDirective dataSource={data} xName='x' yName='y' name='General Motors' columnWidth={0.5} type='StackingColumn100' />
                        <Chart3DSeriesDirective dataSource={data} xName='x' yName='y1' name='Honda' columnWidth={0.5} type='StackingColumn100' />
                        <Chart3DSeriesDirective dataSource={data} xName='x' yName='y2' name='Suzuki' columnWidth={0.5} type='StackingColumn100' />
                        <Chart3DSeriesDirective dataSource={data} xName='x' yName='y3' name='BMW' columnWidth={0.5} type='StackingColumn100' />
                    </Chart3DSeriesCollectionDirective>
                </Chart3DComponent>
                <div style={{ float: 'right', marginRight: '10px' }}>
                    Source: &nbsp; <a href="https://www.cyberagent.co.jp/en/newsinfo/press/detail/id=12026" target="_blank">www.cyberagent.co.jp</a>
                </div>
            </div>
        </div>
    )
}
export default StackedColumn100;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<StackedColumn100 />);