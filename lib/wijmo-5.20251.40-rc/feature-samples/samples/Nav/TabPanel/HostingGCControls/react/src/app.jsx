import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { TabPanel, Tab } from '@mescius/wijmo.react.nav';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import { FlexChart, FlexChartSeries } from '@mescius/wijmo.react.chart';
import { RadialGauge, LinearGauge } from '@mescius/wijmo.react.gauge';
import './app.css';
import { data } from './data';
function App() {
    return (<div>
      <TabPanel>
        <Tab>
          <a>FlexGrid</a>
          <div>
            <FlexGrid itemsSource={data}/>
          </div>
        </Tab>
        <Tab>
          <a>FlexChart</a>
          <div>
            <FlexChart itemsSource={data} bindingX="country">
              <FlexChartSeries name="Sales" binding="sales"/>
              <FlexChartSeries name="Expenses" binding="expenses"/>
              <FlexChartSeries name="Downloads" binding="downloads"/>
            </FlexChart>
          </div>
        </Tab>
        <Tab>
          <a>Gauges</a>
          <div style={{ overflow: 'hidden' }}>
            <RadialGauge style={{ display: 'block' }} value={75} min={0} isReadOnly={false} max={100}/>
            <LinearGauge style={{ display: 'block' }} value={75} min={0} isReadOnly={false} max={100}/>
          </div>
        </Tab>
      </TabPanel>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
