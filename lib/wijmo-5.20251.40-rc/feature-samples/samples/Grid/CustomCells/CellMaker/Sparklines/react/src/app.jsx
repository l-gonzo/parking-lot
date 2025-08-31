import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { CellMaker, SparklineType, SparklineMarkers } from '@mescius/wijmo.grid.cellmaker';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import './app.css';
import { getData, getCountries } from './data';
const countries = getCountries();
const data = getData(1000);
function App() {
    return (<div className="container-fluid">
      <FlexGrid showMarquee={true} selectionMode="MultiRange" autoGenerateColumns={false} itemsSource={data}>
        <FlexGridColumn binding="id" header="ID" isReadOnly={true} width={80}/>
        <FlexGridColumn binding="country" header="Country" dataMap={countries}/>
        <FlexGridColumn binding="history" header="Sparklines: Line" width={175} cellTemplate={CellMaker.makeSparkline({
            //maxPoints: 5,
            markers: SparklineMarkers.High | SparklineMarkers.Low,
            label: '${item.country} sales history line chart',
        })}/>
        <FlexGridColumn binding="history" header="Sparklines: Column" width={175} cellTemplate={CellMaker.makeSparkline({
            //maxPoints: 5,
            type: SparklineType.Column,
            markers: SparklineMarkers.High | SparklineMarkers.Low,
            label: '${item.country} sales history column chart'
        })}/>
        <FlexGridColumn binding="history" header="Sparklines: WinLoss" width={175} cellTemplate={CellMaker.makeSparkline({
            //maxPoints: 5,
            type: SparklineType.WinLoss,
            markers: SparklineMarkers.Negative,
            label: '${item.country} sales history win/loss chart'
        })}/>
      </FlexGrid>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
