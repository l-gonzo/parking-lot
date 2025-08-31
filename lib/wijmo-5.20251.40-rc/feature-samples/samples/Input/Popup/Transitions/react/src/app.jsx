import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    const frmLoginPopupRef = useRef(null);
    const initLoginForm = useEvent((popup) => {
        frmLoginPopupRef.current = popup;
    });
    const shown = useEvent((popup) => {
        wijmo.toggleClass(popup.hostElement, 'custom-animation-visible', true);
    });
    const hiding = useEvent((popup) => {
        wijmo.toggleClass(popup.hostElement, 'custom-animation-visible', false);
    });
    return (<main className="container-fluid">
      <button className="btn btn-primary btn-space" onClick={e => frmLoginPopupRef.current.show(true)}>
        Log In
      </button>

      <wjInput.Popup className="custom-animation" fadeIn={false} shown={shown} hiding={hiding} initialized={initLoginForm}>
        <form>
          <h4 className="modal-header">
            Log in
            <button type="button" className="close wj-hide">&times;</button>
          </h4>
          <div className="modal-body">
            <label>
              Email:
              <input className="form-control" required type="email"/>
            </label>
            <br />
            <label>
              Password:
              <input className="form-control" type="password" required pattern=".{4,}" title="Please enter 4 characters or more."/>
            </label>
            <br />
          </div>
          <div className="modal-footer">
            <button className="btn btn-primary" type="submit">
              Log in
            </button>
          </div>
        </form>
      </wjInput.Popup>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
