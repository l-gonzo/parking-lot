import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGrid from '@mescius/wijmo.react.grid';
import * as wjcCore from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { data } from './data';
function App() {
    const popupRef = useRef(null);
    const initializeGrid = useEvent((flex) => {
        flex.hostElement.addEventListener("keydown", (e) => {
            let view = flex.collectionView;
            // looking for ctrl+Delete
            if (e.ctrlKey &&
                e.keyCode == wjcCore.Key.Delete &&
                view.currentItem) {
                // prevent the grid from getting the key
                e.preventDefault();
                // confirm row deletion
                popupRef.current.show(true, (sender) => {
                    // delete the row
                    if (sender.dialogResult == "wj-hide-ok") {
                        view.remove(view.currentItem);
                    }
                    // return focus to the grid
                    flex.focus();
                });
            }
        }, true);
    });
    const initPopup = useEvent((popup) => {
        popupRef.current = popup;
    });
    return (<main className="container-fluid">
      <wjGrid.FlexGrid allowAddNew={true} initialized={initializeGrid} itemsSource={data}/>
      <wjInput.Popup className="modal-content" initialized={initPopup}>
        <div className="modal-header">Deleting Row</div>
        <div className="modal-body">Do you really want to delete this row?</div>
        <div className="modal-footer">
          <button className="btn btn-primary wj-hide-ok">Yes</button>
          <button className="btn btn-default wj-hide">No</button>
        </div>
      </wjInput.Popup>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
