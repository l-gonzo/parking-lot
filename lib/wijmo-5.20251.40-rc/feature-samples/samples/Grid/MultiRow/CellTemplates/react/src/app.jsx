import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import * as wjInput from '@mescius/wijmo.react.input';
import { MultiRow, MultiRowCell, MultiRowCellGroup, MultiRowCellTemplate } from '@mescius/wijmo.react.grid.multirow';
import * as wjcCore from '@mescius/wijmo';
import './app.css';
import { cv, countries } from './data';
function App() {
    const [state, setState] = useState({
        countries: countries,
        customBottomLeft: false,
        customCell: true,
        customCellEdit: true,
        customColumnHeader: true,
        customGroup: true,
        customGroupHeader: true,
        customRowHeader: true,
        customRowHeaderEdit: true,
        customTopLeft: true,
        highlightDownloads: true,
        itemsSource: cv,
    });
    const mrRef = useRef(null);
    // The template used in more than one column is defined as a method.
    // The rest of the template functions are inlined in MultiRowCellTemplate
    // definitions.
    const totalTemplate = (context) => {
        return <React.Fragment>
      {context.col.header}: {wjcCore.Globalize.formatNumber(context.value, 'N0')}
    </React.Fragment>;
    };
    // Another template function.
    const rowHeaderTemplate = (context) => {
        return context.row.index / context.row.grid.rowsPerItem + 1;
    };
    return (<div className="container-fluid">
      <p>
        Use a <b>MultiRowCellTemplate</b> component to define a cell template.
        The <b>cellType</b> property specifies the type of cell represented by
        the template, and the <b>template</b> <i>render prop</i> accepts a
        function that renders the cells content.
        The function parameter receives an object with the cell-specific data,
        including the data item (<b>item</b>), row (<b>row</b>), and column
        (<b>col</b>) that the cell represents.
      </p>
      <p>
        Note that column-specific templates should be defined as children of
        the corresponding <b>MultiRowCell</b> component, while the others
        are defined as children of the <b>MultiRow</b> component.
      </p>
      <MultiRow ref={mrRef} multiRowGroupHeaders={true} itemsSource={state.itemsSource}>
        {
        // To conditionally disable a template, we can just assign
        // the 'template' property with a null value.
        }
        <MultiRowCellTemplate cellType="TopLeft" template={state.customTopLeft
            ? (context) => '№'
            : null}/>
        {
        // An alternative way to conditionally disable a template is
        // to exclude the MultiRowCellTemplate element from the rendering
        // element tree.
        }
        {state.customBottomLeft
            ? <MultiRowCellTemplate cellType="BottomLeft" template={() => <span>&#931;</span>}/>
            : null}
        {
        // The template function definition can be inlined like in the templates
        // above, or defined as a component method like shown in this template.
        }
        <MultiRowCellTemplate cellType="RowHeader" template={state.customRowHeader ? rowHeaderTemplate : null}/>
        <MultiRowCellTemplate cellType="RowHeaderEdit" template={state.customRowHeaderEdit ? () => '...' : null}/>
        <MultiRowCellGroup header="Identity">
          <MultiRowCell binding='id' header='ID'>
            <MultiRowCellTemplate cellType="ColumnHeader" template={state.customColumnHeader ? () => <i>ID</i> : null}/>
          </MultiRowCell>
          <MultiRowCell binding='date' header='Date' colspan={1} width={140}>
            <MultiRowCellTemplate cellType="CellEdit" template={state.customCellEdit
            ? (context) => {
                return (<wjInput.InputDate className="cell-editor" value={context.value} valueChanged={(idt) => context.value = idt.value}>
                    </wjInput.InputDate>);
            }
            : null}/>
          </MultiRowCell>
        </MultiRowCellGroup>
        <MultiRowCellGroup header="Statistics" colspan={2}>
          <MultiRowCell header="Country" binding="country" colspan={2}>
            <MultiRowCellTemplate cellType="ColumnHeader" template={state.customColumnHeader ? () => <i>Country</i> : null}/>
            <MultiRowCellTemplate cellType="Cell" template={state.customCell
            ? (context) => {
                return <React.Fragment>
                    <img src={`resources/${context.item.country}.png`}/> {context.item.country}
                  </React.Fragment>;
            }
            : null}/>
            <MultiRowCellTemplate cellType="CellEdit" template={state.customCellEdit
            ? (context) => {
                return <wjInput.ComboBox className="cell-editor" itemsSource={state.countries} isEditable={false} selectedValue={context.value} selectedIndexChanged={(cb) => context.value = cb.selectedValue}>
                  </wjInput.ComboBox>;
            }
            : null}/>
            <MultiRowCellTemplate cellType="GroupHeader" template={state.customGroupHeader
            ? (context) => {
                return <React.Fragment>
                    <input type="checkbox" checked={context.row.isCollapsed} onChange={e => context.row.isCollapsed = e.target.checked}/>&nbsp;
                    {context.item.name} ({context.item.items.length} items)
                  </React.Fragment>;
            }
            : null}/>
          </MultiRowCell>
          <MultiRowCell header="Downloads" binding="downloads" width={170} aggregate="Sum">
            <MultiRowCellTemplate cellType="Cell" template={state.customCell
            ? (context) => {
                let style = {
                    fontWeight: 700,
                    color: ''
                }, downloads = context.item.downloads;
                if (state.highlightDownloads) {
                    style.color = downloads > 10000 ? 'green' : 'red';
                }
                return <span style={style}>
                    {downloads}
                  </span>;
            }
            : null}/>
            <MultiRowCellTemplate cellType="CellEdit" template={state.customCellEdit
            ? (context) => {
                return <wjInput.InputNumber className="cell-editor" step={1} value={context.value} valueChanged={(inpNum) => context.value = inpNum.value}>
                  </wjInput.InputNumber>;
            }
            : null}/>
            {
        // The same totalTemplate render function is used in two
        // different templates. Because of this, it's better to define it
        // as the component method, and assign the 'template' property
        // with the reference to it.
        }
            <MultiRowCellTemplate cellType="Group" template={state.customGroup ? totalTemplate : null}/>
          </MultiRowCell>

          <MultiRowCell header="Sales" binding="sales" width={170} aggregate="Sum">
            <MultiRowCellTemplate cellType="Cell" template={state.customCell
            ? (context) => {
                let style = {
                    fontWeight: 700,
                    color: ''
                }, sales = context.item.sales;
                if (state.highlightDownloads) {
                    style.color = sales > 3000 ? 'green' : 'red';
                }
                return <span style={style}>
                    {sales}
                  </span>;
            }
            : null}/>
            <MultiRowCellTemplate cellType="CellEdit" template={state.customCellEdit
            ? (context) => {
                return <wjInput.InputNumber className="cell-editor" step={1} value={context.value} valueChanged={(inpNum) => context.value = inpNum.value}>
                  </wjInput.InputNumber>;
            }
            : null}/>
            {
        // The same totalTemplate render function is used in two
        // different templates. Because of this, it's better to define it
        // as the component method, and assign the 'template' property
        // with the reference to it.
        }
            <MultiRowCellTemplate cellType="Group" template={state.customGroup ? totalTemplate : null}/>
          </MultiRowCell>
        </MultiRowCellGroup>

      </MultiRow>
      <div className="checkbox-list">
        <div className="checkbox-list-title">Cell level templates:</div>
        <div className="checkbox-cell">
          <label className="checkbox">
            <input type="checkbox" checked={state.customCell} onChange={e => setState(Object.assign(Object.assign({}, state), { customCell: e.target.checked }))}/>
            Cell
          </label>
          <label className="checkbox">
            <input type="checkbox" checked={state.customCellEdit} onChange={e => setState(Object.assign(Object.assign({}, state), { customCellEdit: e.target.checked }))}/>
            CellEdit
          </label>
        </div>
        <div className="checkbox-cell">
          <label className="checkbox">
            <input type="checkbox" checked={state.customColumnHeader} onChange={e => setState(Object.assign(Object.assign({}, state), { customColumnHeader: e.target.checked }))}/>
            ColumnHeader
          </label>
        </div>
        <div className="checkbox-cell">
          <label className="checkbox">
            <input type="checkbox" checked={state.customGroupHeader} onChange={e => setState(Object.assign(Object.assign({}, state), { customGroupHeader: e.target.checked }))}/>
            GroupHeader
          </label>
          <label className="checkbox">
            <input type="checkbox" checked={state.customGroup} onChange={e => setState(Object.assign(Object.assign({}, state), { customGroup: e.target.checked }))}/>
            Group
          </label>
        </div>

        <div className="checkbox-list-title">MultiRow level templates:</div>
        <div className="checkbox-cell">
          <label className="checkbox">
            <input type="checkbox" checked={state.customTopLeft} onChange={e => setState(Object.assign(Object.assign({}, state), { customTopLeft: e.target.checked }))}/>
            TopLeft
          </label>
        </div>
        <div className="checkbox-cell">
          <label className="checkbox">
            <input type="checkbox" checked={state.customRowHeader} onChange={e => setState(Object.assign(Object.assign({}, state), { customRowHeader: e.target.checked }))}/>
            RowHeader
          </label>
          <label className="checkbox">
            <input type="checkbox" checked={state.customRowHeaderEdit} onChange={e => setState(Object.assign(Object.assign({}, state), { customRowHeaderEdit: e.target.checked }))}/>
            RowHeaderEdit
          </label>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
