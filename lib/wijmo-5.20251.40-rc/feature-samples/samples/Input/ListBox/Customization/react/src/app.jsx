import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
const glyphs = ['asterisk', 'calendar', 'check', 'circle', 'clock', 'diamond', 'down',
    'down-left', 'down-right', 'file', 'filter', 'left', 'minus', 'pencil', 'plus', 'right',
    'square', 'step-backward', 'step-forward', 'up', 'up-left', 'up-right'];
function App() {
    const [selectedItem, setSelectedItem] = useState('asterisk');
    const [listBox, setListBox] = useState({});
    const onInitialized = useEvent((listBox) => {
        setListBox(listBox);
        listBox.invalidate();
    });
    const onSelectedIndexChanged = useEvent((sender) => {
        setSelectedItem(sender.selectedValue);
    });
    return (<main className="container-fluid">
      <div className="row">
        <p>
          This ListBox uses a <b>wjItemTemplate</b> <i>render prop</i> to
          customize the display of the items in the list.
        </p>
      </div>
      <div className="row">
        <div className="col-xs-4">
          <wjInput.ListBox displayMemberPath="country" itemsSource={glyphs} selectedIndexChanged={onSelectedIndexChanged} initialized={onInitialized} wjItemTemplate={(context) => (<div>
                <div className="wj-glyph">
                  <span className={`wj-glyph-${context.item}`}></span>
                </div>
                {context.item}
              </div>)}>
          </wjInput.ListBox>
        </div>
        <div className="col-xs-8">
          <h1>
            <span className={'wj-glyph-' + selectedItem}></span>
          </h1>
        </div>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
