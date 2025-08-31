import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useState } from 'react';
import * as wjGrid from '@mescius/wijmo.react.grid.multirow';
import * as wjCore from '@mescius/wijmo';
import './app.css';
import { data } from './data';
function App() {
    const [pagedOrders, setPagedOrders] = useState(data.pagedOrders);
    const [pageText, setPageText] = useState('');
    const updatePageText = () => {
        setPageText(wjCore.format('{index:n0} / {count:n0}', {
            index: pagedOrders.pageIndex + 1,
            count: pagedOrders.pageCount
        }));
    };
    const onGotoPageClick = (command) => {
        if (command === 'first') {
            pagedOrders.moveToFirstPage();
        }
        else if (command === 'previous') {
            pagedOrders.moveToPreviousPage();
        }
        else if (command === 'next') {
            pagedOrders.moveToNextPage();
        }
        else if (command === 'last') {
            pagedOrders.moveToLastPage();
        }
    };
    useEffect(() => {
        updatePageText();
        pagedOrders.collectionChanged.addHandler(() => {
            updatePageText();
        });
        pagedOrders.pageChanged.addHandler(() => {
            updatePageText();
        });
        setPagedOrders(pagedOrders);
    }, []);
    return (<div className="container-fluid">
      <wjGrid.MultiRow itemsSource={data.pagedOrders} layoutDefinition={data.ldThreeLines}/>

      <div className="btn-group">
        <button type="button" className="btn" onClick={e => onGotoPageClick('first')}>
          <span className="glyphicon glyphicon-fast-backward"></span>
        </button>
        <button type="button" className="btn" onClick={e => onGotoPageClick('previous')}>
          <span className="glyphicon glyphicon-step-backward"></span>
        </button>
        <button type="button" className="btn" disabled style={{ width: "100px" }} dangerouslySetInnerHTML={{ __html: pageText }}></button>
        <button type="button" className="btn" onClick={e => onGotoPageClick('next')}>
          <span className="glyphicon glyphicon-step-forward"></span>
        </button>
        <button type="button" className="btn" onClick={e => onGotoPageClick('last')}>
          <span className="glyphicon glyphicon-fast-forward"></span>
        </button>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
