import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
const loadItems = (arr, cnt) => {
    for (let i = 0; i < cnt; i++) {
        arr.push('item ' + (arr.length + 1));
    }
    return arr;
};
const theList = loadItems([], 10);
function App() {
    const initialized = useEvent((combo, e) => {
        combo.dropDown.addEventListener('scroll', (e) => {
            // stop adding items when the list reaches 2,000 items
            if (theList.length < 2000) {
                let list = e.target;
                // if the user scrolled near the bottom of the list
                if (list.scrollTop + list.clientHeight + 100 > list.scrollHeight) {
                    // save scroll top, add items, refresh list, restore scroll top
                    let top = list.scrollTop;
                    loadItems(theList, 5);
                    combo.collectionView.refresh();
                    list.scrollTop = top;
                }
            }
        });
    });
    return (<main className="container-fluid">
      <wjInput.ComboBox itemsSource={theList} initialized={initialized}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
