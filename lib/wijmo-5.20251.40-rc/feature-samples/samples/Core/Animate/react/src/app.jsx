import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    const controlRef = useRef(null);
    const animate = useEvent(() => {
        wijmo.animate((pct) => {
            //
            // calculate transform for given percent (zero to one)
            let xform = '';
            if (pct < 1) {
                if (pct > 0.5)
                    pct = pct - 1;
                xform = 'rotateY( ' + (pct * 180) + 'deg)';
            }
            //
            // apply the transform to the grid element
            controlRef.current.hostElement.style.transform = xform;
        }, 2000); // animate for two seconds
    });
    const initialized = useEvent((control) => {
        controlRef.current = control;
    });
    return (<div className="container-fluid">
      <button className="btn btn-default" onClick={animate}>
        Flip the Grid
      </button>
      <wjGrid.FlexGrid itemsSource={data} initialized={initialized}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
