import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { ComboBox, InputMask, InputDate, InputTime, InputNumber, MultiSelect } from '@mescius/wijmo.react.input';
import { Control, isUndefined } from '@mescius/wijmo';
const countries = 'US,UK,Japan,Germany,France,Italy,Russia,China'.split(',');
const colors = 'Black,White,Grey,Red,Green,Blue'.split(',');
function App() {
    // handle form submit and reset events
    const submit = (e) => {
        e.preventDefault();
        e.target.reset();
        alert('The form has been submitted.');
    };
    const reset = (e) => {
        let ctls = e.target.querySelectorAll('.wj-control');
        for (let i = 0; i < ctls.length; i++) {
            let ctl = Control.getControl(ctls[i]);
            if (!isUndefined(ctl.selectedIndex) && ctl.itemsSource != null) {
                ctl.selectedIndex = -1;
            }
            if (!isUndefined(ctl.checkedItems)) {
                ctl.checkedItems = [];
            }
        }
    };
    return (<div className="container-fluid wj-popup">
      <form id="theForm" className="wj-dialog" onSubmit={submit} onReset={reset}>
        <div className="wj-dialog-header" tabIndex={-1}>
          Labeled Input
        </div>
        <div className="wj-dialog-body">
          <div>
            Styled Input Controls
          </div>

          {/* personal information */}
          <div className="wj-labeled-input">
            <ComboBox id="name" autocomplete="name" required/>
            <label htmlFor="name">Name</label>
            <div className="wj-error" tabIndex={-1}>We do need your name...</div>
          </div>
          <div className="wj-labeled-input wide">
            <ComboBox id="email" autocomplete="email" required pattern="\S+@\S+\.\S+"/>
            <label htmlFor="email">E-mail</label>
            <div className="wj-error" tabIndex={-1}>We need a valid e-mail...</div>
          </div>
          <div className="wj-labeled-input">
            <ComboBox id="country" itemsSource={countries} isRequired={false} isEditable={true} text=""/>
            <label htmlFor="country">Country</label>
          </div>
          <div className="wj-labeled-input">
            <InputMask id="card" autocomplete="cc-number" pattern="[0-9]{4} [0-9]{4} [0-9]{4} [0-9]{4}" mask="9999 9999 9999 9999" isRequired={false} value={null}/>
            <label htmlFor="card">Credit Card #</label>
            <div className="wj-error" tabIndex={-1}>Four groups of four digits...</div>
          </div>

          {/* transaction information */}
          <br />
          <div className="wj-labeled-input">
            <InputDate id="date" isRequired={false} value={null}/>
            <label htmlFor="date">Date</label>
          </div>
          <div className="wj-labeled-input">
            <InputTime id="time" isRequired={false} min="8:00" max="18:00" value={null}/>
            <label htmlFor="time">Time</label>
          </div>
          <div className="wj-labeled-input">
            <InputNumber id="qty" isRequired={false} format="n0" step={1} value={null}/>
            <label htmlFor="quantity">Quantity</label>
          </div>
          <div className="wj-labeled-input">
            <InputNumber id="discount" isRequired={false} format="p0" min={0} max={.2} step={.05} value={null}/>
            <label htmlFor="discount">Discount</label>
          </div>
          <div className="wj-labeled-input">
            <MultiSelect id="colors" itemsSource={colors} headerFormat="{count:n0} favorite colors"/>
            <label htmlFor="colors">Favorite Colors</label>
          </div>

          <div>
            Styled Checkboxes, Radio Buttons, and Switches
          </div>
          <div className="wj-labeled-input">
            <input id="theCheckboxForm" type="checkbox" defaultChecked={true}/>
            <label htmlFor="theCheckboxForm">Checkbox</label>
          </div>
          <div className="wj-labeled-input switch">
            <input id="theSwitchForm" type="checkbox"/>
            <label htmlFor="theSwitchForm">Switch</label>
          </div>
          <br />
          <div className="wj-labeled-input">
            <input id="btnRed" type="radio" name="color" defaultChecked={true}/>
            <label htmlFor="btnRed">Red</label>
          </div>
          <div className="wj-labeled-input">
            <input id="btnGreen" type="radio" name="color"/>
            <label htmlFor="btnGreen">Green</label>
          </div>
          <div className="wj-labeled-input">
            <input id="btnBlue" type="radio" name="color"/>
            <label htmlFor="btnBlue">Blue</label>
          </div>
        </div>
        <div className="wj-dialog-footer">
          <button className="btn btn-primary" type="submit">OK</button>
          <button className="btn btn-default wj-hide-cancel" type="reset">Cancel</button>
        </div>
      </form>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
