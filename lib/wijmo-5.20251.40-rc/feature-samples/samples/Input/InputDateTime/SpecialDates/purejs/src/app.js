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
    let today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayWeekday = today.getDay();
    let shift;
    switch (todayWeekday) {
        case 0:
            shift = 5;
            break;
        case 6:
            shift = 6;
            break;
        default:
            shift = 7;
    }
    const lastServiceDate = new Date();
    lastServiceDate.setHours(0, 0, 0, 0);
    lastServiceDate.setDate(lastServiceDate.getDate() + shift);
    //
    // edit date and time using an InputDateTime
    const theInputDateTime = new input.InputDateTime('#theInputDateTime', {
        valueChanged: (sender) => showDateTime(sender.value),
    });
    //
    // initialize the date/time value
    const dt = new Date();
    dt.setHours(17, 30, 0);
    theInputDateTime.value = dt;
    //
    // format items in the InputDate's calendar (apply styles to weekends and holidays)
    theInputDateTime.calendar.formatItem.addHandler((sender, e) => {
        const weekday = e.data.getDay();
        //
        const isWeekend = weekday == 0 || weekday == 6;
        wijmo.toggleClass(e.item, 'date-weekend', weekday == 0 || weekday == 6);
        const isOldDate = e.data < today;
        wijmo.toggleClass(e.item, 'date-old', !isWeekend && isOldDate);
        //
        // is one of the first five working days
        const isServiceDate = e.data > today && e.data <= lastServiceDate;
        wijmo.toggleClass(e.item, 'date-available', !isWeekend && !isOldDate && isServiceDate);
    });
    //
    // show changes
    function showDateTime(value) {
        let el = document.querySelector('#dateTime');
        el.textContent = wijmo.Globalize.format(value, 'F');
    }
    //
}
