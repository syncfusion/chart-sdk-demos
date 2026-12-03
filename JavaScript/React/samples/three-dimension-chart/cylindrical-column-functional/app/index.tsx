import { createRoot } from 'react-dom/client';
/**
 * Sample for Cylindrical Column series
 */
import * as React from 'react';
import { useEffect } from "react";
import { Chart3DComponent, Chart3DLoadedEventArgs, ColumnSeries3D, Category3D, Tooltip3D, ChartTheme, Chart3DSeriesDirective, Chart3DSeriesCollectionDirective, Inject, Chart3DPointRenderEventArgs, Chart3DAxisLabelRenderEventArgs } from '@syncfusion/ej2-react-charts';
import { Browser, EmitType } from '@syncfusion/ej2-base';
import { updateSampleSection } from './sample-base';
import { pointRenderEvent } from '../theme-color';
import {  load3DChartTheme } from '../theme-color';
export let data: Object[] = [{ x: 'Czechia', y: 1.11 }, { x: 'Spain', y: 1.66 }, { x: 'USA', y: 1.56 }, { x: 'Germany', y: 3.1 }, { x: 'Russia', y: 1.35 }, { x: 'Slovakia', y: 1 }, { x: 'South Korea', y: 3.16 }, { x: 'France', y: 0.92 }];

const CylindricalColumn = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])

    const onChartLoad = (args: Chart3DLoadedEventArgs): void => {
        let chart: Element = document.getElementById('charts');
        chart.setAttribute('title', '');
    };
    const axisLabelRender = (args: Chart3DAxisLabelRenderEventArgs) => {
        if (args.axis.name === 'primaryYAxis') {
            args.text = args.text + 'M';
        }
    };
    const pointRender = (args: Chart3DPointRenderEventArgs): void => {
        pointRenderEvent(args);
    };
    const load = (args: Chart3DLoadedEventArgs): void => {
        load3DChartTheme(args);
    };
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <Chart3DComponent id='charts' style={{ textAlign: "center" }}
                    title='Passenger Car Production in Selected Countries – 2021'
                    primaryXAxis={{
                        valueType: 'Category', interval: 1,
                        labelPlacement: 'BetweenTicks',
                        labelRotation: -45
                    }}
                    primaryYAxis={{
                        maximum: 4,
                        interval: 1
                    }}
                    tooltip={{
                        enable: true, header: "${point.x}", format: 'Car Production : <b>${point.y}M'
                    }}
                    rotation={7}
                    tilt={10}
                    depth={100}
                    height='400'
                    wallColor='transparent'
                    pointRender={pointRender}
                    load={load.bind(this)}
                    loaded={onChartLoad.bind(this)}
                    axisLabelRender={axisLabelRender.bind(this)}
                    width={Browser.isDevice ? '100%' : '75%'}>
                    <Inject services={[ColumnSeries3D, Category3D, Tooltip3D]} />
                    <Chart3DSeriesCollectionDirective>
                        <Chart3DSeriesDirective
                            dataSource={data}
                            columnFacet='Cylinder'
                            type='Column'
                            xName='x'
                            yName='y'
                            columnWidth={0.9}>
                        </Chart3DSeriesDirective>
                    </Chart3DSeriesCollectionDirective>
                </Chart3DComponent>
            </div>
        </div>
    )
}
export default CylindricalColumn;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<CylindricalColumn />);