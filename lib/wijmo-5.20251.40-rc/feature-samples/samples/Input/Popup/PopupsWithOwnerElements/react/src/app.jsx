import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    const btnClickBlurRef = useRef(null);
    const btnClickClickRef = useRef(null);
    const btnClickNoneRef = useRef(null);
    const initClickBlurPopup = useEvent((popup) => {
        popup.owner = btnClickBlurRef.current;
    });
    const initClickClickPopup = useEvent((popup) => {
        popup.owner = btnClickClickRef.current;
    });
    const initClickNonePopup = useEvent((popup) => {
        popup.owner = btnClickNoneRef.current;
    });
    return (<main className="container-fluid">
      <h4>Show on Click, Hide on Blur</h4>
      <button className="btn btn-primary" ref={btnClickBlurRef}>
        Show the Popover
      </button>
      <wjInput.Popup showTrigger="Click" hideTrigger="Blur" initialized={initClickBlurPopup} className="popover">
        <h3 className="popover-title">
          Title
        </h3>
        <div className="popover-content">
          Hello Popup<br />
          This is a multi-line message! This is a long line in my popover, which uses Bootstrap's
          'popover-content' style.
        </div>
      </wjInput.Popup>
      <hr />
      <h4>Show on Click, Hide on Click</h4>
      <button className="btn btn-primary" ref={btnClickClickRef}>
        Show the Popover
      </button>
      <wjInput.Popup showTrigger="Click" hideTrigger="Click" initialized={initClickClickPopup} className="popover">
        <h3 className="popover-title">
          Title
        </h3>
        <div className="popover-content">
          Hello Popup<br />
          This is a multi-line message!
          This is a long line in my popover, which uses Boostrap's 'popover-content' style.
        </div>
      </wjInput.Popup>

      <hr />

      <h4>Show on Click, Hide with Code</h4>
      <button className="btn btn-primary" ref={btnClickNoneRef}>
        Show the Popover
      </button>

      <wjInput.Popup showTrigger="Click" hideTrigger="None" initialized={initClickNonePopup} className="popover">
        <h3 className="popover-title">
          Title
        </h3>
        <div className="popover-content">
          <form name="popoverForm">
            <p>
              Hello Popup<br />
              This is a multi-line message!</p>
            <pre>2 + 3 = <span className="">5</span></pre>
            <div className="form-group">
              <div className="input-group">
                <div className="input-group-addon">@</div>
                <input className="form-control" type="email" placeholder="Enter email"/>
              </div>
            </div>
            <div className="form-actions">
              <button className="btn btn-danger wj-hide">Close</button>
              <button className="btn btn-primary wj-hide-ok">Save changes</button>
            </div>
          </form>
        </div>
      </wjInput.Popup>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
