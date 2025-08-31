import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    const menuItemClicked = useEvent((menu) => {
        alert(`You selected option **${menu.selectedIndex}** from menu **${menu.header}**`);
    });
    return (<div className="container-fluid">
      <wjInput.Menu header="File" itemClicked={menuItemClicked}>
        <wjInput.MenuItem>
          <span className="glyphicon glyphicon-asterisk"></span>&nbsp;&nbsp;
          <b>New</b>
          <br />
          <small><i>create a new file</i></small>
        </wjInput.MenuItem>
        <wjInput.MenuItem>
          <span className="glyphicon glyphicon-folder-open"></span>&nbsp;&nbsp;
          <b>Open</b>
          <br />
          <small><i>open an existing file or folder</i></small>
        </wjInput.MenuItem>
        <wjInput.MenuItem>
          <span className="glyphicon glyphicon-floppy-disk"></span>&nbsp;&nbsp;
          <b>Save</b>
          <br />
          <small><i>save the current file</i></small>
        </wjInput.MenuItem>
        <wjInput.MenuSeparator></wjInput.MenuSeparator>
        <wjInput.MenuItem>
          <span className="glyphicon glyphicon-remove"></span>&nbsp;&nbsp;
          <b>Exit</b>
          <br />
          <small><i>exit the application</i></small>
        </wjInput.MenuItem>
      </wjInput.Menu>

      <wjInput.Menu header="Edit" itemClicked={menuItemClicked}>
        <wjInput.MenuItem>
          <span className="glyphicon glyphicon-scissors"></span>&nbsp;&nbsp;
          <b>Cut</b>
          <br />
          <small><i>move the current selection to the clipboard</i></small>
        </wjInput.MenuItem>
        <wjInput.MenuItem>
          <span className="glyphicon glyphicon-copy"></span>&nbsp;&nbsp;
          <b>Copy</b>
          <br />
          <small><i>copy the current selection to the clipboard</i></small>
        </wjInput.MenuItem>
        <wjInput.MenuItem>
          <span className="glyphicon glyphicon-paste"></span>&nbsp;&nbsp;
          <b>Paste</b>
          <br />
          <small><i>insert clipboard content at the cursor position</i></small>
        </wjInput.MenuItem>
      </wjInput.Menu>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
