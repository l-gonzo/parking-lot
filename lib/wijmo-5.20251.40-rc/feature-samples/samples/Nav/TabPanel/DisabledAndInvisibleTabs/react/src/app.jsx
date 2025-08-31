import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import { TabPanel, Tab } from '@mescius/wijmo.react.nav';
import './app.css';
function App() {
    const [isDisabled, setIsDisabled] = useState(true);
    const [isVisible, setIsVisible] = useState(true);
    const isDisabledChanged = (event) => {
        setIsDisabled(event.target.checked || false);
    };
    const isVisibleChanged = (event) => {
        setIsVisible(event.target.checked || false);
    };
    const initTabPanel = (ctl) => {
        ctl.selectedIndex = 1;
    };
    return (<div>
      <TabPanel initialized={initTabPanel}>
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
        <Tab isDisabled={isDisabled}>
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
        <Tab isVisible={isVisible}>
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
        <label htmlFor="disableEurope">Disable Europe</label>
        <input id="disableEurope" type="checkbox" checked={isDisabled} onChange={isDisabledChanged}/>
      </div>
      <div>
        <label htmlFor="showOceania">Show Oceania</label>
        <input id="showOceania" type="checkbox" checked={isVisible} onChange={isVisibleChanged}/>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
