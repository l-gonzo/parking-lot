import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjCore from '@mescius/wijmo';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { data } from './data';
function App() {
    const [lmVisible, setLmVisible] = useState(false);
    const [lines, setLines] = useState('Both');
    const [interaction, setInteraction] = useState('Move');
    const linesData = useRef(['None', 'Vertical', 'Horizontal', 'Both']);
    const interactionData = useRef(['None', 'Move', 'Drag']);
    const initializeChart = useEvent((flex) => {
        // show the marker when the mouse is over the chart
        flex.addEventListener(flex.hostElement, 'mouseenter', () => {
            setLmVisible(true);
        });
        flex.addEventListener(flex.hostElement, 'mouseleave', () => {
            setLmVisible(false);
        });
    });
    const lineChanged = (flex) => {
        setLines(flex.selectedValue);
    };
    const interactionChanged = (flex) => {
        setInteraction(flex.selectedValue);
    };
    const markerContent = (ht) => {
        return ht.item
            ? wjCore.format('The value on <b>{date:MMM d, yyyy}</b><br/>is <b>{value:c}</b>', ht.item)
            : 'No items here...';
    };
    return (<div className="container-fluid">
      <div className="form-group">
        <label htmlFor="lines">Lines: </label>
        <wjInput.ComboBox itemsSource={linesData.current} selectedValue={lines} textChanged={lineChanged}/>
        <br />
        <label htmlFor="interaction">Interaction: </label>
        <wjInput.ComboBox itemsSource={interactionData.current} selectedValue={interaction} textChanged={interactionChanged}/>
        <wjChart.FlexChart chartType="Line" bindingX="date" itemsSource={data} initialized={initializeChart}>
          <wjChart.FlexChartLegend position="None"/>
          <wjChart.FlexChartSeries binding="value" name="Value" tooltipContent=""/>
          <wjChart.FlexChartAxis wjProperty="axisY" majorGrid={false}/>
          <wjChart.FlexChartLineMarker lines={lines} interaction={interaction} isVisible={lmVisible} content={markerContent}/>
        </wjChart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
