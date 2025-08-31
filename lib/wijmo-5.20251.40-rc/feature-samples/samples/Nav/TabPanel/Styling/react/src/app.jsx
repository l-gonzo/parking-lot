import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useRef, useState } from 'react';
import { TabPanel, Tab } from '@mescius/wijmo.react.nav';
import { ComboBox } from '@mescius/wijmo.react.input';
import * as wjCore from '@mescius/wijmo';
import './app.css';
import useEvent from 'react-use-event-hook';
const tabPositions = ['Left', 'Right', 'Above', 'Below'];
const tabAligns = ['Left', 'Center', 'Right'];
function App() {
    const [isAnimated, setIsAnimated] = useState(true);
    const [customHeaders, setCustomHeaders] = useState(false);
    const tabPanel = useRef(null);
    const host = useRef(null);
    useEffect(() => {
        host.current = (tabPanel.current && tabPanel.current.control.hostElement);
    }, []);
    const positionSelected = useEvent((e) => {
        const selectedIndex = e.selectedIndex;
        tabPositions.forEach((pos, index) => {
            if (host.current) {
                wjCore.toggleClass(host.current, `tabs-${pos.toLowerCase()}`, index == selectedIndex);
            }
        });
    });
    const alignChanged = useEvent((e) => {
        var _a;
        ((_a = host.current) === null || _a === void 0 ? void 0 : _a.querySelector('.wj-tabheaders')).style.textAlign = e.selectedItem;
    });
    const isAnimatedChanged = (e) => {
        setIsAnimated(e.target.checked);
    };
    const customHeadersChanged = (e) => {
        setCustomHeaders(e.target.checked);
        if (host.current) {
            wjCore.toggleClass(host.current, 'custom-headers', e.target.checked);
        }
    };
    return (<div>
      <TabPanel ref={tabPanel} isAnimated={isAnimated}>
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
          <a>
            America
          </a>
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
      <h4>Options</h4>
      <div>
        <label htmlFor="tabPosition">Tab Position</label>
        <ComboBox id="tabPosition" itemsSource={tabPositions} selectedIndexChanged={positionSelected} initialized={(s) => s.selectedIndex = 2}/>
      </div>
      <div>
        <label htmlFor="tabAlign">Tab Alignment</label>
        <ComboBox id="tabAlign" itemsSource={tabAligns} selectedIndexChanged={alignChanged}/>
      </div>
      <div>
        <label htmlFor="isAnimated">isAnimated</label>
        <input id="isAnimated" type="checkbox" checked={isAnimated} onChange={isAnimatedChanged}/>
      </div>
      <div>
        <label htmlFor="customHeaders">Custom Headers</label>
        <input id="customHeaders" type="checkbox" checked={customHeaders} onChange={customHeadersChanged}/>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
