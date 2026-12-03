import { createRoot } from 'react-dom/client';
/**
 * Sample for Bar series
 */
import * as React from "react";
import {
    CircularChart3D, PieSeries3D, CircularChartDataLabel3D, CircularChartLegend3D, CircularChartTooltip3D, CircularChartHighlight3D, CircularChartSelection3D, CircularChart3DLoadedEventArgs, CircularChart3DTheme, CircularChart3DComponent, CircularChart3DSeriesCollectionDirective, CircularChart3DSeriesDirective, Inject
} from '@syncfusion/ej2-react-charts';
import { Browser } from '@syncfusion/ej2-base';
import { SampleBase } from './sample-base';

export let data1 = [{ 'x': 'Chrome', y: 62.92 },
{ 'x': 'Internet Explorer', y: 6.12 },
{ 'x': 'Edge', y: 5.5 },
{ 'x': 'Opera', y: 3.15 },
{ 'x': 'Safari', y: 19.97 },
{ 'x': 'Others', y: 2.34 }];

const SAMPLE_CSS = `
    .control-fluid {
		padding: 0px !important;
    }`;
/**
 * Bar sample
 */
export class Selection extends SampleBase<{}, {}> {

    render() {
        return (
            <div className='control-pane'>
                <style>
                    {SAMPLE_CSS}
                </style>
                <div className='control-section'>
                    <div>
                        <CircularChart3DComponent id='charts' style={{ textAlign: "center" }} legendSettings={{ visible: true, position: Browser.isDevice ? 'Bottom' : 'Right', toggleVisibility: false}} selectionMode='Point' selectionPattern='DiagonalBackward' isMultiSelect={true} highlightMode='Point' load={this.load.bind(this)} title='Browser Market Shares in November 2023' tilt={-30} tooltip={{ enable: true, format: '<b>${point.x}</b><br>Browser Share: <b>${point.y}%</b>', header: "" }} loaded={this.onChartLoad.bind(this)}>
                            <Inject services={[PieSeries3D, CircularChartDataLabel3D, CircularChartLegend3D, CircularChartTooltip3D, CircularChartHighlight3D, CircularChartSelection3D]} />
                            <CircularChart3DSeriesCollectionDirective>
                                <CircularChart3DSeriesDirective dataSource={data1} xName='x' yName='y' radius= {Browser.isDevice ? '50%' : '70'} dataLabel={{
                                    visible: true, name: 'x', position: 'Outside', font: { fontWeight: '600' },
                                    connectorStyle: { length: Browser.isDevice ? '20px' : '40px' }
                                }}>
                                </CircularChart3DSeriesDirective>
                            </CircularChart3DSeriesCollectionDirective>
                        </CircularChart3DComponent>
                    </div>
                </div>
            </div>
        )
    }
    public onChartLoad(args: CircularChart3DLoadedEventArgs): void {
        let chart: Element = document.getElementById('charts');
        chart.setAttribute('title', '');
    };

    public load(args: CircularChart3DLoadedEventArgs): void {
        let selectedTheme: string = location.hash.split('/')[1];
        selectedTheme = selectedTheme ? selectedTheme : 'Fluent2';
        args.chart.theme = (selectedTheme.charAt(0).toUpperCase() + selectedTheme.slice(1)).
            replace(/-dark/i, "Dark").replace(/contrast/i, 'Contrast').replace(/-highContrast/i, 'HighContrast') as CircularChart3DTheme;
    };

}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Selection />);