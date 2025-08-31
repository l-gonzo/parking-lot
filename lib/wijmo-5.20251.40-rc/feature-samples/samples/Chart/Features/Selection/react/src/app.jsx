import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { data, palette } from './data';
function App() {
    const [selectionMode, setSelectionMode] = useState('Point');
    const selectionModeChanged = useEvent((menu) => {
        if (!menu.selectedValue) {
            return;
        }
        setSelectionMode(menu.selectedValue);
    });
    return (<div className="container-fluid">
      <div className="form-group">
        <wjInput.Menu value={selectionMode} header='Selection Mode' itemClicked={selectionModeChanged}>
          <wjInput.MenuItem value="Point">Point</wjInput.MenuItem>
          <wjInput.MenuItem value="Series">Series</wjInput.MenuItem>
          <wjInput.MenuItem value="None">None</wjInput.MenuItem>
        </wjInput.Menu>

        <wjChart.FlexChart header="Country GDP" bindingX="country" selectionMode={selectionMode} itemsSource={data} palette={palette}>
          <wjChart.FlexChartLegend position="Bottom"/>
          <wjChart.FlexChartSeries binding="2014" name="2014"/>
          <wjChart.FlexChartSeries binding="2015" name="2015"/>
          <wjChart.FlexChartSeries binding="2016" name="2016"/>
        </wjChart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
