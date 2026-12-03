import { createRoot } from 'react-dom/client';
/**
 * Sample for Nested Donut chart (multiple pie series)
 */
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SampleBase } from './sample-base';
import {
    AccumulationChartComponent,
    AccumulationSeriesCollectionDirective,
    AccumulationSeriesDirective,
    PieSeries,
    IAccLoadedEventArgs,
    AccumulationDataLabel,
    Inject,
    AccumulationTheme,
    AccumulationLegend,
    AccumulationTooltip
} from '@syncfusion/ej2-react-charts';
import { Browser } from '@syncfusion/ej2-base';

export class NestedDonut extends SampleBase<{}, {}> {
    public pie: AccumulationChartComponent;

    private regionColors: { [key: string]: string } = {
        'South Asia': '#1f4e8c',
        'Middle East': '#7a3b8f',
        'S.E. Asia': '#e91e63',
        'Africa': '#f4c20d',
        'Others': '#66a99c'
    };

    private regionData: Object[] = [
        { x: 'South Asia', y: 55.85, color: this.regionColors['South Asia'], text: Browser.isDevice ? 'SA' : 'South Asia' },
        { x: 'Middle East', y: 16.15, color: this.regionColors['Middle East'], text: Browser.isDevice ? 'ME' : 'Middle East' },
        { x: 'S.E. Asia', y: 7.36, color: this.regionColors['S.E. Asia'], text: Browser.isDevice ? 'SEA' : 'S.E. Asia' },
        { x: 'Africa', y: 11.25, color: this.regionColors['Africa'], text: Browser.isDevice ? 'AF' : 'Africa' },
        { x: 'Others', y: 9.39, color: this.regionColors['Others'], text: Browser.isDevice ? 'Others' : 'Others' }
    ];

    private countryData: Object[] = [
        { x: 'India', y: 21.8, color: this.regionColors['South Asia'], text: Browser.isDevice ? 'IND' : 'India' },
        { x: 'Bangladesh', y: 12.5, color: this.regionColors['South Asia'], text: Browser.isDevice ? 'BGD' : 'Bangladesh' },
        { x: 'Nepal', y: 12.5, color: this.regionColors['South Asia'], text: Browser.isDevice ? 'NPL' : 'Nepal' },
        { x: 'Pakistan', y: 4.7, color: this.regionColors['South Asia'], text: Browser.isDevice ? 'PAK' : 'Pakistan' },
        { x: 'Sri Lanka', y: 4.35, color: this.regionColors['South Asia'], text: Browser.isDevice ? 'LKA' : 'Sri Lanka' },
        { x: 'Qatar', y: 10.5, color: this.regionColors['Middle East'], text: Browser.isDevice ? 'QAT' : 'Qatar' },
        { x: 'Iran', y: 1.0, color: this.regionColors['Middle East'], text: Browser.isDevice ? 'IRN' : 'Iran' },
        { x: 'Jordan', y: 1.6, color: this.regionColors['Middle East'], text: Browser.isDevice ? 'JOR' : 'Jordan' },
        { x: 'Syria', y: 1.8, color: this.regionColors['Middle East'], text: Browser.isDevice ? 'SYR' : 'Syria' },
        { x: 'Lebanon', y: 1.25, color: this.regionColors['Middle East'], text: Browser.isDevice ? 'LBN' : 'Lebanon' },
        { x: 'Philippines', y: 7.36, color: this.regionColors['S.E. Asia'], text: Browser.isDevice ? 'PHL' : 'Philippines' },
        { x: 'Sudan', y: 1.9, color: this.regionColors['Africa'], text: Browser.isDevice ? 'SDN' : 'Sudan' },
        { x: 'Egypt', y: 9.35, color: this.regionColors['Africa'], text: Browser.isDevice ? 'EGY' : 'Egypt' },
        { x: 'Others', y: 9.39, color: this.regionColors['Others'], text: Browser.isDevice ? 'Others' : 'Others' }
    ];

    public render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <AccumulationChartComponent
                        id="container"
                        ref={chart => this.pie = chart}
                        load={this.load.bind(this)}
                        loaded={this.onChartLoad.bind(this)}
                        enableBorderOnMouseMove={false}
                        title='The Population of Qatar by Nationality'
                        tooltip={{
                            enable: true,
                            format: '<b>${point.x}</b><br/>Population: <b>${point.y}%</b>',
                            textStyle: { fontWeight: 'bold' }
                        }}
                        legendSettings={{ visible: true, mappingKey: 'x' }}
                        centerLabel={{
                            text: 'Qatar Population<br><b>3.1 Million</b>',
                            textStyle: { size: '12px', fontWeight: 'bold' }
                        }}
                    >
                        <Inject services={[PieSeries, AccumulationLegend, AccumulationTooltip, AccumulationDataLabel]} />
                        <AccumulationSeriesCollectionDirective>
                            <AccumulationSeriesDirective
                                dataSource={this.countryData}
                                type='Pie'
                                xName='x'
                                yName='y'
                                pointColorMapping='color'
                                radius='90%'
                                innerRadius='75%'
                                border={{ color: '#fff', width: 2 }}
                                dataLabel={{
                                    visible: true,
                                    name: 'text',
                                    position: 'Outside'
                                }}
                                animation={{ enable: false }}
                            />
                            <AccumulationSeriesDirective
                                dataSource={this.regionData}
                                type='Pie'
                                xName='x'
                                yName='y'
                                pointColorMapping='color'
                                radius='67%'
                                innerRadius='35%'
                                border={{ color: '#fff', width: 2 }}
                                dataLabel={{
                                    visible: true,
                                    name: 'text',
                                    position: 'Inside'
                                }}
                                animation={{ enable: false }}
                            />
                        </AccumulationSeriesCollectionDirective>
                    </AccumulationChartComponent>
                </div>


            </div>
        );
    }

    public onChartLoad(args: IAccLoadedEventArgs): void {
        document.getElementById('container').setAttribute('title', '');
    }

    public load(args: IAccLoadedEventArgs): void {
        let selectedTheme: string = location.hash.split('/')[1];
        selectedTheme = selectedTheme ? selectedTheme : 'Fluent2';
        args.accumulation.theme = (
            selectedTheme.charAt(0).toUpperCase() + selectedTheme.slice(1)
        ).replace(/-dark/i, 'Dark')
            .replace(/light/i, 'Light')
            .replace(/contrast/i, 'Contrast')
            .replace(/-highContrast/i, 'HighContrast') as AccumulationTheme;
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<NestedDonut />);