import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useRef, useState } from 'react';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { palettes } from './data';
function App() {
    const [palette, setPalette] = useState(palettes[0].colors);
    const [background, setBackground] = useState('');
    const [showAlphaChannel, setShowAlphaChannel] = useState(true);
    const inputColorCustom = useRef(null);
    useEffect(() => {
        if (inputColorCustom.current) {
            inputColorCustom.current.colorPicker.palette = palette;
        }
    }, [palette]);
    const onValueChanged = (sender) => {
        setBackground(sender.value);
    };
    const changePalette = (sender) => {
        setPalette(sender.selectedItem.colors);
    };
    const changeAlphaChannel = (value) => {
        setShowAlphaChannel(value);
    };
    const initializeColorCst = (sender) => {
        inputColorCustom.current = sender;
    };
    return (<div className="container-fluid">
      <div id="output" style={{ background: background }}>
        Select a background for me!
      </div>

      <div className="form-group">
        <label htmlFor="theInputColor">Default:</label>
        <wjInput.InputColor id="theInputColor" placeholder="Select the color" valueChanged={onValueChanged} value={background}>
        </wjInput.InputColor>
      </div>
      <p>
        You can customize the InputColor using the <b>colorPicker</b> property, which exposes the color picker
        drop-down:
      </p>
      <div className="form-check">
        <label htmlFor="showAlphaChannel">showAlphaChannel:</label>
        <input id="showAlphaChannel" type="checkbox" defaultChecked={showAlphaChannel} onChange={e => changeAlphaChannel(e.target.checked)}/>
      </div>
      <br />
      <div className="form-group">
        <label htmlFor="thePalette">palette:</label>
        <wjInput.ComboBox id="thePalette" itemsSource={palettes} displayMemberPath="name" selectedIndexChanged={changePalette}>
        </wjInput.ComboBox>
      </div>
      <div className="form-group">
        <label htmlFor="theInputColorCst">Custom:</label>
        <wjInput.InputColor id="theInputColorCst" value={background} showAlphaChannel={showAlphaChannel} valueChanged={onValueChanged} initialized={initializeColorCst}>
        </wjInput.InputColor>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
