import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { Fragment } from 'react';
import { FlexGrid, FlexGridColumn, FlexGridCellTemplate } from '@mescius/wijmo.react.grid';
import { Control, Globalize } from '@mescius/wijmo';
import './app.css';
import { data, colors, countryMap } from './data';
function App() {
    // get a country object from a data item
    // (this makes our template expressions simpler)
    const getCountry = (item) => {
        return countryMap.getDataItem(item.country);
    };
    // format numbers and dates
    const format = (val, fmt) => {
        return Globalize.format(val, fmt);
    };
    // compare
    const handleBenchmarkClick = () => {
        let reps = 250;
        let grid = Control.getControl(document.querySelector('.bm-react'));
        let start = Date.now();
        for (let i = 0; i < reps; i++) {
            grid.select(i, 0);
            grid.refresh();
        }
        console.log('react done in', Date.now() - start);
        grid = Control.getControl(document.querySelector('.bm-ct'));
        start = Date.now();
        for (let i = 0; i < reps; i++) {
            grid.select(i, 0);
            grid.refresh();
        }
        console.log('cellTemplate done in', Date.now() - start);
        grid = Control.getControl(document.querySelector('.bm-none'));
        start = Date.now();
        for (let i = 0; i < reps; i++) {
            grid.select(i, 0);
            grid.refresh();
        }
        console.log('no template done in', Date.now() - start);
    };
    return (<main>
      <button className="btn btn-primary" onClick={handleBenchmarkClick}>
        Benchmark
      </button>
      <h1>React Templates</h1>
      <FlexGrid className="bm-react" showSelectedHeaders="All" selectionMode="MultiRange" headersVisibility="Column" showMarquee={true} itemsSource={data}>
        <FlexGridColumn binding="id" header="ID" isReadOnly={true} width=".5*"/>
        <FlexGridColumn header="Country" binding="country" dataMap={countryMap} width="*">
          <FlexGridCellTemplate cellType="Cell" template={(cell) => (<Fragment>
                <span className={'flag-icon flag-icon-' + getCountry(cell.item).flag}></span>
                {' '}
                {cell.col.dataMap.getDisplayValue(cell.item.country)}
              </Fragment>)}/>
        </FlexGridColumn>
        <FlexGridColumn binding="color" header="Color" dataMap={colors} width="*">
          <FlexGridCellTemplate cellType="Cell" template={(cell) => (<Fragment>
                <span className="color-tile" style={{ 'background': cell.item.color }}></span>
                &nbsp;
                {cell.item.color}
              </Fragment>)}/>
        </FlexGridColumn>
        <FlexGridColumn binding="change" header="Change" align="center" format="p0" width="*">
          <FlexGridCellTemplate cellType="Cell" template={(cell) => (<Fragment>
                <span className={cell.item.change > 0 ? 'change-up' : 'change-down'}>
                  {format(cell.item.change, cell.col.format)}
                </span>
              </Fragment>)}/>
        </FlexGridColumn>
      </FlexGrid>
      <h1>cellTemplate Templates</h1>
      <FlexGrid className="bm-ct" showSelectedHeaders="All" selectionMode="MultiRange" headersVisibility="Column" showMarquee={true} itemsSource={data}>
        <FlexGridColumn binding="id" header="ID" isReadOnly={true} width=".5*"/>
        <FlexGridColumn binding="country" header="Country CT" dataMap={countryMap} width="*" cellTemplate="<span class=\'flag-icon flag-icon-${col.dataMap.getDataItem(value).flag}\'></span> ${text}"/>
        <FlexGridColumn binding="color" header="Color CT" dataMap={colors} width="*" cellTemplate="<span class='color-tile' style='background:${value}'></span> ${text}"/>
        <FlexGridColumn binding="change" header="Change CT" format="p0" align="center" width="*" cellTemplate="<span class=${value > 0 ? 'change-up' : 'change-down'}>${text}</span>"/>
      </FlexGrid>
      <h1>No Templates</h1>
      <FlexGrid className="bm-none" showSelectedHeaders="All" selectionMode="MultiRange" headersVisibility="Column" showMarquee={true} itemsSource={data}>
        <FlexGridColumn binding="id" header="ID" isReadOnly={true} width=".5*"/>
        <FlexGridColumn binding="country" header="Country CT" dataMap={countryMap} width="*"/>
        <FlexGridColumn binding="color" header="Color CT" dataMap={colors} width="*"/>
        <FlexGridColumn binding="change" header="Change CT" format="p0" align="center" width="*"/>
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
