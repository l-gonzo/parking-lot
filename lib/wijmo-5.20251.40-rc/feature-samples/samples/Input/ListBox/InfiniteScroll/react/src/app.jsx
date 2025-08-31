import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { data } from './data';
function App() {
    const setupScrolling = useEvent((ctrl) => {
        // add elements when the user scrolls to the bottom of the list
        ctrl.hostElement.addEventListener('scroll', (e) => {
            let el = e.target;
            //
            // near the bottom?
            if (el.scrollTop + el.clientHeight > el.scrollHeight - 20) {
                //
                // add five elements to the list
                let arr = ctrl.itemsSource;
                for (let i = 0; i < 5; i++) {
                    arr.push('item ' + arr.length);
                }
                //
                // refresh the list and keep the scroll top
                let top = el.scrollTop;
                ctrl.collectionView.refresh();
                el.scrollTop = top;
                //
                // show how many items we have
                let cnt = document.querySelector('#count');
                if (cnt) {
                    cnt.textContent = `The list now has ${arr.length} items.`;
                }
            }
        });
    });
    return (<main className="container-fluid">
      <wjInput.ListBox initialized={setupScrolling} itemsSource={data}>
      </wjInput.ListBox>
      <p id="count"></p>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
