import { createRoot } from 'react-dom/client';
/**
 * Sample for Bar series
 */
import * as React from "react";
import * as ReactDOM from "react-dom";
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, DataLabel, BarSeries, Category, Legend, Tooltip, Highlight, ILoadedEventArgs } from '@syncfusion/ej2-react-charts';
import { Browser } from '@syncfusion/ej2-base';
import { SampleBase } from './sample-base';
import { loadChartTheme } from '../theme-color';

export let chartData: Object[] = [
    { Company: 'Tata Motors',                           Revenue: 52.9  },
    { Company: 'State Bank of India',                   Revenue: 71.8  },
    { Company: 'Oil and Natural Gas Corporation',       Revenue: 77.5  },
    { Company: 'Indian Oil Corporation',                Revenue: 93.8  },
    { Company: 'Life Insurance Corporation of India',   Revenue: 98.0  },
    { Company: 'Reliance Industries',                   Revenue: 108.8 }
];

const SAMPLE_CSS = `
    .control-fluid {
        padding: 0px !important;
    }`;
/**
 * Bar sample
 */
export class BarWithGradient extends SampleBase<{}, {}> {

    render() {
        return (
            <div className='control-pane'>
                <style>{SAMPLE_CSS}</style>
                <div className='control-section'>
                    <div>
                        <ChartComponent id='charts' style={{ textAlign: "center" }} legendSettings={{ visible: false }} primaryXAxis={{ valueType: 'Category', majorGridLines: { width: 1 }, majorTickLines: { width: 0 }, lineStyle: { width: 0 }, edgeLabelPlacement: 'Shift', enableWrap: true, maximumLabelWidth: 100 }} primaryYAxis={{ visible: false }} chartArea={{ border: { width: 0 } }} load={this.load.bind(this)} loaded={this.onChartLoad.bind(this)} width={Browser.isDevice ? '100%' : '90%'} title='Leading Revenue Drivers in India: 2024 Rankings' subTitle='Source: Wikipedia (Forbes 2024) | Revenue in USD Billions' tooltip={{ enable: true, format: '${point.x}: <b>${point.y} B</b>' }}>
                            <Inject services={[BarSeries, DataLabel, Category, Legend, Tooltip, Highlight]} />
                            <SeriesCollectionDirective>
                                <SeriesDirective dataSource={chartData} xName='Company' yName='Revenue' type='Bar' columnWidth={0.75} columnSpacing={0.25} cornerRadius={{ topLeft: 10, bottomRight: 10, topRight: 10, bottomLeft: 10 }}
                                    linearGradient={{ x1: 0, y1: 0, x2: 1, y2: 0,
                                        gradientColorStop:
                                            [
                                                { color: '#1a9fd4', offset: 0, opacity: 1 },
                                                { color: '#9b4dca', offset: 50, opacity: 1 },
                                                { color: '#f95d8f', offset: 100, opacity: 1 }
                                            ]
                                    }}
                                    marker={{ dataLabel: { visible: true, position: 'Outer', format: '{value} B' } }} />
                            </SeriesCollectionDirective>
                        </ChartComponent>
                    </div>
                </div>
            </div>
        )
    }

    public load(args: ILoadedEventArgs): void {
        loadChartTheme(args);
    };

    public onChartLoad(args: ILoadedEventArgs): void {
        let chart: Element = document.getElementById('charts');
        chart.setAttribute('title', '');
    };

}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<BarWithGradient />);