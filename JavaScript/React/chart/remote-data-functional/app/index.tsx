import { createRoot } from 'react-dom/client';
/**
 * Sample for Remote data binding
 */
import * as React from "react";
import { useEffect, useRef } from "react";
import * as ReactDOM from "react-dom";
import { EmitType } from '@syncfusion/ej2-base';
import { DataManager, Query } from '@syncfusion/ej2-data';
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, IPointRenderEventArgs, ChartTheme, Legend, Category, ColumnSeries, Tooltip, IAxisLabelRenderEventArgs, ILoadedEventArgs, DataLabel } from '@syncfusion/ej2-react-charts';
import { updateSampleSection } from './sample-base';
import { Browser } from '@syncfusion/ej2-base';
import { loadChartTheme, pointRenderEvent } from '../theme-color';
export let dataManager = new DataManager({
    url: 'https://services.syncfusion.com/react/production/api/orders'
});
export let query: Query = new Query().take(5);
export let labelRender: EmitType<IAxisLabelRenderEventArgs> = (args: IAxisLabelRenderEventArgs): void => {
    if (args.axis.orientation === 'Horizontal') {
        args.text = args.text.split(' ')[0];
    }
};
const SAMPLE_CSS = `
    .control-fluid {
        padding: 0px !important;
    }
    .waitingpopup {
        position: absolute;
        z-index: 100;
        top: 0;
        left: 0;
        background-color: #fff;
        border-radius: 50%;
        box-shadow: 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12);
        width: 50px;
        height: 50px;
    }
    
    .image {
        position: absolute;
        background-repeat: no-repeat;
        background-image: url('https://ej2.syncfusion.com/react/demos/src/chart/images/Medium-36px-spin.gif');
        background-position: center;
        width: 50px;
        height: 50px;
        padding: 6px;
    }
    #control-container {
        padding: 0px !important;
    }`;
const RemoteData = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])

    let waitingpopref = useRef<HTMLDivElement>(null)
    let loaded: number = 1;
    const pointRender = (args: IPointRenderEventArgs) => {
        pointRenderEvent(args);
    }
    const onChartLoad = (args: ILoadedEventArgs): void => {
        waitingpopref.current.style.display = 'none';
        if (loaded) {
            loaded = 0;
            args.chart.refresh();
        }
        let chart: Element = document.getElementById('charts');
        chart.setAttribute('title', '');
    };
    const tooltipRender = (args: any): void => {
        args.text = args.data.pointX + ': ' + '<b>' + '$' + args.data.pointY * 1000 + '</b>';
    };
    const axisLabelRender = (args: IAxisLabelRenderEventArgs): void => {
        if (args.axis.name === 'primaryYAxis') {
            args.text = '' + args.value * 1000;
        }
    };
    const load = (args: ILoadedEventArgs): void => {
        waitingpopref.current.style.display = 'block';
        let width: number = args.chart.element.offsetWidth;
        let height: number = args.chart.element.offsetHeight;
        waitingpopref.current.style.top = (height ? height : 300 / 2 - 25) + 'px';
        waitingpopref.current.style.left = (width / 2 - 25) + 'px';
        loadChartTheme(args);
    };
    return (
        <div className='control-pane'>
            <style>{SAMPLE_CSS}</style>
            <div className='control-section'>
                <div id="waitingpopup" ref={waitingpopref} className="waitingpopup" style={{ display: 'none', top: '0 px', left: '0 px' }}>
                    <span id="gif" className="image"></span>
                </div>
                <ChartComponent id='charts' style={{ textAlign: "center" }} load={load.bind(this)} primaryXAxis={{ rangePadding: 'Additional', valueType: 'Category', majorGridLines: { width: 0 }, majorTickLines: { width: 0 }, minorTickLines: {width: 0} }} primaryYAxis={{ majorGridLines: { width: 1 }, majorTickLines: { width: 0 }, lineStyle: { width: 0 }, title: 'Freight rate in U.S. dollars' }} width={Browser.isDevice ? '100%' : '75%'} chartArea={{ border: { width: 0 } }} axisLabelRender={axisLabelRender.bind(this)} pointRender={pointRender.bind(this)} tooltipRender={tooltipRender.bind(this)} title="Container freight rate" loaded={onChartLoad.bind(this)} legendSettings={{ visible: false }} tooltip={{ enable: true, header: "<b>Freight rate</b>" }}>
                    <Inject services={[ColumnSeries, Legend, Category, Tooltip, DataLabel]} />
                    <SeriesCollectionDirective>
                        <SeriesDirective dataSource={dataManager} xName='CustomerID' type='Column' yName='Freight' name='Story Point' query={query} animation={{ enable: false }} marker={{ dataLabel: { visible: true, position: 'Top',format: "{value}K", font: { fontWeight: '600', color: '#ffffff' },} }} />
                    </SeriesCollectionDirective>
                </ChartComponent>
            </div>
        </div>
    )
}
export default RemoteData;


const root = createRoot(document.getElementById('sample') as Element);
root.render(<RemoteData />);