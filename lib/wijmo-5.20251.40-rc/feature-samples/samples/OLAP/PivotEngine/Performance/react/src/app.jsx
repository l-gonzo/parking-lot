import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useRef, useState } from 'react';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as Olap from '@mescius/wijmo.react.olap';
import * as wjcCore from '@mescius/wijmo';
import * as wjcOlap from '@mescius/wijmo.olap';
import './app.css';
import { addData } from './data';
function App() {
    const [ds10, setDs10] = useState(addData([], 10e3));
    const [ds100, setDs100] = useState(null);
    const [ds500, setDs500] = useState(null);
    const [ds1M, setDs1M] = useState(null);
    const [enable100K, setEnable100K] = useState(true);
    const [enable500K, setEnable500K] = useState(true);
    const [enable1M, setEnable1M] = useState(true);
    const [itemsSource, setItemSource] = useState(addData([], 10e3));
    const ngRef = useRef(new wjcOlap.PivotEngine({
        autoGenerateFields: false,
        fields: [
            { binding: 'date', header: 'Quarter', format: '\"Q\"q yyyy' },
            { binding: 'date', header: 'Month', format: 'MMMM' },
            { binding: 'agent', header: 'Agent' },
            { binding: 'region', header: 'Region' },
            { binding: 'platform', header: 'Platform' },
            { binding: 'product', header: 'Product' },
            { binding: 'sales', header: 'Sales', format: 'c2' },
            { binding: 'downloads', header: 'Downloads', format: 'n0' },
            { binding: 'revenue', header: 'Revenue', format: 'c2' },
        ],
        itemsSource,
        showRowTotals: 'Subtotals',
        rowFields: ['Quarter', 'Region'],
        columnFields: ['Platform', 'Product'],
        valueFields: ['Sales', 'Downloads'],
        updatingView: () => {
            if (startRef.current == 0) {
                startRef.current = Date.now();
            }
        },
        updatedView: (s) => {
            let fmt = 'Summarized <b>{cnt:n0}</b> items in <b>{tm:n0}</b>ms';
            let tm = Date.now() - startRef.current;
            let result = wjcCore.format(fmt, {
                cnt: s.itemsSource.length,
                tm
            });
            resultRef.current.innerHTML = result;
            startRef.current = 0;
        }
    }));
    const startRef = useRef(0);
    const resultRef = useRef(null);
    const onButtonClick = (e) => {
        const id = e.target.id;
        switch (id) {
            case '10k':
                ngRef.current.itemsSource = ds10;
                setItemSource(ds10);
                break;
            case '100k':
                ngRef.current.itemsSource = ds100;
                setItemSource(ds100);
                break;
            case '500k':
                ngRef.current.itemsSource = ds500;
                setItemSource(ds500);
                break;
        }
    };
    const createDataAsync = (cnt, callback) => {
        let data = [];
        addDataAsync(data, cnt, () => {
            callback(data);
        });
    };
    const addDataAsync = (data, cnt, callback) => {
        setTimeout(() => {
            addData(data, Math.min(cnt - data.length, 1000));
            if (data.length == cnt) {
                callback(data);
            }
            else {
                addDataAsync(data, cnt, callback);
            }
        });
    };
    useEffect(() => {
        createDataAsync(100e3, (result) => {
            setDs100(result);
            setEnable100K(false);
        });
        createDataAsync(500e3, (result) => {
            setDs500(result);
            setEnable500K(false);
        });
        createDataAsync(1e6, (result) => {
            setDs1M(result);
            setEnable1M(false);
        });
    }, []);
    return (<div className="container-fluid">
      <div id="buttons" onClick={onButtonClick}>
        <button id="10k" className="btn btn-primary">
          10k items
        </button>
        <button id="100k" className="btn btn-primary" disabled={enable100K}>
          100k items
        </button>
        <button id="500k" className="btn btn-primary" disabled={enable500K}>
          500k items
        </button>
      </div>
      <p ref={resultRef} id="result"/>
      <div className="output">
        <Olap.PivotGrid id="pivotGrid" itemsSource={ngRef.current}/>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
