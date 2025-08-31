import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import { Globalize } from '@mescius/wijmo';
import './app.css';
import { data, randBetween } from './data';
const intervalItems = [1000, 500, 100, 10, 1];
const batchSizeItems = [100, 50, 10, 5, 1];
function App() {
    const clearCells = useRef(false);
    const cellElements = useRef({});
    const flex = useRef(null);
    const [customCells, setCustomCells] = useState(true);
    const [autoUpdate, setAutoUpdate] = useState(true);
    const [interval, setInterval] = useState(100);
    const [batchSize, setBatchSize] = useState(5);
    const initializeGrid = (flexgrid) => {
        flexgrid.rowHeaders.columns[0].width = 80;
        flexgrid.updatingView.addHandler(() => {
            clearCells.current = true; // clear cell elements on next formatItem
        });
        flexgrid.formatItem.addHandler((s, e) => {
            //
            // show symbols in row headers
            if (e.panel == s.rowHeaders && e.col == 0) {
                e.cell.textContent = item = s.rows[e.row].dataItem.symbol;
            }
            //
            // regular cells
            if (e.panel == s.cells) {
                var col = s.columns[e.col], item = s.rows[e.row].dataItem;
                //
                // clear cell elements
                if (clearCells.current) {
                    clearCells.current = false;
                    cellElements.current = {};
                }
                //
                // store cell element
                if (!cellElements.current[item.symbol]) {
                    cellElements.current[item.symbol] = { item: item };
                }
                cellElements.current[item.symbol][col.binding] = e.cell;
                //
                // custom painting
                formatCell(e.cell, item, col, false);
            }
        });
        flex.current = flexgrid;
        updateTrades();
    };
    const invalidateGrid = () => {
        var _a;
        (_a = flex.current) === null || _a === void 0 ? void 0 : _a.invalidate();
    };
    // custom cell painting
    const formatCell = useEvent((cell, item, col, flare) => {
        if (customCells) {
            switch (col.binding) {
                case 'bid':
                    formatDynamicCell(cell, item, col, 'bidHistory', flare);
                    break;
                case 'ask':
                    formatDynamicCell(cell, item, col, 'askHistory', flare);
                    break;
                case 'lastSale':
                    formatDynamicCell(cell, item, col, 'saleHistory', flare);
                    break;
                default:
                    cell.textContent = Globalize.format(item[col.binding], col.format);
                    break;
            }
        }
        else {
            cell.textContent = Globalize.format(item[col.binding], col.format);
        }
    });
    const formatDynamicCell = (cell, item, col, history, flare) => {
        // cell template
        let html = '<div class="ticker chg-{dir} flare-{fdir}"> ' +
            '<div class="value">{value}</div>' +
            '<div class="chg">{chg}</div>' +
            '<div class="glyph"><span class="wj-glyph-{glyph}"></span></div>' +
            '<div class="spark">{spark}</div>' +
            '</div>';
        // value
        html = html.replace('{value}', Globalize.format(item[col.binding], col.format));
        // % change
        let hist = item[history];
        let chg = hist.length > 1 ? hist[hist.length - 1] / hist[hist.length - 2] - 1 : 0;
        html = html.replace('{chg}', Globalize.format(chg * 100, 'n1') + '%');
        // up/down glyph
        let glyph = chg > +0.001 ? 'up' : chg < -0.001 ? 'down' : 'circle';
        html = html.replace('{glyph}', glyph);
        // sparklines
        html = html.replace('{spark}', getSparklines(item[history]));
        // change direction
        let dir = glyph == 'circle' ? 'none' : glyph;
        html = html.replace('{dir}', dir);
        // flare direction
        let flareDir = flare ? dir : 'none';
        html = html.replace('{fdir}', flareDir);
        // done
        cell.innerHTML = html;
    };
    // update grid cells when items change
    const updateGrid = (changedItems) => {
        var _a;
        for (let symbol in changedItems) {
            let itemCells = cellElements.current[symbol];
            if (itemCells) {
                let item = itemCells.item;
                (_a = flex.current) === null || _a === void 0 ? void 0 : _a.columns.forEach((col) => {
                    let cell = itemCells[col.binding];
                    if (cell) {
                        formatCell(cell, item, col, true);
                    }
                });
            }
        }
    };
    const updateTrades = useEvent(() => {
        let now = new Date();
        let changedItems = {};
        for (let i = 0; i < batchSize; i++) {
            // select an item
            let item = data[randBetween(0, data.length - 1)];
            // update current data
            item.bid = item.bid * (1 + (Math.random() * .11 - .05));
            item.ask = item.ask * (1 + (Math.random() * .11 - .05));
            item.bidSize = randBetween(10, 1000);
            item.askSize = randBetween(10, 1000);
            var sale = (item.ask + item.bid) / 2;
            item.lastSale = sale;
            item.lastSize = Math.floor((item.askSize + item.bidSize) / 2);
            item.quoteTime = now;
            item.tradeTime = new Date(Date.now() + randBetween(0, 60000));
            // update history data
            addHistory(item.askHistory, item.ask);
            addHistory(item.bidHistory, item.bid);
            addHistory(item.saleHistory, item.lastSale);
            //
            // keep track of changed items
            changedItems[item.symbol] = true;
        }
        //
        // update the grid
        if (autoUpdate) {
            updateGrid(changedItems);
        }
        // and schedule the next batch
        setTimeout(updateTrades, interval);
    });
    const addHistory = (array, data) => {
        array.push(data);
        if (array.length > 10) { // limit history length
            array.splice(0, 1);
        }
    };
    const getSparklines = (data) => {
        let svg = '', min = Math.min.apply(Math, data), max = Math.max.apply(Math, data), x1 = 0, y1 = scaleY(data[0], min, max);
        for (let i = 1; i < data.length; i++) {
            let x2 = Math.round((i) / (data.length - 1) * 100);
            let y2 = scaleY(data[i], min, max);
            svg += '<line x1=' + x1 + '% y1=' + y1 + '% x2=' + x2 + '% y2=' + y2 + '% />';
            x1 = x2;
            y1 = y2;
        }
        return '<svg><g>' + svg + '</g></svg>';
    };
    const scaleY = (value, min, max) => {
        return max > min ? 100 - Math.round((value - min) / (max - min) * 100) : 0;
    };
    const customCellsChange = () => {
        setCustomCells(!customCells);
        invalidateGrid();
    };
    const autoUpdateChange = () => {
        setAutoUpdate(!autoUpdate);
    };
    const intervalItemsChange = (s, e) => {
        setInterval(s.selectedValue);
    };
    const batchSizeItemsChange = (s, e) => {
        setBatchSize(s.selectedValue);
    };
    return (<main className="container-fluid">
      <label>
        Custom Cells
        <input onChange={customCellsChange} checked={customCells} type="checkbox"/>
      </label>
      <label>
        Auto Update
        <input onChange={autoUpdateChange} checked={autoUpdate} type="checkbox"/>
      </label>
      <label>
        Update Interval (ms)
        <wjInput.ComboBox itemsSource={intervalItems} selectedValue={interval} textChanged={intervalItemsChange}/>
      </label>
      <label>
        Batch Size (# items)
        <wjInput.ComboBox itemsSource={batchSizeItems} selectedValue={batchSize} textChanged={batchSizeItemsChange}/>
      </label>
      <FlexGrid isReadOnly={true} selectionMode="Row" initialized={initializeGrid} itemsSource={data}>
        <FlexGridColumn binding="name" header="Name" width={200}/>
        <FlexGridColumn binding="bid" header="Bid" width={200} format="n2"/>
        <FlexGridColumn binding="ask" header="Ask" width={200} format="n2"/>
        <FlexGridColumn binding="lastSale" header="Last Sale" width={200} format="n2"/>
        <FlexGridColumn binding="bidSize" header="Bid Size" format="n0"/>
        <FlexGridColumn binding="askSize" header="Ask Size" format="n0"/>
        <FlexGridColumn binding="lastSize" header="Last Size" format="n0"/>
        <FlexGridColumn binding="volume" header="Volume" format="n0"/>
        <FlexGridColumn binding="quoteTime" header="Quote Time" format="hh:mm:ss" align="center"/>
        <FlexGridColumn binding="tradeTime" header="Trade Time" format="hh:mm:ss" align="center"/>
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
