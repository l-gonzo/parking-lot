import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
import * as input from '@mescius/wijmo.input';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    //
    // edit date and time using an InputDateTime
    const theInputDateTime = new input.InputDateTime('#theInputDateTime', {
        valueChanged: (sender) => showDateTime(sender.value),
        itemValidator: (date) => validate(date)
    });
    //
    // initialize the date/time value
    const dt = new Date();
    dt.setHours(17, 30, 0);
    theInputDateTime.value = dt;
    //
    // show changes
    function showDateTime(value) {
        let el = document.querySelector('#dateTime');
        el.textContent = wijmo.Globalize.format(value, 'F');
    }
    //
    // disable weekends
    function validate(date) {
        const weekday = date.getDay();
        return weekday != 0 && weekday != 6;
    }
}
