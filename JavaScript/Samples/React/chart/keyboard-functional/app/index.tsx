import { createRoot } from 'react-dom/client';
/**
 * Sample for RangeColumn series
 */
import * as React from "react";
import { useEffect, useRef } from "react";
import * as ReactDOM from "react-dom";
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, StripLine, ColumnSeries, Category, ILegendClickEventArgs, Zoom, Selection, DataLabel, Tooltip, ILoadedEventArgs, Legend, ChartTheme } from '@syncfusion/ej2-react-charts';
import { updateSampleSection } from './sample-base';
import { Browser, EmitType } from '@syncfusion/ej2-base';
import { loadChartTheme, keyBootstrap4Colors, keyBootstrapdarkColors, keyFabricDark, pointBootstrap5Colors, pointBootstrap5DarkColors, pointBootstrapColors, pointFabricColors, pointFluent2Colors, pointFluent2HighContrastColors, pointFluentColors, pointFluentDarkColors, pointHighContrastColors, pointMaterial3Colors, pointMaterial3DarkColors, pointMaterialColors, pointMaterialDarkColors, pointTailwind3Colors, pointTailwind3DarkColors, pointTailwindColors, pointTailwindDarkColors } from '../theme-color';


const SAMPLE_CSS = `
    .control-fluid {
        padding: 0px !important;
    }`;
const KeyboardNavigation = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    let chartInstance = useRef<ChartComponent>(null);
    let data: any[] = [
        { xValue: "Jan 15", yValue: 10 },
        { xValue: "Jan 31", yValue: 15 },
        { xValue: "Feb 15", yValue: 15 },
        { xValue: "Feb 28", yValue: 20 },
        { xValue: "March 15", yValue: 20 },
        { xValue: "March 31", yValue: 25 },
        { xValue: "March", yValue: null }
    ];
    let data1: any[] = [
        { xValue: "Apr 15", yValue: 36 },
        { xValue: "Apr 30", yValue: 48 },
        { xValue: "May 15", yValue: 43 },
        { xValue: "May 31", yValue: 59 },
        { xValue: "Jun 15", yValue: 35 },
        { xValue: "Jun 30", yValue: 50 },
        { xValue: "Jun", yValue: null }
    ];
    let data2: any[] = [
        { xValue: "Jul 15", yValue: 30 },
        { xValue: "Jul 31", yValue: 45 },
        { xValue: "Aug 15", yValue: 30 },
        { xValue: "Aug 31", yValue: 55 },
        { xValue: "Sep 15", yValue: 57 },
        { xValue: "Sep 30", yValue: 60 },
        { xValue: "Sep", yValue: null }
    ];
    let data3: any[] = [
        { xValue: "Oct 15", yValue: 60 },
        { xValue: "Oct 31", yValue: 70 },
        { xValue: "Nov 15", yValue: 70 },
        { xValue: "Nov 30", yValue: 70 },
        { xValue: "Dec 15", yValue: 90 },
        { xValue: "Dec 31", yValue: 100 }
    ];
    let FontColor: string = "#353535";
    let seriesIndex: number = 0;
    let Segments: any = [[0, 5], [7, 12], [14, 19], [21, 26]];
    const legendClick = (args: ILegendClickEventArgs): void => {
        seriesIndex = 0;
        getStriplineValues(args.series.name);
    }
    const getStriplineValues = (legendClickedName): void => {
        let chart: any = chartInstance.current;
        for (var i = 0; i < chart.series.length; i++) {
            var name = chart.series[i].name;
            var visible = name === legendClickedName ? !chart.series[i].visible : chart.series[i].visible;
            if (seriesIndex > 3) {
                seriesIndex = 0;
            }
            if (name == "Quarter 1") {
                chart.primaryYAxis.stripLines[0].visible = chart.primaryYAxis.stripLines[1].visible = visible;
                if (chart.primaryYAxis.stripLines[0].visible) {
                    chart.primaryYAxis.stripLines[0].segmentStart = chart.primaryYAxis.stripLines[1].segmentStart = Segments[seriesIndex][0];
                    chart.primaryYAxis.stripLines[0].segmentEnd = chart.primaryYAxis.stripLines[1].segmentEnd = Segments[seriesIndex][1];
                    seriesIndex++;
                }
            }
            else if (name == "Quarter 2") {
                chart.primaryYAxis.stripLines[2].visible = chart.primaryYAxis.stripLines[3].visible = visible;
                if (chart.primaryYAxis.stripLines[2].visible) {
                    chart.primaryYAxis.stripLines[2].segmentStart = chart.primaryYAxis.stripLines[3].segmentStart = Segments[seriesIndex][0];
                    chart.primaryYAxis.stripLines[2].segmentEnd = chart.primaryYAxis.stripLines[3].segmentEnd = Segments[seriesIndex][1];
                    seriesIndex++;
                }
            }
            else if (name == "Quarter 3") {
                chart.primaryYAxis.stripLines[4].visible = chart.primaryYAxis.stripLines[5].visible = visible;
                if (chart.primaryYAxis.stripLines[4].visible) {
                    chart.primaryYAxis.stripLines[4].segmentStart = chart.primaryYAxis.stripLines[5].segmentStart = Segments[seriesIndex][0];
                    chart.primaryYAxis.stripLines[4].segmentEnd = chart.primaryYAxis.stripLines[5].segmentEnd = Segments[seriesIndex][1];
                    seriesIndex++;
                }
            }
            else {
                chart.primaryYAxis.stripLines[6].visible = chart.primaryYAxis.stripLines[7].visible = visible;
                if (chart.primaryYAxis.stripLines[6].visible) {
                    chart.primaryYAxis.stripLines[6].segmentStart = chart.primaryYAxis.stripLines[7].segmentStart = Segments[seriesIndex][0];
                    chart.primaryYAxis.stripLines[6].segmentEnd = chart.primaryYAxis.stripLines[7].segmentEnd = Segments[seriesIndex][1];
                    seriesIndex++;
                }
            }
        }
        chart.refresh();
    };

    const loaded = (args: ILoadedEventArgs): void => {
        let chart: Element = document.getElementById('keyboard_charts');
        chart.setAttribute('title', '');
    };

    const load = (args: ILoadedEventArgs): void => {
        loadChartTheme(args);
        FontColor = args.chart.theme.indexOf("Dark") > -1 || args.chart.theme.indexOf("HighContrast") > -1 ? "#F3F2F1" : "#353535";
        let FillColors: string[];
        if (args.chart.theme === 'MaterialDark') {
          
            FillColors = pointMaterialDarkColors;
            FontColor = "#FFFFFF";
        }
        else if (args.chart.theme === 'Material') {
           
            FillColors = pointMaterialColors;
            FontColor = "#000000";
        }
        else if (args.chart.theme === "Fabric" ) {
            
            FillColors = pointFabricColors;
            FontColor = "#000000";
        }
        else if (args.chart.theme=== 'FabricDark') {
           
            FillColors = keyFabricDark;
            FontColor = "#FFFFFF";
        }
        else if (args.chart.theme === 'Bootstrap5Dark') {
            FillColors = pointBootstrap5DarkColors;
            FontColor = "#FFFFFF";
        }
        else if (args.chart.theme === 'Bootstrap4') {
        
            FillColors = keyBootstrap4Colors;
            FontColor = "#000000";
        }
        else if (args.chart.theme === 'Bootstrap5') {
            
            FillColors = pointBootstrap5Colors;
            FontColor = "#000000";
        }
        else if (args.chart.theme === "Bootstrap") {
          
            FillColors = pointBootstrapColors;
            FontColor = "#000000";
        }
        else if (args.chart.theme === 'BootstrapDark'){
            
            FillColors = keyBootstrapdarkColors;
            FontColor = "#FFFFFF";
        }
        else if (args.chart.theme === 'TailwindDark') {
      
            FillColors = pointTailwindDarkColors;
            FontColor = "#FFFFFF";
        }
        else if (args.chart.theme === 'Tailwind') {
         
            FillColors = pointTailwindColors;
            FontColor = "#000000";
        }
        else if (args.chart.theme==="HighContrast") {
           
            FillColors = pointHighContrastColors;
            FontColor = "#FFFFFF";
        }
        else if (args.chart.theme === 'Fluent') {
          
            FillColors = pointFluentColors;
            FontColor = '#000000'
        }
        else if (args.chart.theme === 'FluentDark') {
           
            FillColors = pointFluentDarkColors;
             FontColor = "#FFFFFF";
        }
        else if (args.chart.theme === 'Material3') {
       
            FillColors = pointMaterial3Colors;
             FontColor = "#000000";
        }
        else if (args.chart.theme === 'Material3Dark') {
          
            FillColors = pointMaterial3DarkColors;
             FontColor = "#FFFFFF";
        }
        else if (args.chart.theme === 'Fluent2') {
         
            FillColors = pointFluent2Colors;
            FontColor = "#000000";
        }
        else if (args.chart.theme === 'Fluent2HighContrast' || args.chart.theme === 'Fluent2Dark') {
          
            FillColors = pointFluent2HighContrastColors;
            FontColor = "#FFFFFF";
        } else if (args.chart.theme === 'Tailwind3Dark') {
    
            FillColors = pointTailwind3DarkColors;
            FontColor = "#FFFFFF";
        }
        else if (args.chart.theme === 'Tailwind3') {
            
            FillColors = pointTailwind3Colors;
            FontColor = "#000000";
        }
        else {
          
            FillColors = pointFluentColors;
            FontColor = "#FFFFFF";
        }
        args.chart.primaryYAxis.stripLines[0].color = FillColors[0 % 10];
        args.chart.primaryYAxis.stripLines[2].color = FillColors[1 % 10];
        args.chart.primaryYAxis.stripLines[4].color = FillColors[2 % 10];
        args.chart.primaryYAxis.stripLines[6].color = FillColors[3 % 10];
        args.chart.primaryYAxis.stripLines[1].textStyle.color = FontColor;
        args.chart.primaryYAxis.stripLines[3].textStyle.color = FontColor;
        args.chart.primaryYAxis.stripLines[5].textStyle.color = FontColor;
        args.chart.primaryYAxis.stripLines[7].textStyle.color = FontColor;
    };
    return (
        <div className='control-pane'>
            <style>{SAMPLE_CSS}</style>
            <div className='control-section'>
                <ChartComponent id='keyboard_charts' ref={chartInstance} style={{ textAlign: "center" }} selectionMode='Point' selectionPattern='DiagonalForward' enableSideBySidePlacement={false} enableAnimation={false} legendClick={legendClick.bind(this)} load={load.bind(this)} loaded={loaded.bind(this)} primaryXAxis={{ valueType: 'Category', majorGridLines: { width: 0 }, labelStyle: { size: "0px" }, majorTickLines: { width: 0 } }} primaryYAxis={{ maximum: 120, title: "Sales in Percentage", labelFormat: "{value}%", lineStyle: { width: 0 }, majorTickLines: { width: 0 }, stripLines: [{ isSegmented: true, start: 33, end: 35.5, visible: true, segmentStart: 0, segmentEnd: 5 }, { isSegmented: true, start: 39, end: 39.2, visible: true, text: "Jan - Mar", color: "transparent", segmentStart: 0, segmentEnd: 5 }, { isSegmented: true, start: 65, end: 67.5, visible: true, segmentStart: 7, segmentEnd: 12 }, { isSegmented: true, start: 70, end: 70.2, visible: true, text: "Apr - Jun", segmentStart: 7, segmentEnd: 12, color: "transparent" }, { isSegmented: true, start: 65, end: 67.5, visible: true, segmentStart: 14, segmentEnd: 19 }, { isSegmented: true, start: 70, end: 70.2, visible: true, text: "Jul - Sep", segmentStart: 14, segmentEnd: 19, color: "transparent" }, { isSegmented: true, start: 104, end: 106.5, visible: true, segmentStart: 21, segmentEnd: 26 }, { isSegmented: true, start: 109, end: 109.2, visible: true, text: "Oct - Dec", segmentStart: 21, segmentEnd: 26, color: "transparent" } ] }} zoomSettings={{ enableSelectionZooming: true }} title="Quarterly Sales Chart" chartArea={{ border: { width: 0 }, margin: { bottom: 12 } }} width={Browser.isDevice ? '100%' : '75%'} tooltip={{ enable: true }}>
                    <Inject services={[ColumnSeries, Selection, StripLine, DataLabel, Tooltip, Zoom, Category, Legend]} />
                    <SeriesCollectionDirective>
                        <SeriesDirective dataSource={data} name='Quarter 1' xName='xValue' yName='yValue' type='Column' />
                        <SeriesDirective dataSource={data1} name='Quarter 2' xName='xValue' yName='yValue' type='Column' />
                        <SeriesDirective dataSource={data2} name='Quarter 3' xName='xValue' yName='yValue' type='Column' />
                        <SeriesDirective dataSource={data3} name='Quarter 4' xName='xValue' yName='yValue' type='Column' />
                    </SeriesCollectionDirective>
                </ChartComponent>
            </div>
        </div>
    )
}
export default KeyboardNavigation;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<KeyboardNavigation />);