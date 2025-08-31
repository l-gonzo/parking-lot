import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import { TabPanel, Tab } from '@mescius/wijmo.react.nav';
import './app.css';
function App() {
    const [autoSwitch, setAutoSwitch] = useState(true);
    const autoSwitchChanged = (event) => {
        setAutoSwitch(event.target.checked);
    };
    const initTabPanel = (ctl) => {
        ctl.selectedIndex = 1;
    };
    return (<div>
      <TabPanel autoSwitch={autoSwitch} initialized={initTabPanel}>
        <Tab>
          <a>Africa</a>
          <div>
            <ul>
              <li>Algeria</li>
              <li>Angola</li>
              <li>Benin</li>
              <li>Botswana</li>
            </ul>
          </div>
        </Tab>
        <Tab>
          <a>America</a>
          <div>
            <ul>
              <li>Canada</li>
              <li>Chile</li>
              <li>Mexico</li>
              <li>United States</li>
            </ul>
          </div>
        </Tab>
        <Tab>
          <a>Asia</a>
          <div>
            <ul>
              <li>China</li>
              <li>Korea</li>
              <li>India</li>
              <li>Japan</li>
            </ul>
          </div>
        </Tab>
        <Tab>
          <a>Europe</a>
          <div>
            <ul>
              <li>Austria</li>
              <li>England</li>
              <li>France</li>
              <li>Germany</li>
              <li>Netherlands</li>
              <li>Switzerland</li>
            </ul>
          </div>
        </Tab>
        <Tab>
          <a>Oceania</a>
          <div>
            <ul>
              <li>Australia</li>
              <li>Fiji</li>
              <li>New Zealand</li>
              <li>Samoa</li>
            </ul>
          </div>
        </Tab>
      </TabPanel>
      <div>
        <label htmlFor="autoSwitch">autoSwitch</label>
        <input id="autoSwitch" type="checkbox" checked={autoSwitch} onChange={autoSwitchChanged}/>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
