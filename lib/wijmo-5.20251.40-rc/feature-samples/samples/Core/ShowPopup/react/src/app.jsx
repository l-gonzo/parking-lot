import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjGrid from '@mescius/wijmo.react.grid';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { data } from './data';
function App() {
    const [columns, setColumns] = useState([]);
    const [grid, setGrid] = useState({});
    const [listbox, setListbox] = useState({});
    const showPicker = useEvent((e) => {
        // show the column picker when the user clicks the top-left cell
        const ref = grid.hostElement.querySelector('.wj-topleft');
        wijmo.showPopup(listbox.hostElement, ref, false, true, false);
        listbox.focus();
        e.preventDefault();
    });
    const hidePicker = useEvent(() => {
        wijmo.hidePopup(listbox.hostElement);
    });
    const initializedFlexGrid = useEvent((grid) => {
        setGrid(grid);
        setColumns(grid.columns);
    });
    const saveLayout = () => {
        localStorage.setItem("myLayout", grid.columnLayout);
    };
    const restoreLayout = () => {
        let layout = localStorage.getItem("myLayout");
        if (layout) {
            grid.columnLayout = layout;
        }
    };
    const initializedListBox = useEvent((listbox) => {
        setListbox(listbox);
    });
    const formatItem = useEvent((sender, e) => {
        if (e.panel == sender.topLeftCells) {
            var span = document.createElement("span");
            span.className = "column-picker-icon glyphicon glyphicon-cog";
            span.addEventListener('mousedown', function (e) {
                showPicker(e);
            });
            e.cell.appendChild(span);
        }
    });
    return (<div>
      <div className="container-fluid">
        <wjGrid.FlexGrid initialized={initializedFlexGrid} formatItem={formatItem} itemsSource={data}/>
        <div style={{ display: "none" }}>
          <wjInput.ListBox className="column-picker" itemsSource={columns} checkedMemberPath="visible" displayMemberPath="header" lostFocus={hidePicker} initialized={initializedListBox}/>
        </div>
        <button className="btn btn-default" onClick={saveLayout}>Save Layout</button>
        <button className="btn btn-default" onClick={restoreLayout}>Restore Layout</button>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
