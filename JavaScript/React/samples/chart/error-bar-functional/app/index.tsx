import { createRoot } from 'react-dom/client';
/**
 * Sample for error bar
 */
import * as React from "react";
import { useEffect } from 'react';
import * as ReactDOM from "react-dom";
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, ErrorBar, ScatterSeries, Tooltip, Category, ILoadedEventArgs, ColumnSeries, Inject, IPointRenderEventArgs, ITooltipRenderEventArgs } from '@syncfusion/ej2-react-charts';
import { Browser } from '@syncfusion/ej2-base';
import { updateSampleSection } from './sample-base';
import { loadChartTheme } from '../theme-color';

export let data1: any[] = [
    { x: 'Printer', y: 750, error: 50}, { x: 'Desktop', y: 500, error: 70  }, { x: 'Charger', y: 550, error: 60  },
    { x: 'Mobile', y: 575, error: 80  }, { x: 'Keyboard', y: 400, error: 20  },
    { x: 'Power Bank', y: 450, error: 90  }, { x: 'Laptop', y: 650, error: 40 }, { x: 'Battery', y: 525, error: 84  },
];

const SAMPLE_CSS = `
    .control-fluid {
        padding: 0px !important;
    }`;
const  ErrorBarChart = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])

    const pointRender = (args: IPointRenderEventArgs): void => {
        let selectedTheme: string = loadChartTheme();
        if (selectedTheme === 'bootstrap5' || selectedTheme === 'fluent') {
            args.fill = '#81ccbb';
        }
    };
    const onChartLoad = (args: ILoadedEventArgs): void => {
        document.getElementById('charts').setAttribute('title', '');
    };
    const load = (args: ILoadedEventArgs): void => {
        let selectedTheme: string =  loadChartTheme(args);
        if (selectedTheme === 'Bootstrap5' || selectedTheme === 'Fluent') {
            args.chart.highlightColor = '#c7e9b6';
        }
    };
    const tooltipRender = (args): void => {
        args.text =  '<b>'+args.data.pointX + ' Count'  + ': ' + args.data.pointY  + '</b> (error range: ' + (args.data.pointY - args.series.visiblePoints[args.data.pointIndex].verticalError / 2 ) + '-' + (args.data.pointY + args.series.visiblePoints[args.data.pointIndex].verticalError / 2 ) + ')';
    };
    return (
        <div className='control-pane'>
            <style>{SAMPLE_CSS}</style>
            <div className='control-section ' style={{ textAlign: "center" }}>
                <ChartComponent id='charts' primaryXAxis={{ valueType: 'Category', interval: 1,  majorTickLines: {width : 0}, minorTickLines: {width: 0}, majorGridLines: { width: 0 }, labelRotation: Browser.isDevice ? -45 : 0, labelIntersectAction: Browser.isDevice ? "None" : "Rotate45"}} chartArea={{ border: { width: 0 } }} primaryYAxis={{ minimum: 0, maximum: 1250, interval: 250, lineStyle: { width: 0 }, title: 'Quantity', majorTickLines: { width: 0 } }} load={load.bind(this)} tooltipRender={tooltipRender.bind(this)} highlightColor= '' width={Browser.isDevice ? '100%' : '75%'} pointRender={pointRender.bind(this)} title="Quantity vs Items" loaded={onChartLoad.bind(this)} tooltip={{ enable: true, enableMarker: false }}>
                    <Inject services={[ScatterSeries, Category, ColumnSeries, ErrorBar, Tooltip]} />
                    <SeriesCollectionDirective>
                        <SeriesDirective dataSource={data1} xName='x' yName='y' type='Column' marker={{ height: 10, width: 10 }} errorBar={{ visible: true, verticalError: 'error'}} width={2} />
                    </SeriesCollectionDirective>
                </ChartComponent>
            </div>
        </div>
    )    
}
export default ErrorBarChart;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<ErrorBarChart />);