import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import { FlexGrid, FlexGridColumnGroup, FlexGridCellTemplate } from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    const [animated, setAnimated] = useState(true);
    const [useCellTemplates, setUseCellTemplates] = useState(true);
    const allocGr = useRef(null);
    const headerTemplate = (cell) => {
        var _a;
        return (<React.Fragment>
      <input type="checkbox" checked={(_a = allocGr.current) === null || _a === void 0 ? void 0 : _a.control.isCollapsed} onChange={collapsedClicked}/>
      {cell.col.header}
    </React.Fragment>);
    };
    const cellTemplate = (cell) => {
        const grid = cell.row.grid;
        const rowIdx = cell.row.index;
        const colIdx = cell.col.index;
        return (<span className={grid.getCellData(rowIdx, colIdx, false) > .2 ? 'big-val' : 'small-val'}>
        {grid.getCellData(rowIdx, colIdx, true)}
      </span>);
    };
    const animationClicked = () => setAnimated(!animated);
    const templateClicked = () => setUseCellTemplates(!useCellTemplates);
    const collapsedClicked = () => {
        if (allocGr.current && allocGr.current.control) {
            allocGr.current.control.isCollapsed = !allocGr.current.control.isCollapsed;
        }
    };
    const setGroupCollapsedState = (columnGroup) => {
        columnGroup.isCollapsed = true;
    };
    const handleFlexGridInitialized = (grid) => {
        let columnGroups = grid.getColumnGroups();
        columnGroups.getColumn("name").width = 150;
        columnGroups.getColumn("currency").width = 80;
        columnGroups.getColumn("alloc.stock").width = 80;
        columnGroups.getColumn("alloc.bond").width = 80;
        columnGroups.getColumn("alloc.cash").width = 80;
        columnGroups.getColumn("alloc.other").width = 80;
        columnGroups.getColumn("alloc.amount").width = 100;
        columnGroups.getColumn("perf.ytd").width = 100;
        columnGroups.getColumn("perf.m1").width = 80;
        columnGroups.getColumn("perf.m6").width = 80;
        columnGroups.getColumn("perf.m12").width = 100;
    };
    return (<main className="container-fluid">
      <label>
        Collapse/Expand Animation
        <input type="checkbox" checked={animated} onChange={animationClicked}/>
      </label>
      <label>
        Use cell templates
        <input type="checkbox" checked={useCellTemplates} onChange={templateClicked}/>
      </label>
      <div className={animated ? 'animated' : ''}>
        <FlexGrid headersVisibility="Column" showSelectedHeaders="All" alternatingRowStep={0} showMarquee={true} autoGenerateColumns={false} itemsSource={data} initialized={handleFlexGridInitialized}>
          <FlexGridColumnGroup binding="name" header="Name"/>
          <FlexGridColumnGroup binding="currency" header="Curr" align="center"/>
          <FlexGridColumnGroup ref={allocGr} header="Allocation" align="center" collapseTo="alloc.amount">
            <FlexGridCellTemplate cellType="ColumnHeader" autoSizeRows={false} template={useCellTemplates ? headerTemplate : null}/>
            <FlexGridColumnGroup binding="alloc.stock" header="Stocks" format="p0">
              <FlexGridCellTemplate cellType="Cell" template={useCellTemplates ? cellTemplate : null}/>
            </FlexGridColumnGroup>
            <FlexGridColumnGroup binding="alloc.bond" header="Bonds" format="p0">
              <FlexGridCellTemplate cellType="Cell" template={useCellTemplates ? cellTemplate : null}/>
            </FlexGridColumnGroup>
            <FlexGridColumnGroup header="Detail" align="center">
              <FlexGridColumnGroup binding="alloc.cash" header="Cash" format="p0">
                <FlexGridCellTemplate cellType="Cell" template={useCellTemplates ? cellTemplate : null}/>
              </FlexGridColumnGroup>
              <FlexGridColumnGroup binding="alloc.other" header="Other" format="p0">
                <FlexGridCellTemplate cellType="Cell" template={useCellTemplates ? cellTemplate : null}/>
              </FlexGridColumnGroup>
            </FlexGridColumnGroup>
            <FlexGridColumnGroup binding="alloc.amount" header="Amount" format="c0" cssClass="main-column"/>
          </FlexGridColumnGroup>
          <FlexGridColumnGroup header="Perf" align="center">
            <FlexGridColumnGroup header="Short" align="center" collapseTo="perf.ytd" initialized={setGroupCollapsedState}>
              <FlexGridColumnGroup binding="perf.ytd" header="YTD" format="p2" cssClass="main-column"/>
              <FlexGridColumnGroup binding="perf.m1" header="1 M" format="p2"/>
            </FlexGridColumnGroup>
            <FlexGridColumnGroup header="Long" align="center" collapseTo="perf.m12" initialized={setGroupCollapsedState}>
              <FlexGridColumnGroup binding="perf.m6" header="6 M" format="p2"/>
              <FlexGridColumnGroup binding="perf.m12" header="12 M" format="p2" cssClass="main-column"/>
            </FlexGridColumnGroup>
          </FlexGridColumnGroup>
        </FlexGrid>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
