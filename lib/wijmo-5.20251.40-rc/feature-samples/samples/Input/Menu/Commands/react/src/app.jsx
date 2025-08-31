import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    const [tax, setTax] = useState(0.0825);
    const [command, setCommand] = useState({ executeCommand: () => { } });
    useEffect(() => {
        setCommand({
            // execute the command
            executeCommand: (arg) => {
                arg = wijmo.changeType(arg, wijmo.DataType.Number, undefined);
                if (wijmo.isNumber(arg)) {
                    setTax(tax + arg);
                }
            },
            // check if a command can be executed
            canExecuteCommand: (arg) => {
                arg = wijmo.changeType(arg, wijmo.DataType.Number, undefined);
                if (wijmo.isNumber(arg)) {
                    let val = tax + arg;
                    return val >= 0 && val <= 1;
                }
                return false;
            }
        });
    }, [tax]);
    const valueChanged = useEvent((sender) => {
        setTax(sender.value);
    });
    return (<div className="container-fluid">
      <div className="form-group">
        <label htmlFor="currentTax">Current Tax</label>
        <wjInput.InputNumber id="currentTax" format="p2" min={0} max={1} step={0.025} value={tax} valueChanged={valueChanged}>
        </wjInput.InputNumber>
      </div>
      <div className="form-group">
        <label htmlFor="changeTax">Change Tax</label>
        <wjInput.Menu header="Tax Commands" id="changeTax" command={command}>
          <wjInput.MenuItem cmd={command} cmdParam={0.50}>
            Increment by 50%
          </wjInput.MenuItem>
          <wjInput.MenuItem cmd={command} cmdParam={0.25}>
            Increment by 25%
          </wjInput.MenuItem>
          <wjInput.MenuItem cmd={command} cmdParam={0.05}>
            Increment by 5%
          </wjInput.MenuItem>
          <wjInput.MenuSeparator></wjInput.MenuSeparator>
          <wjInput.MenuItem cmd={command} cmdParam={-0.05}>
            Decrement by 5%
          </wjInput.MenuItem>
          <wjInput.MenuItem cmd={command} cmdParam={-0.25}>
            Decrement by 25%
          </wjInput.MenuItem>
          <wjInput.MenuItem cmd={command} cmdParam={-0.50}>
            Decrement by 50%
          </wjInput.MenuItem>
        </wjInput.Menu>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
