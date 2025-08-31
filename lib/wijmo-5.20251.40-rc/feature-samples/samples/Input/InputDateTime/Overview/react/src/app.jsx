import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
const formats = ['g', 'dd-MMM-yy hh:mm tt', 'dd-MMMM HH:mm', 'yyyy-MM-dd HH:mm:ss'];
function App() {
    const [format, setFormat] = useState('g');
    const [date, setDate] = useState(null);
    useEffect(() => {
        let newDate = new Date();
        newDate.setHours(17, 30, 0);
        setDate(newDate);
    }, []);
    const formatDateTime = (value) => {
        return wijmo.Globalize.format(value, 'F');
    };
    const onValueChanged = useEvent((sender) => {
        setDate(sender.value);
    });
    const textChanged = useEvent((sender) => {
        const format = sender.text || 'g';
        setFormat(format);
    });
    return (<div className="container-fluid">
      <div className="form-group">
        <label htmlFor="theInputDateTime">InputDateTime:</label>
        <wjInput.InputDateTime id="theInputDateTime" value={date} format={format} valueChanged={onValueChanged}>
        </wjInput.InputDateTime>
      </div>
      <div className="form-group">
        <label htmlFor="theFormatCombo">Format:</label>
        <wjInput.ComboBox id="theFormatCombo" initialized={(cb) => cb.selectedIndex = -1} itemsSource={formats} isRequired={false} isEditable={true} textChanged={textChanged}>
        </wjInput.ComboBox>
        <span>(default: "g")</span>
      </div>
      <div>
        The current date/time is:<b>{formatDateTime(date)}</b>.
      </div>
      <div className="form-group">
        <label htmlFor="theInputDateTimeReadOnly">ReadOnly:</label>
        <wjInput.InputDateTime id="theInputDateTimeReadOnly" value={date} format={format} isReadOnly={true} showDropDownButton={false}>
        </wjInput.InputDateTime>
      </div>
      <div className="form-group">
        <label htmlFor="withPlaceholder">with Placeholder:</label>
        <wjInput.InputDateTime id="withPlaceholder" initialized={(inp) => inp.value = null} format={format} placeholder="Select date and time">
        </wjInput.InputDateTime>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
