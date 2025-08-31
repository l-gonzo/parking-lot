import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import { FlexMap, GeoMapLayer, GeoGridLayer, ScatterMapLayer } from '@mescius/wijmo.react.chart.map';
import './app.css';
function App() {
    const zoomTo = useEvent((layer) => {
        layer.map.zoomTo(layer.getGeoBBox());
    });
    return (<div className="container-fluid">
      <FlexMap header="Airport Map" tooltipContent='&#9992; <b>{iata_code}</b><br>{name}'>
        <GeoMapLayer url="data/land.json" style={{ fill: 'rgba(200,200,200,1)' }}/>
        <ScatterMapLayer url="data/airports.json" style={{ fill: 'rgba(10,10,10,1)' }} binding="coordinates" itemsSourceChanged={zoomTo}/>
        <GeoGridLayer />
      </FlexMap>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
