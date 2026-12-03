import { createRoot } from 'react-dom/client';
/**
 * Sample for smart axis labels
 */
import * as React from "react";
import { useEffect } from "react";
import * as ReactDOM from "react-dom";
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Tooltip, DataLabel, IPointRenderEventArgs, MultiLevelLabel, ILoadedEventArgs, Category, ColumnSeries, Inject, ChartTheme } from '@syncfusion/ej2-react-charts';
import { EmitType, Browser } from '@syncfusion/ej2-base';
import { updateSampleSection } from './sample-base';
import { loadChartTheme, pointRenderEvent } from '../theme-color';
import { fabricColors, bootstrapColors, materialColors, highContrastColors, fluentColors, fluentDarkColors, bubbleFabricColors, bubbleMaterialDarkColors, bubbleMaterialColors, bubbleBootstrap5DarkColors, bubbleBootstrapColors, bubbleHighContrastColors, bubbleFluentDarkColors, bubbleFluentColors, bubbleTailwindDarkColors, bubbleTailwindColors, pointFabricColors, pointMaterialDarkColors, pointMaterialColors, pointBootstrap5DarkColors, pointBootstrapColors, pointHighContrastColors, pointFluentDarkColors, pointFluentColors, pointTailwindDarkColors, pointTailwindColors, bubbleBootstrap5Colors, pointBootstrap5Colors, pointMaterial3DarkColors, pointMaterial3Colors, fluent2Colors, fluent2HighContrastColors, pointTailwind3Colors, pointTailwind3DarkColors } from '../theme-color';

export let data1: any[] = [{ x: 'Grapes', y: 28 }, { x: 'Apples', y: 87 },
{ x: 'Pears', y: 42 }, { x: 'Grapes', y: 13 },
{ x: 'Apples', y: 13 }, { x: 'Pears', y: 10 },
{ x: 'Tomato', y: 31 }, { x: 'Potato', y: 96 },
{ x: 'Cucumber', y: 41 }, { x: 'Onion', y: 59 }];
const SAMPLE_CSS = `
    .control-fluid {
        padding: 0px !important;
    }`;
const Multilevellabels = () => {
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
    const pointRender = (args: IPointRenderEventArgs): void => {
        pointRenderEvent(args);
    }
    return (
        <div className='control-pane'>
            <style>{SAMPLE_CSS}</style>
            <div className='control-section row'>
                <div>
                    <ChartComponent id='charts' style={{ textAlign: "center" }} primaryXAxis={{ valueType: 'Category', labelRotation: 90, border: { width: 1, type: 'Rectangle' }, isIndexed: true, interval: 1, majorGridLines: { width: 0 }, labelIntersectAction : Browser.isDevice ? 'Rotate90' : 'Trim', multiLevelLabels: (Browser.isDevice ? ([ { border: { type: 'Rectangle' }, categories: [{ start: -0.5, end: 2.5, text: 'In Season' }, { start: 2.5, end: 5.5, text: 'Out of Season' }, { start: 5.5, end: 7.5, text: 'In Season' }, { start: 7.5, end: 9.5, text: 'Out of Season' } ]}, { border: { type: 'Rectangle' }, textStyle: { fontWeight: 'Bold' }, categories: [{ start: -0.5, end: 5.5, text: 'Fruits' }, { start: 5.5, end: 9.5, text: 'Vegetables' }] }]) : [{ border: { type: 'Rectangle' }, categories: [{ start: -0.5, end: 0.5, text: 'Seedless' }, { start: 0.5, end: 2.5, text: 'Seeded' }, { start: 2.5, end: 3.5, text: 'Seedless' }, { start: 3.5, end: 5.5, text: 'Seeded' }, { start: 5.5, end: 6.5, text: 'Seedless' }, { start: 6.5, end: 7.5, text: 'Seeded' }, { start: 7.5, end: 8.5, text: 'Seedless' }, { start: 8.5, end: 9.5, text: 'Seeded' } ]}, { border: { type: 'Rectangle' }, categories: [{ start: -0.5, end: 2.5, text: 'In Season' }, { start: 2.5, end: 5.5, text: 'Out of Season' }, { start: 5.5, end: 7.5, text: 'In Season' }, { start: 7.5, end: 9.5, text: 'Out of Season' } ]}, { border: { type: 'Rectangle' }, textStyle: { fontWeight: 'Bold' }, categories: [{ start: -0.5, end: 5.5, text: 'Fruits' }, { start: 5.5, end: 9.5, text: 'Vegetables' }] }]) }} width={Browser.isDevice ? '100%' : '75%'} chartArea={{ border: { width: 0 } }} primaryYAxis={{ minimum: 0, maximum: 120, interval: 30, majorTickLines: { width: 0 }, lineStyle: { width: 0 }, labelStyle: { color: 'transparent' } }} load={load.bind(this)} pointRender={pointRender} title="Fruits and Vegetables - Season" loaded={onChartLoad.bind(this)} legendSettings={{ visible: false }} tooltip={{ enable: false }}>
                        <Inject services={[Category, Category, ColumnSeries, Tooltip, DataLabel, MultiLevelLabel]} />
                        <SeriesCollectionDirective>
                            <SeriesDirective dataSource={data1} xName='x' yName='y' type='Column' marker={{ dataLabel: { visible: true, position: 'Outer' } }} />
                        </SeriesCollectionDirective>
                    </ChartComponent>
                </div>
            </div>
        </div >
    )
}
export default Multilevellabels;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Multilevellabels />);