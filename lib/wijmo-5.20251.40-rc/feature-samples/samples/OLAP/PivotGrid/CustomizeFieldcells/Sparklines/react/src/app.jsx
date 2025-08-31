import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as Olap from '@mescius/wijmo.react.olap';
import * as wjcCore from '@mescius/wijmo';
import * as wjcOlap from '@mescius/wijmo.olap';
import './app.css';
import { getData } from './data';
const maxSparkLength = 25;
const ng = new wjcOlap.PivotEngine({
    autoGenerateFields: false,
    itemsSource: getData(1000),
    showColumnTotals: 'Subtotals',
    showRowTotals: 'Subtotals',
    fields: [
        { binding: 'product', header: 'Product', width: 100 },
        { binding: 'date', header: 'Date', format: 'yyyy \"Q\"q', width: 100 },
        { binding: 'sales', header: 'Sales', format: 'n0', width: 100 },
        { binding: 'sales', header: 'Sparklines', width: 100 },
        { binding: 'sales', header: 'Sparkbars', width: 100 }
    ],
    rowFields: ['Date'],
    columnFields: ['Product'],
    valueFields: ['Sales', 'Sparklines', 'Sparkbars']
});
function App() {
    const gridRef = useRef(null);
    const initializePivotGrid = useEvent((sender) => {
        gridRef.current = sender;
        gridRef.current.refresh();
    });
    const formatItem = useEvent((s, e) => {
        let g = gridRef.current;
        if (g) {
            const ng = g.engine;
            if (e.panel == g.cells && ng.valueFields.length) {
                // we want the 'Sparklines' and 'Sparkbars' value fields
                let field = ng.valueFields[e.col % ng.valueFields.length], item = g.rows[e.row].dataItem, binding = g.columns[e.col].binding, spark = field.header.match(/Sparklines|Sparkbars/) != null;
                // add/remove spark class
                wjcCore.toggleClass(e.cell, 'spark', spark);
                // add sparklines
                if (spark) {
                    // if we have the data, show it
                    if (item.sparkData) {
                        let data = item.sparkData, delta = data[data.length - 1] - data[0];
                        e.cell.innerHTML = field.header == 'Sparklines'
                            ? getSparklines(item.sparkData)
                            : getSparkbars(item.sparkData);
                        wjcCore.toggleClass(e.cell, 'spark-up', delta > 0);
                        wjcCore.toggleClass(e.cell, 'spark-down', delta < 0);
                    }
                    // we don't have the data yet, so go get it
                    if (!item.sparkData) {
                        e.cell.innerHTML = '';
                        setTimeout(() => {
                            let detail = ng.getDetail(item, binding || ''), len = detail.length;
                            if (len > maxSparkLength) {
                                detail = detail.slice(len - maxSparkLength);
                            }
                            item.sparkData = detail.map(dataItem => dataItem.sales);
                            g === null || g === void 0 ? void 0 : g.invalidate(); // invalidate to show the sparlines
                        });
                    }
                }
            }
        }
    });
    // generate sparklines as SVG
    const getSparklines = (data) => {
        if (!data.length) {
            return '';
        }
        let svg = '<svg width="100%" height="100%">', min = Math.min.apply(Math, data), max = Math.max.apply(Math, data), x1 = 0, y1 = scaleY(data[0], min, max);
        for (let i = 1; i < data.length; i++) {
            let x2 = Math.round((i) / (data.length - 1) * 100), y2 = scaleY(data[i], min, max);
            svg += `<line x1="${x1}%" y1="${y1}%" x2="${x2}%" y2="${y2}%" />`;
            x1 = x2;
            y1 = y2;
        }
        svg += '</svg>';
        return svg;
    };
    const getSparkbars = (data) => {
        if (!data.length) {
            return '';
        }
        let svg = '<svg width="100%" height="100%">', min = Math.min.apply(Math, data), max = Math.max.apply(Math, data), base = Math.min(max, Math.max(min, 0)), basey = scaleY(base, min, max), w = Math.round(100 / data.length) - 2;
        for (let i = 0; i < data.length; i++) {
            let x = i * Math.round(100 / data.length) + 1, y = scaleY(data[i], min, max);
            svg += `<rect x="${x}%" width="${w}%" y="${Math.min(y, basey)}%" height="${Math.abs(y - basey)}%" />`;
        }
        svg += `<rect x="0%" width="100%" height="1" y="${basey}%" opacity="0.5" />`;
        svg += '</svg>';
        return svg;
    };
    const scaleY = (value, min, max) => {
        return min === max
            ? 0
            : 100 - Math.round((value - min) / (max - min) * 100);
    };
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-sm-5">
          <Olap.PivotPanel itemsSource={ng}/>
        </div>
        <div className="col-sm-7">
          <Olap.PivotGrid itemsSource={ng} isReadOnly={true} initialized={initializePivotGrid} formatItem={formatItem}/>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
