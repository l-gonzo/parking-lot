import "bootstrap.css";
import "@mescius/wijmo.styles/wijmo.css";
import ReactDOM from "react-dom/client";
import React, { useState } from "react";
import useEvent from 'react-use-event-hook';
import { AxisGroupsDisplay, ChartType, Position } from "@mescius/wijmo.chart";
import * as wjInput from "@mescius/wijmo.react.input";
import * as wjChart from "@mescius/wijmo.react.chart";
import "./app.css";
import { view } from "./data";
function App() {
    const [options, setOptions] = useState({ display: AxisGroupsDisplay.Show });
    const [position, setPosition] = useState(Position.Bottom);
    const [isBar, setIsBar] = useState(false);
    const optionsChanged = useEvent((menu) => {
        setOptions({ display: menu.selectedValue });
    });
    const positionChanged = useEvent((menu) => {
        const position = menu.selectedValue;
        setPosition(position);
        setIsBar(position === Position.Left || position === Position.Right);
    });
    return (<div className="container-fluid">
      <div>
        <wjInput.Menu value={options.display} header="Groups" itemClicked={optionsChanged}>
          <wjInput.MenuItem value={AxisGroupsDisplay.None}>None</wjInput.MenuItem>
          <wjInput.MenuItem value={AxisGroupsDisplay.Show}>Show</wjInput.MenuItem>
          <wjInput.MenuItem value={AxisGroupsDisplay.ShowGrid}>ShowGrid</wjInput.MenuItem>
        </wjInput.Menu>
        <wjInput.Menu value={position} header="Position" itemClicked={positionChanged}>
          <wjInput.MenuItem value={Position.Bottom}>Bottom</wjInput.MenuItem>
          <wjInput.MenuItem value={Position.Top}>Top</wjInput.MenuItem>
          <wjInput.MenuItem value={Position.Left}>Left</wjInput.MenuItem>
          <wjInput.MenuItem value={Position.Right}>Right</wjInput.MenuItem>
        </wjInput.Menu>
      </div>
      <wjChart.FlexChart bindingX="product" itemsSource={view} header="Sales By Category" chartType={isBar ? ChartType.Bar : ChartType.Column}>
        <wjChart.FlexChartLegend position="None"/>
        <wjChart.FlexChartSeries name="Sales" binding="sales"/>
        <wjChart.FlexChartAxis wjProperty="axisX" groupsOptions={options} labelAngle={isBar ? 0 : -90} majorGrid={isBar} position={isBar ? Position.Auto : position}/>
        <wjChart.FlexChartAxis wjProperty="axisY" groupsOptions={options} majorGrid={!isBar} position={isBar ? position : Position.Auto}/>
      </wjChart.FlexChart>
    </div>);
}
setTimeout(() => {
    const container = document.getElementById("app");
    if (container) {
        const root = ReactDOM.createRoot(container);
        root.render(<App />);
    }
}, 100);
