import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wijmo from '@mescius/wijmo';
const data = JSON.stringify({
    count: "count",
    when: {
        0: "No items selected.",
        1: "A single item is selected.",
        2: "A pair is selected.",
        3: "A trio is selected.",
        4: "A quartet is selected.",
        other: "{count:n0} items are selected."
    }
});
function App() {
    const [value, setValue] = useState(1);
    const valueChanged = useEvent((e) => {
        setValue(e.value);
    });
    const formatValue = () => {
        return wijmo.format(data, {
            count: value
        });
    };
    return (<div className="container-fluid">
      <wjInput.InputNumber step={1} value={value} valueChanged={valueChanged}/>
      <p>{formatValue()}</p>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
