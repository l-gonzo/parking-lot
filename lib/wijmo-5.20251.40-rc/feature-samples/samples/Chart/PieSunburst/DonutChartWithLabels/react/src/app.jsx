import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjChart from '@mescius/wijmo.react.chart';
import { data, palette } from './data';
function App() {
    const getLabelContent = useEvent((ht) => {
        const sum = data.map(c => c.sales).reduce((sum, cur) => sum + cur);
        return wijmo.format('{name} {val:p2}', { name: ht.name, val: ht.value / sum });
    });
    return (<div className="container-fluid">
      <wjChart.FlexPie header="Best-selling Mobile Phones Brands of 2017" bindingName="brand" binding="sales" innerRadius={0.5} itemsSource={data} palette={palette}>
        <wjChart.FlexPieDataLabel position="Outside" content={getLabelContent}/>
      </wjChart.FlexPie>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
