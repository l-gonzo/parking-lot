import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useRef } from 'react';
import { FlexChartLegend } from '@mescius/wijmo.react.chart';
import { FlexMap, GeoMapLayer, ColorScale } from '@mescius/wijmo.react.chart.map';
import { Palettes } from '@mescius/wijmo.chart';
import { httpRequest } from '@mescius/wijmo';
import './app.css';
import useEvent from 'react-use-event-hook';
function App() {
    const dataMap = useRef(new Map());
    const zoomTo = useEvent((layer) => {
        layer.map.zoomTo(layer.getGeoBBox());
    });
    const tooltipContent = useEvent((f) => f.name + ' ' + dataMap.current.get(f.name) + '°F');
    //
    const binding = useEvent((o) => dataMap.current.get(o.properties.name));
    const scale = useEvent((v) => 1 - v);
    useEffect(() => {
        httpRequest('data/temp.json', {
            success: xhr => {
                JSON.parse(xhr.responseText).forEach((el) => dataMap.current.set(el.State, parseFloat(el.AverageTemperature)));
            }
        });
    }, []);
    return (<div className="container-fluid">
      <FlexMap header="Average Temperature By State" tooltipContent={tooltipContent}>
        <GeoMapLayer url="data/US.json" itemsSourceChanged={zoomTo}>
          <ColorScale colors={Palettes.Diverging.RdYlBu} binding={binding} scale={scale} format='n0"°F"'/>
        </GeoMapLayer>
        <FlexChartLegend position="Left"/>
      </FlexMap>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
