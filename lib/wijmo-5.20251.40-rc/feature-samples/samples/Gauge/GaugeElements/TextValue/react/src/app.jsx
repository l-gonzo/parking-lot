import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjGauge from '@mescius/wijmo.react.gauge';
import './app.css';
function App() {
    const [customText, setCustomText] = useState(false);
    const [showText, setShowText] = useState('All');
    const [format, setFormat] = useState('n0');
    const showTextItemSource = useRef(['All', 'None', 'Value', 'MinMax']);
    const formatItemSource = useRef(['n0', 'n2', 'c0', 'c2']);
    const getTextCallback = useEvent((gauge, part, value, text) => {
        switch (part) {
            case 'value':
                if (value <= 10)
                    return 'Empty!';
                if (value <= 25)
                    return 'Low...';
                if (value <= 95)
                    return 'Good';
                return 'Full';
            case 'min':
                return 'empty';
            case 'max':
                return 'full';
        }
        return text;
    });
    const handleShowTextChange = useEvent((sender) => {
        if (sender.text) {
            setShowText(sender.text);
        }
    });
    const handleFormatChange = useEvent((sender) => {
        if (sender.text) {
            setFormat(sender.text);
        }
    });
    const handleCustomTextChange = () => {
        setCustomText(!customText);
    };
    const initGauge = (ctl) => {
        ctl.value = 80;
    };
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-xs-6">
          <div className="form-group">
            <label htmlFor="showText">Show Text:</label>
            <wjInput.ComboBox id="showText" itemsSource={showTextItemSource.current} text={showText} selectedIndexChanged={handleShowTextChange}/>
          </div>
          <div className="form-group">
            <label htmlFor="format">Format:</label>
            <wjInput.ComboBox id="format" itemsSource={formatItemSource.current} text={format} selectedIndexChanged={handleFormatChange}/>
          </div>
          <div className="form-check">
            <label htmlFor="customText" className="form-check-label">
              Custom Text:
            </label>
            <input id="customText" type="checkbox" className="form-check-input" checked={customText} onChange={handleCustomTextChange}/>
          </div>
        </div>
        <div className="col-xs-6">
          <wjGauge.RadialGauge initialized={initGauge} isReadOnly={false} hasShadow={false} showText={showText} startAngle={-30} getText={customText ? getTextCallback : null} sweepAngle={240} showRanges={false} format={format}>
            <wjGauge.Range min={0} max={25} color="red"/>
            <wjGauge.Range min={25} max={50} color="orange"/>
            <wjGauge.Range min={50} max={100} color="green"/>
          </wjGauge.RadialGauge>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
