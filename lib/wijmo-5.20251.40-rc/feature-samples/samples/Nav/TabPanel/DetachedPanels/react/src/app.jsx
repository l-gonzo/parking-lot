import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import { TabPanel, Tab } from '@mescius/wijmo.react.nav';
import './app.css';
function App() {
    const [selectedTabContent, setSelectedTabContent] = useState('');
    const tabPanelRef = useRef(null);
    const selectedIndexChanged = (sender) => {
        if (sender.selectedTab) {
            setSelectedTabContent(`Content for tab <b>${sender.selectedTab.header.textContent}</b>...`);
        }
    };
    const handleInitialized = (tabPanel) => {
        tabPanel.selectedIndex = 1;
    };
    return (<div>
    <TabPanel ref={tabPanelRef} selectedIndexChanged={selectedIndexChanged} initialized={handleInitialized}>
        <Tab>
          <a>Africa</a>
          <div>
          </div>
        </Tab>
        <Tab>
          <a>America</a>
          <div>
          </div>
        </Tab>
        <Tab>
          <a>Asia</a>
          <div>
          </div>
        </Tab>
        <Tab>
          <a>Europe</a>
          <div>
          </div>
        </Tab>
        <Tab>
          <a>Oceania</a>
          <div>
          </div>
        </Tab>
      </TabPanel>
      <div className="panel panel-success">
        <div className="panel-heading">
          <h3 id="detachedContent" className="panel-title" dangerouslySetInnerHTML={{ __html: selectedTabContent }}></h3>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
