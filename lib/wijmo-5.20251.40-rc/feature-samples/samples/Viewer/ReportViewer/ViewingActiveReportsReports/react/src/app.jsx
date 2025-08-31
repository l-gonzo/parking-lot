import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import * as wjViewer from '@mescius/wijmo.react.viewer';
import './app.css';
import { categories } from './data';
function App() {
    const [pathname, setPathname] = useState(categories[4].reports[0].pathname);
    const handleFilePathChange = (event) => {
        setPathname(event.target.value);
    };
    return (<div className="container-fluid">
      <div className="row report-names">
        <label>
          Selected ActiveReports Report:
          <select id="reports" className="combobox" value={pathname} onChange={handleFilePathChange}>
            {categories.map((category) => (<optgroup key={category.name} label={category.name}>
                {category.reports.map((report) => (<option key={report.pathname} value={report.pathname}>
                    {report.name}
                  </option>))}
              </optgroup>))}
          </select>
        </label>
      </div>
      <wjViewer.ReportViewer filePath={pathname} serviceUrl="https://ardemos.grapecity.com/AR12-ReportsGallery/ActiveReports.ReportService.asmx"/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
