import { createRoot } from 'react-dom/client';
/**
 * Sample for smart axis labels
 */
import * as React from "react";
import * as ReactDOM from "react-dom";
import {
    ChartComponent, SeriesCollectionDirective, SeriesDirective, Tooltip, DataLabel, IPointRenderEventArgs, MultiLevelLabel,
    ILoadedEventArgs, Category, ColumnSeries, Inject, LabelIntersectAction, EdgeLabelPlacement, ChartTheme,
    AxisPosition
} from '@syncfusion/ej2-react-charts';
import { PropertyPane } from './property-pane';
import { EmitType, Browser } from '@syncfusion/ej2-base';
import { SampleBase } from './sample-base';
import { fabricColors, materialColors, bootstrapColors, highContrastColors, pointTailwindColors, pointTailwindDarkColors, pointTailwind3Colors, pointTailwind3DarkColors } from '../theme-color';

export let pointRender: EmitType<IPointRenderEventArgs> = (args: IPointRenderEventArgs): void => {
    let selectedTheme: string = location.hash.split('/')[1];
    selectedTheme = selectedTheme ? selectedTheme : 'material';
    if (selectedTheme && selectedTheme.indexOf('fabric') > -1) {
        args.fill = fabricColors[args.point.index % 10];
    } else if (selectedTheme === 'material') {
        args.fill = materialColors[args.point.index % 10];
    } else if (selectedTheme === 'highcontrast') {
        args.fill = highContrastColors[args.point.index % 10];
    } 
    else if (selectedTheme === 'tailwind') {
        args.fill = pointTailwindColors[args.point.index % 10];
    } else if (selectedTheme === 'tailwind-dark') {
        args.fill = pointTailwindDarkColors[args.point.index % 10];
    }
    else if (selectedTheme === 'tailwind3') {
        args.fill = pointTailwind3Colors[args.point.index % 10];
    } else if (selectedTheme === 'tailwind3-dark') {
        args.fill = pointTailwind3DarkColors[args.point.index % 10];
    }
    else {
        args.fill = bootstrapColors[args.point.index % bootstrapColors.length];
    }
};

export let data1: any[] = [{ x: 'Grapes', y: 28 }, { x: 'Apples', y: 87 },
{ x: 'Pears', y: 42 }, { x: 'Grapes', y: 13 },
{ x: 'Apples', y: 13 }, { x: 'Pears', y: 10 },
{ x: 'Tomato', y: 31 }, { x: 'Potato', y: 96 },
{ x: 'Cucumber', y: 41 }, { x: 'Onion', y: 59 }];

const SAMPLE_CSS = `
    .control-fluid {
		padding: 0px !important;
	}`;
export class Multilevellabels extends SampleBase<{}, {}> {
    render() {
        return (
            <div className='control-pane'>
                <style>
                    {SAMPLE_CSS}
                </style>
                <div className='control-section row'>
                    <div>
                        <ChartComponent id='charts' style={{ textAlign: "center" }}
                            primaryXAxis={{
                                valueType: 'Category', labelRotation: 90,
                                border: { width: 1, type: 'Rectangle' },
                                isIndexed: true, interval: 1, majorGridLines: { width: 0 },
                                multiLevelLabels: (Browser.isDevice ? ([
                                    {
                                        border: { type: 'Rectangle' },
                                        categories: [
                                            { start: -0.5, end: 2.5, text: 'In Season', },
                                            { start: 2.5, end: 5.5, text: 'Out of Season', },
                                            { start: 5.5, end: 7.5, text: 'In Season', },
                                            { start: 7.5, end: 9.5, text: 'Out of Season', },
                                        ]
                                    }, {
                                        border: { type: 'Rectangle' },
                                        textStyle: { fontWeight: 'Bold' },
                                        categories: [
                                            { start: -0.5, end: 5.5, text: 'Fruits', },
                                            { start: 5.5, end: 9.5, text: 'Vegetables', },
                                        ]
                                    }]) : [
                                        {
                                            border: { type: 'Rectangle' },
                                            categories: [
                                                { start: -0.5, end: 0.5, text: 'Seedless', },
                                                { start: 0.5, end: 2.5, text: 'Seeded', },
                                                { start: 2.5, end: 3.5, text: 'Seedless', },
                                                { start: 3.5, end: 5.5, text: 'Seeded', },
                                                { start: 5.5, end: 6.5, text: 'Seedless', },
                                                { start: 6.5, end: 7.5, text: 'Seeded', },
                                                { start: 7.5, end: 8.5, text: 'Seedless', },
                                                { start: 8.5, end: 9.5, text: 'Seeded', }
                                            ]
                                        }, {
                                            border: { type: 'Rectangle' },
                                            categories: [
                                                { start: -0.5, end: 2.5, text: 'In Season', },
                                                { start: 2.5, end: 5.5, text: 'Out of Season', },
                                                { start: 5.5, end: 7.5, text: 'In Season', },
                                                { start: 7.5, end: 9.5, text: 'Out of Season', },
                                            ]
                                        }, {
                                            border: { type: 'Rectangle' },
                                            textStyle: { fontWeight: 'Bold' },
                                            categories: [
                                                { start: -0.5, end: 5.5, text: 'Fruits', },
                                                { start: 5.5, end: 9.5, text: 'Vegetables', },
                                            ]
                                        }])
                            }}
                            width={Browser.isDevice ? '100%' : '75%'}
                            chartArea={{ border: { width: 0 } }}
                            primaryYAxis={{
                                minimum: 0, maximum: 120, interval: 30,
                                majorTickLines: { width: 0 }, lineStyle: { width: 0 }, labelStyle: { color: 'transparent' }
                            }}
                            load={this.load.bind(this)}
                            pointRender={pointRender}
                            title="Fruits and Vegetables - Season"
                            loaded={this.onChartLoad.bind(this)}
                            legendSettings={{ visible: false }}
                            tooltip={{ enable: true }}>
                            <Inject services={[Category, Category, ColumnSeries, Tooltip, DataLabel, MultiLevelLabel]} />
                            <SeriesCollectionDirective>
                                <SeriesDirective dataSource={data1} xName='x' yName='y' type='Column' marker={{ dataLabel: { visible: true, position: 'Outer' } }}>
                                </SeriesDirective>
                            </SeriesCollectionDirective>
                        </ChartComponent>
                    </div>
                </div>
            </div >
        )
    }
    public onChartLoad(args: ILoadedEventArgs): void {
        let chart: Element = document.getElementById('charts');
        chart.setAttribute('title', '');

    };
        
    public load(args: ILoadedEventArgs): void {
        let selectedTheme: string = location.hash.split('/')[1];
        selectedTheme = selectedTheme ? selectedTheme : 'Fluent2';
        args.chart.theme = (selectedTheme.charAt(0).toUpperCase() + selectedTheme.slice(1)).
        replace(/-dark/i, "Dark").replace(/contrast/i,'Contrast').replace(/-highContrast/i, 'HighContrast') as ChartTheme;
    };
        
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Multilevellabels />);