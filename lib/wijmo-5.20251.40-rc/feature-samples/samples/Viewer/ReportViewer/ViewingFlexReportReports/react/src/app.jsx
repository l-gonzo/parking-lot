import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import * as wjViewer from '@mescius/wijmo.react.viewer';
import './app.css';
import { categories } from './data';
function App() {
    const [category, setCategory] = useState(categories[6]);
    const [report, setReport] = useState(category.reports[0]);
    const handleReportChange = (event) => {
        const [categoryName, reportName] = event.currentTarget.value.split('/');
        const category = categories.find((category) => category.name === categoryName);
        if (category) {
            const report = category.reports.find((report) => report.name === reportName);
            if (report) {
                setCategory(category);
                setReport(report);
            }
        }
    };
    return (<div className="container-fluid">
      <div className="row report-names">
        <label>Selected FlexReport Report:</label>
        <select id="reports" className="combobox" value={`${category.name}/${report.name}`} onChange={handleReportChange}>
          {categories.map((cat) => (<optgroup key={cat.name} label={cat.title}>
              {cat.reports.map((rep) => (<option key={rep.name} value={`${cat.name}/${rep.name}`}>
                  {rep.title}
                </option>))}
            </optgroup>))}
        </select>
      </div>
      <wjViewer.ReportViewer filePath={`ReportsRoot/${category.name}/${report.filename}`} reportName={report.name} paginated={true} serviceUrl="https://developer.mescius.com/componentone/demos/aspnet/c1webapi/latest/api/report"/>
    </div>);
}
;
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
