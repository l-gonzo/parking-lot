import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import { Menu, MenuItem, MenuSeparator } from '@mescius/wijmo.react.input';
import { FlexChart, FlexChartSeries } from '@mescius/wijmo.react.chart';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    const divRef = useRef(null);
    const gridRef = useRef(null);
    const menuItemClicked = useEvent((sender) => {
        alert('Executing **' + sender.selectedValue + '** for element **' + sender.owner.id + '**');
    });
    return (<div className="container-fluid">
      <p>
        Use the <b>contextMenuOf</b> property of the <b>Menu</b> component
        to specify elements where the menu should be used as a
        context menu.
      </p>
      <p>
        Every element in the array can be referenced using its <i>id</i> or
        a React <i>ref</i>.
      </p>
      <div className="owners">
        <div id="first" style={{ background: '#f0a0a0' }} tabIndex={0}>
          I have a Context Menu (bound by id attribute).
        </div>
        <div id="second" style={{ background: '#a0f0a0' }} ref={divRef} tabIndex={0}>
          I have the same Context Menu (bound by React ref).
        </div>
      </div>
      <h4>The same approach works with all Wijmo controls:</h4>
      <p>
        FlexChart with ContextMenu
      </p>
      <FlexChart id="theChart" className="has-ctx-menu" itemsSource={data} bindingX="country">
        <FlexChartSeries binding="sales" name="Sales"/>
        <FlexChartSeries binding="expenses" name="Expenses"/>
      </FlexChart>
      <p>
        FlexGrid with ContextMenu
      </p>
      <FlexGrid id="theGrid" ref={gridRef} className="has-ctx-menu" itemsSource={data}/>
      <Menu contextMenuOf={['first', divRef, 'theChart', gridRef]} header="Context Menu" selectedValuePath="cmd" dropDownCssClass="ctx-menu" itemClicked={menuItemClicked}>
        <MenuItem cmd="cmdNew">
          <span className="glyphicon glyphicon-asterisk"></span>&nbsp;&nbsp;New
        </MenuItem>
        <MenuItem cmd="cmdOpen">
          <span className="glyphicon glyphicon-folder-open"></span>&nbsp;&nbsp;Open
        </MenuItem>
        <MenuItem cmd="cmdSave">
          <span className="glyphicon glyphicon-floppy-disk"></span>&nbsp;&nbsp;Save
        </MenuItem>
        <MenuSeparator />
        <MenuItem cmd="cmdExit">
          <span className="glyphicon glyphicon-remove"></span>&nbsp;&nbsp;Exit
        </MenuItem>
      </Menu>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
