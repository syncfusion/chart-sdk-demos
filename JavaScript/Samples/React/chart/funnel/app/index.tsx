import { createRoot } from 'react-dom/client';
/**
 * Sample for Funnel Series
 */
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SampleBase } from './sample-base';
import { AccumulationChartComponent, AccumulationSeriesCollectionDirective, AccumulationSeriesDirective, Inject, AccumulationLegend, FunnelSeries, AccumulationTooltip, IAccLoadedEventArgs, AccumulationDataLabel, IAccPointRenderEventArgs } from '@syncfusion/ej2-react-charts';
import { Browser } from '@syncfusion/ej2-base';
import { funnelPointRender, loadAccumulationChartTheme } from '../theme-color';

export let funnelData: Object[] = [
  { x: "Candidates Applied", y: 170, text: "Applications Received: 170" },
  { x: "Initial Validation", y: 145, text: "Initial Validation: 145" },
  { x: "Screening", y: 105, text: Browser.isDevice ? "Screening <br> Completed: 105" : "Screening Completed: 105" },
  { x: "Telephonic Interview", y: 85, text: Browser.isDevice ? "Phone <br> Interview: 85" : "Phone Interview: 85" },
  { x: "Personal Interview", y: 58, text: Browser.isDevice ? "Final <br> Interview: 58" : "Final Interview: 58" },
  { x: "Hired", y: 30, text: "Final <br> Selections: 30" }
];

export class Funnel extends SampleBase<{}, {}> {
  public funnel: AccumulationChartComponent;

  render() {
    return (
      <div className='control-pane'>
        <div className='control-section row' style={{ textAlign: "center" }}>
          <AccumulationChartComponent legendSettings={{ visible: false }} id='funnel-chart' title='Recruitment Funnel: From Application to Hiring' load={this.load.bind(this)} tooltip={{ enable: false, format: '${point.x} : <b>${point.y}</b>' }} loaded={this.onChartLoad.bind(this)} pointRender={this.onPointRender.bind(this)} width={Browser.isDevice ? '100%' : '75%'}>
            <Inject services={[FunnelSeries, AccumulationTooltip, AccumulationDataLabel, AccumulationLegend]} />
            <AccumulationSeriesCollectionDirective>
              <AccumulationSeriesDirective dataSource={funnelData} xName='x' yName='y' type='Funnel' explode={false} dataLabel={{ connectorStyle: { length: '20px' }, name: 'text', visible: true, position: 'Inside', font: { fontWeight: '600', size: Browser.isDevice ? '11px' : '13px' } }} funnelMode='Trapezoidal' />
            </AccumulationSeriesCollectionDirective>
          </AccumulationChartComponent>
        </div>
      </div>
    )
  }

  public onChartLoad(args: IAccLoadedEventArgs): void {
    document.getElementById('funnel-chart').setAttribute('title', '');
  };

  public load(args: IAccLoadedEventArgs): void {
    loadAccumulationChartTheme(args);
  };

  public onPointRender(args: IAccPointRenderEventArgs): void {
    funnelPointRender(args);
  };
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Funnel />);