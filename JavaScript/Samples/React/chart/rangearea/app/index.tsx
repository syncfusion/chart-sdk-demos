import { createRoot } from 'react-dom/client';
/**
 * Sample for Range Area Series
 */
 import * as React from 'react';
 import { ChartComponent, SeriesCollectionDirective, Highlight, LineSeries, ILoadedEventArgs, ISeriesRenderEventArgs, ChartTheme, Tooltip, DateTime, Crosshair, SeriesDirective, Inject, Category, RangeAreaSeries } from '@syncfusion/ej2-react-charts';
 import { SampleBase } from './sample-base';
 import { Browser } from '@syncfusion/ej2-base';
 import { chartDataValues } from '../financial-data';

 const SAMPLE_CSS = `
     .control-fluid {
         padding: 0px !important;
     }`;
 export class RangeArea extends SampleBase<{},{}> {
   chartInstance;
   render() {
    return (
      <div className="control-pane">
          <style>{SAMPLE_CSS}</style>
          <div className="control-section">
              <ChartComponent id="charts" style={{ textAlign: 'center' }} load={this.load.bind(this)} primaryXAxis={{ valueType: 'DateTime', labelFormat: 'dd MMM', majorGridLines: { width: 0 },   edgeLabelPlacement: (Browser.isDevice) ? 'Shift' : 'Hide' }} legendSettings={{ visible: false }} primaryYAxis={{ labelFormat: '{value}˚C',minimum: -10,maximum: 25,interval: 5,lineStyle: { width: 0 }, majorTickLines: { width: 0 } }} chartArea={{ border: { width: 0 } }} width={Browser.isDevice ? '100%' : '75%'} title="Temperature Variation by Month" loaded={this.onChartLoad.bind(this)} tooltip={{ enable: true, shared: false, format: 'Temperature : <b>${point.low} - ${point.high}</b>', header: '<b>${point.x}</b>', showNearestTooltip: true }}>
                  <Inject services={[RangeAreaSeries, LineSeries, Category, DateTime,Tooltip]} />
                  <SeriesCollectionDirective>
                      <SeriesDirective dataSource={chartDataValues} enableTooltip={true}  border={{width: 2}} xName="x" high="high" opacity={0.4} marker={{ visible: false, height: 7, width: 7, opacity: 1, dataLabel: { visible: false, position: 'Outer' } }} low="low" animation={{ enable: true }} type="RangeArea"></SeriesDirective>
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
        args.chart.theme = (selectedTheme.charAt(0).toUpperCase() + selectedTheme.slice(1)).replace(/-dark/i, "Dark").replace(/contrast/i,'Contrast').replace(/-highContrast/i, 'HighContrast') as ChartTheme;
    };
        
    public seriesRender(args: ISeriesRenderEventArgs) {
        let areathemes: string[] = ['bootstrap5', 'bootstrap5dark', 'tailwind', 'tailwinddark', 'material', 'bootstrap4', 'bootstrap', 'bootstrapdark', 'fabric', 'fabricdark', 'highcontrast', 'fluent', 'fluentdark', 'fluent2', 'fluent2highcontrast', 'fluent2dark', 'tailwind3', 'tailwind3dark'];
        let borderColor: string[] = ['#FD7E14', '#FD7E14', '#5A61F6', '#8B5CF6', '#00bdae', '#a16ee5', '#a16ee5', '#a16ee5', '#4472c4', '#4472c4', '#79ECE4', '#1AC9E6', '#1AC9E6', '#6200EE', '#9BB449', '#9BB449', '#2F4074', '#8029F1'];
        args.series.border.color = borderColor[areathemes.indexOf(args.series.chart.theme.toLowerCase())];
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<RangeArea />);