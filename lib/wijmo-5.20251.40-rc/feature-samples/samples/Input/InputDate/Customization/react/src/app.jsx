import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as input from '@mescius/wijmo.input';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { getHoliday } from './data';
// change InpuDate icon to a calendar instead of a down arrow (applies to all InputDate controls)
input.InputDate.controlTemplate = '<div style="position:relative" class="wj-template">' +
    '<div class="wj-input">' +
    '<div class="wj-input-group wj-input-btn-visible">' +
    '<input wj-part="input" type="text" class="wj-form-control" />' +
    '<span wj-part="btn" class="wj-input-group-btn" tabindex="-1">' +
    '<button class="wj-btn wj-btn-default" type="button" tabindex="-1">' +
    '<span class="wj-glyph-calendar"></span>' +
    '</button>' +
    '</span>' +
    '</div>' +
    '</div>' +
    '<div wj-part="dropdown" class="wj-content wj-dropdown-panel" ' +
    'style="display:none;position:absolute;z-index:100">' +
    '</div>' +
    '</div>';
// change the format used to show current month/year (affects all InputDate and Calendar controls)
wijmo.culture.Globalize.calendar.patterns['y'] = 'MMMM yyyy';
function App() {
    const [value, setValue] = useState();
    const onInitialized = useEvent((sender) => {
        setValue(sender.value);
        sender.calendar.formatItem.addHandler((sender, e) => {
            let weekday = e.data.getDay(), holiday = getHoliday(e.data);
            wijmo.toggleClass(e.item, 'date-weekend', weekday == 0 || weekday == 6);
            wijmo.toggleClass(e.item, 'date-holiday', holiday != null);
            e.item.title = holiday || '';
        });
    });
    const formatDateTime = (value) => {
        return wijmo.Globalize.format(value, 'D');
    };
    const onValueChanged = useEvent((sender) => {
        setValue(sender.value);
    });
    return (<main className="container-fluid">
      <wjInput.InputDate initialized={onInitialized} valueChanged={onValueChanged}/>
      <div>
        The current date is <b>{formatDateTime(value)}</b>.
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
