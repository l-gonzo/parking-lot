import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { getData } from './data';
function App() {
    const [isFilter, setIsFilter] = useState(true);
    const [view, setView] = useState();
    const filterFunction = useEvent((item) => {
        return item.popk > 50000;
    });
    const formatNumber = useEvent((length) => {
        return wijmo.Globalize.format(length, 'n0');
    });
    useEffect(() => {
        const data = getData();
        const view = new wijmo.CollectionView(data, {
            filter: isFilter ? filterFunction : null
        });
        setView(view);
    }, [isFilter]);
    return (<main>
      {view && (<div className="container-fluid">
          <div className="form-group">
            <wjInput.AutoComplete displayMemberPath="country" itemsSource={view.items}>
            </wjInput.AutoComplete>
          </div>
          <div className="form-check">
            <label className="form-check-label" htmlFor="filter">Apply Filter</label>
            <input id="filter" type="checkbox" defaultChecked={true} onChange={e => setIsFilter(e.target.checked)}/>
          </div>
          <div>Source list contains <b>{formatNumber(view.items.length)}</b> countries.</div>
        </div>)}
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
