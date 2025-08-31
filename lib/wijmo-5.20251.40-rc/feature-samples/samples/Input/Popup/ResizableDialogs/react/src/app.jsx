import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    const frmLoginPopupRef = useRef(null);
    const initLoginForm = useEvent((popup) => {
        frmLoginPopupRef.current = popup;
    });
    return (<main className="container-fluid">
      <button className="btn btn-primary btn-space" onClick={e => frmLoginPopupRef.current.show(true)}>
        Log In
      </button>
      <wjInput.Popup isDraggable={true} isResizable={true} initialized={initLoginForm}>
          <form>
            <div className="wj-dialog-header">
              Log in
              <button type="button" tabIndex={-1} className="close wj-hide">&times;</button>
            </div>
            <div className="wj-dialog-body">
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
            <div className="wj-dialog-footer">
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
