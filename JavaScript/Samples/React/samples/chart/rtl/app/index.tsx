import { createRoot } from 'react-dom/client';
/**
 * Sample for rtl series
 */
import * as React from "react";
import * as ReactDOM from "react-dom";
import {
    ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, ChartTheme,
    Legend, Category, Tooltip, ColumnSeries, ILoadedEventArgs, DataLabel, IAxisLabelRenderEventArgs
} from '@syncfusion/ej2-react-charts';
import { PropertyPane } from './property-pane';
import { EmitType } from '@syncfusion/ej2-base';
import { Browser } from '@syncfusion/ej2-base';
import { SampleBase } from './sample-base';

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
export class RTL extends SampleBase<{}, {}> {
    render() {
        return (
            <div className='control-pane'>
                <style>
                    {SAMPLE_CSS}
                </style>
                <div className='control-section'>
                <ChartComponent
            id="charts"
            style={{ textAlign: 'center' }}
            load={this.load.bind(this)}
            enableRtl={true}
            primaryXAxis={{
              valueType: 'Double',
              majorGridLines: { width: 0 },
              minimum: 2015,
              maximum: 2020,
              interval: 1,
            }}
            primaryYAxis={{
              valueType: 'Double',
              minimum: 0,
              maximum: 1200,
              interval: 200,
              labelFormat:'{value}B',
              lineStyle: { width: 0 },
              majorTickLines: { width: 0 }
            }}
            chartArea={{ border: { width: 0 } }}
            tooltip={{ enable: true, enableHighlight: true }}
            width={Browser.isDevice ? '100%' : '75%'}
            title="Company Performance"
            loaded={this.onChartLoad.bind(this)}
            axisLabelRender={this.labelRender.bind(this)}
          >
            <Inject
              services={[ColumnSeries, Legend, Tooltip, Category, DataLabel]}
            />
            <SeriesCollectionDirective>
              <SeriesDirective
                dataSource={data1}
                xName="x"
                yName="y"
                name="Sales"
                type="Column"
              ></SeriesDirective>
              <SeriesDirective
                dataSource={data2}
                xName="x"
                yName="y"
                name="Expense"
                type="Column"
              ></SeriesDirective>
              <SeriesDirective
                dataSource={data3}
                xName="x"
                yName="y"
                name="Profit"
                type="Column"
              ></SeriesDirective>
            </SeriesCollectionDirective>
          </ChartComponent>
                </div>
            </div>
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
    public labelRender(args: IAxisLabelRenderEventArgs): void {
        if (args.axis.orientation === 'Horizontal') {
          args.cancel = args.value === 2015 || args.value === 2020;
        }
      }
        
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<RTL />);