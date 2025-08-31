import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGrid from '@mescius/wijmo.react.grid';
import * as wjGridGrouppanelModule from '@mescius/wijmo.react.grid.grouppanel';
import { ComboBox } from '@mescius/wijmo.react.input';
import { GroupSummaryPosition } from '@mescius/wijmo.grid';
import './app.css';
import { groupSummaryPositionOptions, data } from './data';
function App() {
    const [groupSummaryPosition, setgroupSummaryPosition] = useState(GroupSummaryPosition.Top);
    const [refresh, setRefresh] = useState(0);
    const flexRef = useRef(null);
    const initializedGrid = useEvent((ctl) => {
        flexRef.current = ctl;
        setRefresh(refresh + 1);
    });
    return (<main className="container-fluid">
      <wjGridGrouppanelModule.GroupPanel grid={flexRef.current} placeholder="Drag columns here to create groups"/>
      <wjGrid.FlexGrid initialized={initializedGrid} itemsSource={data} groupSummaryPosition={groupSummaryPosition}>
        <wjGrid.FlexGridColumn binding="id" header="ID" width={60} isReadOnly={true}/>
        <wjGrid.FlexGridColumn binding="country" header="Country"/>
        <wjGrid.FlexGridColumn binding="product" header="Product"/>
        <wjGrid.FlexGridColumn binding="sales" header="Sales" aggregate="Sum"/>
        <wjGrid.FlexGridColumn binding="expenses" header="Expenses" aggregate="Sum"/>
      </wjGrid.FlexGrid>
      <label>
        Group Summary Position{' '}
        <ComboBox itemsSource={groupSummaryPositionOptions} selectedIndexChanged={(sender) => {
            setgroupSummaryPosition(sender.selectedIndex);
        }}/>
      </label>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
