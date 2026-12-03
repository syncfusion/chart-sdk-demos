import { createRoot } from 'react-dom/client';
/**
 * Sample for Light Weight Range Navigator
 */
import * as React from "react";
import * as ReactDOM from "react-dom";
import {
    RangeNavigatorComponent, ChartTheme, DateTime, Inject, IChangedEventArgs, IRangeLoadedEventArgs
} from '@syncfusion/ej2-react-charts';
import { Browser } from '@syncfusion/ej2-base';
import { GetDateTimeData } from '../data-service';
import { updateSampleSection } from './sample-base';
import { loadRangeNavigatorTheme } from '../theme-color';

export let data: Object[] = GetDateTimeData(new Date(2018, 0, 1), new Date(2019, 0, 1));
const SAMPLE_CSS = `
     .control-fluid {
         padding: 0px !important;
     }
     .tableStyle{
        margin-left: auto !important;
        margin-right: auto !important;
        margin-top: 20px !important;
        font-family: Segoe UI;font-weight: 500; font-style:normal; font-size:15px;
     }
     #rangenavigator {
         transform: translate(0, 25%);
     }
     #days {
         font-family: Segoe UI;font-weight: 500; font-style:normal; font-size:15px;
     }
     #working{
         width: 150px;
     }
     #weekend{
         width: 150px;
     }
     #workingcount{
         width: 25px;
     }
     #weekendcount{
         width: 25px;
     }
     #holiday {
         padding-left: 20px;
     }
     `;

function LightWeight() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])


    return (
        <div className='control-pane'>
            <style>
                {SAMPLE_CSS}
            </style>
            <div className='control-section'>
                <div className="row">
                    <div id="days" style={{ textAlign: "center" }}>Calculate the Business and Weekend days in a period</div>
                    <div id="datetime"></div>
                </div>
                <div className="row">
                    <RangeNavigatorComponent id='rangenavigator' style={{ textAlign: "center" }}
                        valueType='DateTime'
                        intervalType='Months'
                        labelFormat='MMM'
                        height='52'
                        navigatorStyleSettings={{
                            thumb: {
                                type: 'Rectangle'
                            },
                        }}
                        load={load.bind(this)}
                        width={Browser.isDevice ? '100%' : '80%'}
                        value={[new Date('2018-06-01'), new Date('2018-07-01')]}
                        dataSource={data} xName='x' yName='y'
                        changed={changed.bind(this)}>
                        <Inject services={[DateTime]} />
                    </RangeNavigatorComponent>
                </div>
                <div className="row">
                    <table className="tableStyle">
                        <tbody><tr>
                            <td id="working1">
                                <table>
                                    <tbody><tr>
                                        <td id="working" >Total Business Days:</td>
                                        <td id="workingcount"></td>
                                    </tr>
                                    </tbody></table>
                            </td>
                            <td id="holiday">
                                <table>
                                    <tbody><tr>
                                        <td id="weekend">Total Weekend Days: </td>
                                        <td id="weekendcount"></td>
                                    </tr>
                                    </tbody></table>
                            </td>
                        </tr>
                        </tbody></table>
                </div>
            </div>
        </div>
    )

    function changed(args: IChangedEventArgs): void {
        let currentDate: Date = new Date(+args.start);
        let workingDaysCount: number = 0;
        let holidaysDaysCount: number = 0;
        while (currentDate <= new Date(+args.end)) {
            if (currentDate.getDay() > 0 && currentDate.getDay() <= 5) {
                workingDaysCount++;
            } else {
                holidaysDaysCount++;
            }
            currentDate.setDate(currentDate.getDate() + 1);
        }
        document.getElementById('workingcount').innerHTML = ' ' + workingDaysCount;
        document.getElementById('weekendcount').innerHTML = ' ' + holidaysDaysCount;
    };

    function load(args: IRangeLoadedEventArgs): void {
       loadRangeNavigatorTheme(args);
    };

}
export default LightWeight;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<LightWeight />);