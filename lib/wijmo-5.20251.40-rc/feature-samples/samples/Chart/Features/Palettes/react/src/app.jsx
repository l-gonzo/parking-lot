import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjInput from '@mescius/wijmo.react.input';
import { Color } from '@mescius/wijmo';
import { Palettes } from '@mescius/wijmo.chart';
import { data, paletteData } from './data';
function App() {
    const [palette, setPalette] = useState(null);
    const selectedIndexChanged = useEvent((s) => {
        setPalette(s.selectedItem.colors);
    });
    const formatItem = useEvent((s, e) => {
        let item = e.data;
        if (item.name && item.colors) {
            // create palette swatch
            let html = '<div style="width:100px;display:inline-block">' + item.name + '</div>';
            item.colors.forEach((clr) => html += `<div style="width:1em;height:1em;display:inline-block;background-color:${clr};"></div>`);
            e.item.innerHTML = html;
        }
    });
    const chartItemFormatter = useEvent((engine, ht, defRender) => {
        const pal = ht.chart.palette ? ht.chart.palette : Palettes.standard;
        engine.fill = pal[ht.pointIndex]; // each bar has own color
        engine.stroke = null;
        defRender();
    });
    const pieItemFormatter = useEvent((engine, ht, defRender) => {
        let clr = new Color(engine.fill);
        clr.a = 1; // use opaque color
        engine.fill = clr.toString();
        engine.stroke = null;
        defRender();
    });
    return (<div className="container-fluid">
      <div className="row">
        <label>Please select a Palette:</label>
        <wjInput.ComboBox itemsSource={paletteData} showGroups={true} displayMemberPath="name" selectedIndexChanged={selectedIndexChanged} formatItem={formatItem}/>
      </div>
      <div className="row">
        <div className="col">
          <wjChart.FlexChart header="Country GDP" footer="2016, in USD billions" tooltipContent="<b>{country}</b><br>{value}" itemsSource={data} bindingX="country" palette={palette} itemFormatter={chartItemFormatter}>
            <wjChart.FlexChartSeries binding="2016"/>
          </wjChart.FlexChart>
        </div>
        <div className="col">
          <wjChart.FlexPie header="Country GDP" footer="2016, in USD billions" itemsSource={data} bindingName="country" binding="2016" palette={palette} itemFormatter={pieItemFormatter}>
          </wjChart.FlexPie>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
