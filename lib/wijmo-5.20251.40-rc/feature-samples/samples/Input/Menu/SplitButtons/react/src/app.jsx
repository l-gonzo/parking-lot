import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
const data = [
    { header: 'Internet Explorer', value: 'IE' },
    { header: 'Chrome', value: 'CHR' },
    { header: 'Firefox', value: 'FFX' },
    { header: 'Safari', value: 'IOS' },
    { header: 'Opera', value: 'OPR' }
];
function App() {
    const [item, setItem] = useState(data[2]);
    const selectedIndexChanged = useEvent((sender) => {
        if (sender.selectedItem) {
            setItem(sender.selectedItem);
        }
    });
    const itemClicked = useEvent((sender) => {
        alert('Running ' + sender.selectedValue);
    });
    return (<div className="container-fluid">
      <wjInput.Menu isButton={true} displayMemberPath="header" selectedValuePath="value" header={'Run: <b>' + item.header + '</b>'} itemClicked={itemClicked} selectedIndexChanged={selectedIndexChanged} itemsSource={data} selectedValue={item.value}>
      </wjInput.Menu>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
