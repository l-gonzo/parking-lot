import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartAnalytics from '@mescius/wijmo.react.chart.analytics';
import './app.css';
function App() {
    const styles = useRef({
        safetyMargin: { fill: "lightgreen", strokeWidth: 0 },
        salesRevenue: { stroke: "rgba(127,42,250,1)", strokeWidth: 3 },
        fixedCost: { stroke: "grey", strokeWidth: 3 },
        totalCost: { stroke: "red", strokeWidth: 3 },
        variableCost: { stroke: "black", strokeWidth: 3 },
        marginalProfit: { stroke: "green", strokeWidth: 3 },
        breakEven: { stroke: "rgba(69,171,235,1)", strokeWidth: 3 }
    });
    const [state, setState] = useState({
        safetyMargin: true,
        salesRevenue: true,
        totalCost: true,
        fixedCost: true,
        variableCost: true,
        marginalProfit: true,
        breakEven: true,
        appliedStyles: Object.assign({}, styles.current)
    });
    const onChange = (event) => {
        const target = event.target;
        const key = target.id;
        const checked = target.checked;
        let appliedStyles = state.appliedStyles;
        for (let k in appliedStyles) {
            if (k == key) {
                appliedStyles[k] = checked ? Object.assign({}, styles.current[k]) : null;
            }
        }
        setState((state) => (Object.assign(Object.assign({}, state), {
            [key]: checked,
            appliedStyles: Object.assign({}, appliedStyles)
        })));
    };
    return (<div className="container-fluid">
      <div className="row">
        <label htmlFor="safetyMargin">Safety Margin:</label>
        <input id="safetyMargin" type="checkbox" checked={state.safetyMargin} onChange={onChange}/>
        <label htmlFor="salesRevenue">Sales Revenue:</label>
        <input id="salesRevenue" type="checkbox" checked={state.salesRevenue} onChange={onChange}/>
      </div>
      <div className="row">
        <label htmlFor="totalCost">Total Cost:</label>
        <input id="totalCost" type="checkbox" checked={state.totalCost} onChange={onChange}/>
        <label htmlFor="fixedCost">Fixed Cost:</label>
        <input id="fixedCost" type="checkbox" checked={state.fixedCost} onChange={onChange}/>
        <label htmlFor="variableCost">Variable Cost:</label>
        <input id="variableCost" type="checkbox" checked={state.variableCost} onChange={onChange}/>
      </div>
      <div className="row">
        <label htmlFor="marginalProfit">Marginal Profit:</label>
        <input id="marginalProfit" type="checkbox" checked={state.marginalProfit} onChange={onChange}/>
        <label htmlFor="breakEven">Break Even:</label>
        <input id="breakEven" type="checkbox" checked={state.breakEven} onChange={onChange}/>
      </div>
      <wjChart.FlexChart>
        <wjChartAnalytics.FlexChartBreakEven salesPrice={120} variableCost={20} fixedCost={1000000} style={{ fill: 'rgba(127,42,250,0.5)', strokeWidth: 0 }} altStyle={{ fill: 'rgba(255,0,0,0.5)', strokeWidth: 0 }} styles={state.appliedStyles}/>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
