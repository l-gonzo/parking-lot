import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    const [isAnimated, setIsAnimated] = useState(false);
    const [isDroppedDown, setIsDroppedDown] = useState(false);
    const [dropDownCssClass, setDropDownCssClass] = useState(false);
    const [data, setData] = useState(['Ringo', 'George', 'John', 'Paul']);
    const updateAnimatedStatus = useEvent((target) => {
        setIsAnimated(target.checked);
    });
    const updateDroppedDownStatus = useEvent((target) => {
        setIsDroppedDown(target.checked);
    });
    const updateDropDownCssClass = useEvent((target) => {
        setDropDownCssClass(target.checked);
    });
    return (<main className="container-fluid">
      <div className="row">
        <div className="col-xs-6">
          <div className="form-check">
            <label htmlFor="isAnimated" className="form-check-label">isAnimated:</label>
            <input id="isAnimated" type="checkbox" defaultChecked={false} onChange={(e) => updateAnimatedStatus(e.target)}/>
          </div>
          <div className="form-check">
            <label htmlFor="isDroppedDown" className="form-check-label">isDroppedDown:</label>
            <input id="isDroppedDown" type="checkbox" defaultChecked={false} onChange={(e) => updateDroppedDownStatus(e.target)}/>
          </div>
          <div className="form-check">
            <label htmlFor="dropDownCssClass" className="form-check-label">dropDownCssClass:</label>
            <input id="dropDownCssClass" type="checkbox" defaultChecked={false} onChange={(e) => updateDropDownCssClass(e.target)}/>
          </div>
        </div>
        <div className="col-xs-6">
          <wjInput.ComboBox itemsSource={data} isAnimated={isAnimated} isDroppedDown={isDroppedDown} dropDownCssClass={dropDownCssClass ? 'custom-dd' : ''}>
          </wjInput.ComboBox>
          <br />
          <wjInput.InputDate isAnimated={isAnimated} dropDownCssClass={dropDownCssClass ? 'custom-dd' : ''}>
          </wjInput.InputDate>
        </div>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
