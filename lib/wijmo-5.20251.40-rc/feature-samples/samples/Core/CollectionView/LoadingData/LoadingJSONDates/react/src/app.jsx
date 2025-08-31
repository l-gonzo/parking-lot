import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import * as wjGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    const dataBad = useRef(JSON.parse(data));
    const dataGood = useRef(JSON.parse(data, (key, value) => {
        if (typeof value === 'string') {
            // Parse dates saved as JSON-strings
            let m = value.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2}(?:\.\d*)?)Z$/);
            if (m) {
                return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]));
            }
            //
            // Parse dates saved as OData-style strings
            m = value.match(/^\/Date\((\d+)\)$/);
            if (m) {
                return new Date(parseInt(m[1]));
            }
        }
        return value;
    }));
    return (<div className="container-fluid">
      <p>
        Here's an example: note how the "Date" column contains strings:
      </p>
      <wjGrid.FlexGrid itemsSource={dataBad.current}/>
      <p>
        Here is a grid showing the same data, this time parsed with a date reviver function:
      </p>
      <wjGrid.FlexGrid itemsSource={dataGood.current}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
