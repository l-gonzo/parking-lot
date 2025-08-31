import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import { format, SortDescription } from "@mescius/wijmo";
import './app.css';
import { data } from './data';
function App() {
    const [selectedItem, setSelectedItem] = useState('');
    const flexRef = useRef(null);
    const flexInitialized = useEvent((flexgrid) => {
        flexRef.current = flexgrid;
        // sort the data by country
        let sd = new SortDescription("country", true);
        flexgrid.collectionView.sortDescriptions.push(sd);
        flexgrid.collectionView.currentChanged.addHandler(updateCurrentInfo);
        updateCurrentInfo();
    });
    const updateCurrentInfo = () => {
        setSelectedItem(format("Country: <b>{country}</b>, Sales: <b>{sales:c0}</b> Expenses: <b>{expenses:c0}</b>", flexRef.current.collectionView.currentItem));
    };
    return (<main className="container-fluid">
      <p dangerouslySetInnerHTML={{ __html: selectedItem }}/>
      <FlexGrid initialized={flexInitialized} itemsSource={data}>
        <FlexGridColumn header="Country" binding="country" width="2*"/>
        <FlexGridColumn header="Sales" binding="sales" width="*" format="n2"/>
        <FlexGridColumn header="Expenses" binding="expenses" width="*" format="n2"/>
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
