import { createRoot } from 'react-dom/client';
/**
 * Sample for Circular Donut 3D Chart.
 */
import * as React from "react";
import { useEffect } from 'react';
import { CircularChart3D, PieSeries3D, CircularChartDataLabel3D, CircularChartLegend3D, CircularChartTooltip3D, CircularChart3DLoadedEventArgs, CircularChart3DTheme, CircularChart3DComponent, CircularChart3DSeriesCollectionDirective, CircularChart3DSeriesDirective, Inject } from '@syncfusion/ej2-react-charts';
import { Browser } from '@syncfusion/ej2-base';
import { updateSampleSection } from './sample-base';
export let data1 = [{ x: 'Tesla', y: 137429 }, { x: 'Aion', y: 80308 }, { x: 'Wuling', y: 76418 }, { x: 'Changan', y: 52849 }, { x: 'Geely', y: 47234 }, { x: 'Nio', y: 31041 }, { x: 'Neta', y: 22449 }, { x: 'BMW', y: 18733 }];
import { loadCircular3DChartTheme } from '../theme-color';
const SAMPLE_CSS = `
    .control-fluid {
        padding: 0px !important;
    }`;
/**
 * Circular Donut 3D Chart.
 */
const DonutSeries = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);
    const onChartLoad = (args) => {
        let chart = document.getElementById('charts');
        chart.setAttribute('title', '');
    };
    const load = (args) => {
        loadCircular3DChartTheme(args);
    };
    return (<div className='control-pane'>
        <style>{SAMPLE_CSS}</style>
        <div className='control-section'>
            <div>
                <CircularChart3DComponent id='charts' style={{ textAlign: "center" }} legendSettings={{ visible: false }} tilt={-30} enableRotation={true} load={load.bind(this)} title='Top Selling Electric Cars in China' loaded={onChartLoad.bind(this)} tooltip={{ enable: true, header: "${point.x}", format: 'Sales Count : <b>${point.y}' }}>
                    <Inject services={[PieSeries3D, CircularChartDataLabel3D, CircularChartLegend3D, CircularChartTooltip3D]} />
                    <CircularChart3DSeriesCollectionDirective>
                        <CircularChart3DSeriesDirective dataSource={data1} xName='x' yName='y' innerRadius='65%' radius={Browser.isDevice ? '45%' : '75%'} dataLabel={{ visible: true, name: 'x', position: 'Outside', font: { fontWeight: '600', }, connectorStyle: { length: Browser.isDevice ? '20px' : '40px' } }}>
                        </CircularChart3DSeriesDirective>
                    </CircularChart3DSeriesCollectionDirective>
                </CircularChart3DComponent>
            </div>
        </div>
    </div>);
};
export default DonutSeries;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<DonutSeries />);