import { createRoot } from 'react-dom/client';

    import * as React from 'react';
import {
    ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject,
    ColumnSeries, Category, Tooltip, Legend,
    ILegendRenderEventArgs, ILoadedEventArgs
} from '@syncfusion/ej2-react-charts';
import { Browser } from '@syncfusion/ej2-base';
import { SampleBase } from './sample-base';
import { loadChartTheme } from '../theme-color';

const MedalData: any[] = [
    { Country: 'Argentina', Gold: 22, Silver: 27, Bronze: 31 },
    { Country: 'Austria',   Gold: 22, Silver: 35, Bronze: 44 },
    { Country: 'Ethiopia',  Gold: 24, Silver: 16, Bronze: 22 },
    { Country: 'Iran',      Gold: 27, Silver: 29, Bronze: 32 },
    { Country: 'India',     Gold: 10, Silver: 10, Bronze: 21 }
];

const legendTemplate: string =
    '<div style="display:flex;align-items:center;gap:' + (Browser.isDevice ? '1px' : '8px') + ';opacity:1;">' +
    '<img src="" width="20" height="20" />' +
    '<span style="font-size:' + (Browser.isDevice ? '9px' : '14px') + ';"></span>' +
    '</div>';

const SAMPLE_CSS = `
    .control-fluid { padding: 0px !important; }
`;

export class ChartLegendTemplate extends SampleBase<{}, {}> {
    private chartInstance: ChartComponent;

    render() {
        return (
            <div className='control-pane'>
                <style>{SAMPLE_CSS}</style>
                <div className='control-section'>
                    <ChartComponent id='legendTemplate' ref={chart => this.chartInstance = chart}
                        style={{ textAlign: 'center' }}
                        primaryXAxis={{
                            valueType: 'Category',
                            labelPlacement: 'OnTicks',
                            edgeLabelPlacement: 'Shift',
                            majorGridLines: { width: 0 }
                        }}
                        chartArea={{ border: { width: 0 } }}
                        primaryYAxis={{
                            interval: 10,
                            minimum: 0,
                            maximum: 50,
                            title: 'Medal Count',
                            lineStyle: { width: 0 },
                            majorTickLines: { width: 0 }
                        }}
                        tooltip={{
                            enable: true,
                            header: '<b>${point.x}</b>',
                            format: '${series.name} Medals : <b>${point.y}</b>'
                        }}
                        title='All-Time Summer Olympic Medal Count by Country'
                        subTitle='Source: Wikipedia.org'
                        legendSettings={{
                            visible: true,
                            position: 'Right',
                            template: legendTemplate
                        }}
                        legendRender={this.legendRender.bind(this)}
                        load={this.load.bind(this)}
                        loaded={this.loaded.bind(this)}
                        width={Browser.isDevice ? '100%' : '75%'}>
                        <Inject services={[ColumnSeries, Category, Tooltip, Legend]} />
                        <SeriesCollectionDirective>
                            <SeriesDirective dataSource={MedalData} xName='Country' yName='Gold' name='Gold' type='Column' columnSpacing={0.1} animation={{ enable: false }} />
                            <SeriesDirective dataSource={MedalData} xName='Country' yName='Silver' name='Silver' type='Column' columnSpacing={0.1} animation={{ enable: false }} />
                            <SeriesDirective dataSource={MedalData} xName='Country' yName='Bronze' name='Bronze' type='Column' columnSpacing={0.1} animation={{ enable: false }} />
                        </SeriesCollectionDirective>
                    </ChartComponent>
                </div>

            </div>
        );
    }

    public legendRender(args: ILegendRenderEventArgs): void {
        const chart = this.chartInstance as any;
        const matchedSeries: any = chart && chart.series
            ? chart.series.find((s: any) => s.name === args.text)
            : null;
        const opacity: string = matchedSeries && !matchedSeries.visible ? '0.5' : '1';
        (args as any).template = (args as any).template
            .replace('opacity:1;', 'opacity:' + opacity + ';')
            .replace('src=""', 'src="https://ej2.syncfusion.com/react/demos/src/chart/images/' + args.text.toLowerCase() + '-medal.png"')
            .replace('font-size:', 'color:' + (args as any).fill + ';font-weight:bold;font-size:')
            .replace('></span>', '>' + args.text + '</span>');
    }

    public load(args: ILoadedEventArgs): void {
        loadChartTheme(args);
    }

    public loaded(args: ILoadedEventArgs): void {
        let chart: Element = document.getElementById('legendTemplate');
        chart.setAttribute('title', '');
    };
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<ChartLegendTemplate />);