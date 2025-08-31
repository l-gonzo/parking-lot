import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    const [value, setValue] = useState(null);
    const initCalendar = useEvent((sender) => {
        setValue(sender.value);
    });
    const onValueChanged = useEvent((sender) => {
        setValue(sender.value);
    });
    const formatDate = (time) => {
        return wijmo.Globalize.format(time, 'D');
    };
    return (<main className="container-fluid">
      <wjInput.Calendar initialized={initCalendar} valueChanged={onValueChanged}/>
      <div>
        The current date is <b>{formatDate(value)}</b>.
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
