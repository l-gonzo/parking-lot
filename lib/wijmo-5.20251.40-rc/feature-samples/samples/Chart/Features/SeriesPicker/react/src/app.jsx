import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import { isNumber, toHeaderCase, showPopup, hidePopup } from '@mescius/wijmo';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjInput from '@mescius/wijmo.react.input';
import { Series, SeriesVisibility } from '@mescius/wijmo.chart';
import './app.css';
import { data, palette } from './data';
function App() {
    const [lbData, setLbData] = useState(null);
    const theChartRef = useRef(null);
    const theSeriesPickerRef = useRef(null);
    const initializeChart = useEvent((flex) => {
        theChartRef.current = flex;
        // auto-generate series
        let item = data[0];
        for (let k in item) {
            if (isNumber(item[k])) {
                let series = new Series();
                series.binding = k;
                series.name = toHeaderCase(k);
                series['visible'] = true; // add 'visible' property for binding
                theChartRef.current.series.push(series);
            }
        }
        setLbData(flex.series);
    });
    const initializeLB = useEvent((flex) => {
        theSeriesPickerRef.current = flex;
    });
    const pickerClick = useEvent((e) => {
        showPopup(theSeriesPickerRef.current.hostElement, e.target, false, true, false);
        theSeriesPickerRef.current.focus();
        e.preventDefault();
    });
    const lostFocus = useEvent(() => {
        hidePopup(theSeriesPickerRef.current.hostElement);
    });
    const checkedItemsChanged = useEvent((s) => {
        // map extra 'visible' property to 'Series.visibility' values
        theChartRef.current.series.forEach((series) => {
            series.visibility = s.checkedItems.indexOf(series) > -1
                ? SeriesVisibility.Visible
                : SeriesVisibility.Hidden;
        });
    });
    return (<div className="container-fluid">
      <div className="form-group">
        <div style={{ position: 'relative' }}>
          <wjChart.FlexChart itemsSource={data} bindingX="country" palette={palette} initialized={initializeChart}/>
          <div id="pickerButton" onClick={pickerClick}>
            <span className="column-picker-icon glyphicon glyphicon-cog"></span>
          </div>
        </div>
        <div style={{ display: 'none' }}>
          <wjInput.ListBox initialized={initializeLB} itemsSource={lbData} checkedMemberPath="visible" displayMemberPath="name" lostFocus={lostFocus} checkedItemsChanged={checkedItemsChanged}/>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
