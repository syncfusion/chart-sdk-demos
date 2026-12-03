import { createRoot } from 'react-dom/client';
/**
  * Default sample for smith chart
 */
import * as React from "react";
import * as ReactDOM from "react-dom";
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import {
    SmithchartComponent, SmithchartSeriesCollectionDirective, SmithchartSeriesDirective, SmithchartTheme,
    ISmithchartLoadedEventArgs, SmithchartLegend, TooltipRender, Inject, TitleModel, RenderType
} from '@syncfusion/ej2-react-charts';
import { PropertyPane } from './property-pane';
import { SampleBase } from './sample-base';
import { loadSmithChartTheme } from '../theme-color';
//custom code start
const SAMPLE_CSS = `
    .control-fluid {
		padding: 0px !important;
    }`;
// custom code end

export class Default extends SampleBase<{}, {}> {
    // Code for Property Panel
    private smithchartInstance: SmithchartComponent;
    private dropElement: DropDownListComponent;

    private droplist: { [key: string]: Object }[] = [
        { text: 'Impedance', value: 'Impedance' },
        { text: 'Admittance', value: 'Admittance' },
    ];

    private typeChange() {
        let element: RenderType = this.dropElement.value as RenderType; 
        this.smithchartInstance.renderType = element;
        this.smithchartInstance.refresh();
    }
    
    public load(args: ISmithchartLoadedEventArgs): void {
        args.smithchart.title.text = 'Transmission details';
        args.smithchart.title.visible = true;
        loadSmithChartTheme(args);
    }
    
    render() {
        return (
            <div className='control-pane'>
                <style>
                    {SAMPLE_CSS}
                </style>
                <div className='col-md-9 control-section'>
                    <SmithchartComponent load={this.load.bind(this)} id='container' ref={gauge => this.smithchartInstance = gauge}
                        legendSettings={{ visible: true, shape: 'Circle' }}>
                        <Inject services={[SmithchartLegend, TooltipRender]} />
                        <SmithchartSeriesCollectionDirective>
                            <SmithchartSeriesDirective
                                points={[
                                    { resistance: 10, reactance: 25 }, { resistance: 8, reactance: 6 },
                                    { resistance: 6, reactance: 4.5 }, { resistance: 4.5, reactance: 2 },
                                    { resistance: 3.5, reactance: 1.6 }, { resistance: 2.5, reactance: 1.3 },
                                    { resistance: 2, reactance: 1.2 }, { resistance: 1.5, reactance: 1 },
                                    { resistance: 1, reactance: 0.8 }, { resistance: 0.5, reactance: 0.4 },
                                    { resistance: 0.3, reactance: 0.2 }, { resistance: 0, reactance: 0.15 },
                                ]} name='Transmission1' enableAnimation={true} tooltip={{ visible: true }}
                                marker={{ shape: 'Circle', visible: true, border: { width: 2 } }}>
                            </SmithchartSeriesDirective>
                            <SmithchartSeriesDirective
                                points={[
                                    { resistance: 20, reactance: -50 }, { resistance: 10, reactance: -10 },
                                    { resistance: 9, reactance: -4.5 }, { resistance: 8, reactance: -3.5 },
                                    { resistance: 7, reactance: -2.5 }, { resistance: 6, reactance: -1.5 },
                                    { resistance: 5, reactance: -1 }, { resistance: 4.5, reactance: -0.5 },
                                    { resistance: 3.5, reactance: 0 }, { resistance: 2.5, reactance: 0.4 },
                                    { resistance: 2, reactance: 0.5 }, { resistance: 1.5, reactance: 0.5 },
                                    { resistance: 1, reactance: 0.4 }, { resistance: 0.5, reactance: 0.2 },
                                    { resistance: 0.3, reactance: 0.1 }, { resistance: 0, reactance: 0.05 },
                                ]} name='Transmission2' enableAnimation={true} tooltip={{ visible: true }}
                                marker={{ shape: 'Circle', visible: true, border: { width: 2 } }}>
                            </SmithchartSeriesDirective>
                        </SmithchartSeriesCollectionDirective>
                    </SmithchartComponent>
                </div>
                {/* Property Panel */}
                <div className='col-md-3 property-section'>
                    <PropertyPane title='Properties'>
                        <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
                        <tbody>
                            <tr style={{ height: '50px' }}>
                                <td style={{ width: '60%' }}>
                                    <div>Render Type</div>
                                </td>
                                <td style={{ width: '40%' }}>
                                    <div>
                                        <DropDownListComponent width="120px" index={0} ref={d => this.dropElement = d} change={this.typeChange.bind(this)} dataSource={this.droplist} fields={{ text: 'text', value: 'value' }} />
                                    </div>
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </PropertyPane>
                </div>
            </div>
        )
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Default />);