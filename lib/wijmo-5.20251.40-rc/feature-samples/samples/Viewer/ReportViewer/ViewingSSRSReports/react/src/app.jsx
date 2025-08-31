import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import * as wjViewer from '@mescius/wijmo.react.viewer';
import { categories } from './data';
function App() {
    const [filePath, setFilePath] = useState('c1ssrs/AdventureWorks/Company Sales');
    const handleFilePathChange = (event) => {
        setFilePath(event.currentTarget.value);
    };
    return (<div className="container-fluid">
      <div className="row report-names">
        <label>Selected SSRS Report:</label>
        <select id="reports" className="combobox" value={filePath} onChange={handleFilePathChange}>
          {categories.map((cat) => (<optgroup key={cat.name} label={cat.text}>
              {cat.reports.map((rep) => (<option key={rep.reportPath} value={`c1ssrs/${rep.reportPath}`}>
                  {rep.reportTitle}
                </option>))}
            </optgroup>))}
        </select>
      </div>
      <wjViewer.ReportViewer filePath={filePath} serviceUrl="https://developer.mescius.com/componentone/demos/aspnet/c1webapi/latest/api/report"/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
