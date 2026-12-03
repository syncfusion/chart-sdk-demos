import { createRoot } from 'react-dom/client';
/**
 * Sample for Doughnut chart
 */
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { updateSampleSection } from './sample-base';
import { AccumulationChartComponent, AccumulationSeriesCollectionDirective, AccumulationSeriesDirective, PieSeries, IAccLoadedEventArgs, AccumulationDataLabel, Inject, AccumulationAnnotation, AccumulationLegend, AccumulationTooltip } from '@syncfusion/ej2-react-charts';
import { loadAccumulationChartTheme } from '../theme-color';
import { Browser } from '@syncfusion/ej2-base';

export let GradientDonutData: any[] = [
    { Country: "Austria", Share: 38.03, DataLabelMappingName: "Austria: 38.03%" },
    { Country: "Belgium", Share: 33.7, DataLabelMappingName: "Belgium: 33.7%" },
    { Country: "Germany", Share: 31.27, DataLabelMappingName: "Germany: 31.27%" },
    { Country: "The Netherlands", Share: 29.71, DataLabelMappingName: "The Netherlands: 29.71%" },
    { Country: "Lithuania", Share: 27.72, DataLabelMappingName: "Lithuania: 27.72%" },
    { Country: "Czechia", Share: 27.37, DataLabelMappingName: "Czechia: 27.37%" },
    { Country: "Poland", Share: 22.1, DataLabelMappingName: "Poland: 22.1%" },
    { Country: "Ireland", Share: 18.87, DataLabelMappingName: "Ireland: 18.87%" },
    { Country: "Croatia", Share: 14.88, DataLabelMappingName: "Croatia: 14.88%" }
];

const baseColors = ['#39B9E6', '#2E79CF', '#4960CF', '#5E47C6', '#8A44C9', '#C24F86', '#D8584E', '#E07245', '#F09A4A'];

const AccumulationDoughnut = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])

    const load = (args: IAccLoadedEventArgs): void => {
        loadAccumulationChartTheme(args);
    };
    const onChartLoad = (args: IAccLoadedEventArgs): void => {
            document.getElementById('container').setAttribute('title', '');
    };
    const pointRender = (args: any): void => {
        const idx = args.point.index;
        const base = baseColors[idx % baseColors.length];
        args.radialGradient = {
            cx: 0.5, cy: 0.5, fx: 0.5, fy: 0.5, r: 0.6,
            gradientColorStop: [
                { offset: 0, color: base, opacity: 1, brighten: 0.2, lighten: 0 },
                { offset: 45, color: base, opacity: 1, brighten: 0.1, lighten: 0 },
                { offset: 70, color: base, opacity: 1, brighten: 0, lighten: 0 },
                { offset: 85, color: base, opacity: 1, brighten: -0.1, lighten: 0 },
                { offset: 100, color: base, opacity: 1, brighten: -0.2, lighten: 0 }
            ]
        };
    };

    const legendRender = (args: any): void => {
        const country = args.text;
        const dataPoint = GradientDonutData.find(d => d.Country === country);
        if (dataPoint) { args.text = dataPoint.DataLabelMappingName; }
    };
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <AccumulationChartComponent id="container" load={load.bind(this)}
                    loaded={onChartLoad.bind(this)}
                    tooltip={{ enable: true, header: '', format: '${point.x} : <b>${point.y}%</b>' }}
                    legendSettings={{ visible: true, position: 'Right' }}
                    title='Share of E-commerce Orders by Country - 2025'
                    subTitle='Source: Data provided by Eurostat European Statistics'
                    titleStyle={{ position: 'Custom', x: Browser.isDevice ? 120 : 370, y: 15 }}
                    enableSmartLabels={true}
                    pointRender={pointRender}
                    legendRender={legendRender}>
                    <Inject services={[PieSeries, AccumulationDataLabel, AccumulationAnnotation, AccumulationLegend, AccumulationTooltip]} />
                    <AccumulationSeriesCollectionDirective>
                        <AccumulationSeriesDirective dataSource={GradientDonutData} xName='Country' yName='Share'
                            type='Pie' innerRadius='65%' radius='70%' name='Share by country'
                            dataLabel={{
                                visible: true, name: 'DataLabelMappingName', position: 'Outside',
                                connectorStyle: { length: '10px' }, font: { size: '12px' }
                            }}
                            legendShape='Rectangle' />
                    </AccumulationSeriesCollectionDirective>
                </AccumulationChartComponent>
            </div>
        </div>
    )
}
export default AccumulationDoughnut;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<AccumulationDoughnut />);