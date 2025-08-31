import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { palettes } from './data';
function App() {
    const [showColorString, setShowColorString] = useState(true);
    const [showAlphaChannel, setShowAlphaChannel] = useState(true);
    const [color, setColor] = useState('');
    const [palette, setPalette] = useState(palettes[0].colors);
    const onShowAlphaChannelChange = (e) => {
        setShowAlphaChannel(e.target.checked);
    };
    const onShowColorStringChange = (e) => {
        setShowColorString(e.target.checked);
    };
    const onPaletteChanged = useEvent((sender) => {
        setPalette(sender.selectedItem.colors);
    });
    const onValueChanged = useEvent((sender) => {
        setColor(sender.value);
    });
    return (<div className="container-fluid">
      <div id="output" style={{ "background": color }}>
        Select a background for me!
      </div>
      <div className="form-check">
        <label htmlFor="showAlphaChannel" className="form-check-label">showAlphaChannel:</label>
        <input id="showAlphaChannel" className="form-check-input" type="checkbox" onChange={onShowAlphaChannelChange} defaultChecked={showAlphaChannel}/>
      </div>
      <div className="form-check">
        <label htmlFor="showColorString" className="form-check-label">showColorString:</label>
        <input id="showColorString" className="form-check-input" type="checkbox" onChange={onShowColorStringChange} defaultChecked={showColorString}/>
      </div>
      <div className="form-check">
        <label htmlFor="thePalette">palette: </label>
        <wjInput.ComboBox displayMemberPath="name" itemsSource={palettes} selectedIndexChanged={onPaletteChanged}/>
      </div>
      <wjInput.ColorPicker palette={palette} showAlphaChannel={showAlphaChannel} showColorString={showColorString} valueChanged={onValueChanged}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
