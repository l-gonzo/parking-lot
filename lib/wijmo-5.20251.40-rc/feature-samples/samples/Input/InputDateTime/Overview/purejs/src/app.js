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
    const formats = ['g', 'dd-MMM-yy hh:mm tt', 'dd-MMMM HH:mm', 'yyyy-MM-dd HH:mm:ss'];
    //
    // edit date and time using an InputDateTime
    const theInputDateTime = new input.InputDateTime('#theInputDateTime', {
        valueChanged: (sender) => showDateTime(sender.value)
    });
    //
    // readOnly InputDateTime control
    const theInputDateTimeReadOnly = new input.InputDateTime('#theInputDateTimeReadOnly', {
        isReadOnly: true,
        showDropDownButton: false,
    });
    //
    // InputDateTime control with Placeholder
    const withPlaceholder = new input.InputDateTime('#withPlaceholder', {
        placeholder: "Select date and time",
        value: null,
    });
    //
    // initialize the date/time value
    const dt = new Date();
    dt.setHours(17, 30, 0);
    theInputDateTime.value = dt;
    theInputDateTimeReadOnly.value = dt;
    //
    // show changes
    function showDateTime(value) {
        let el = document.querySelector('#dateTime');
        el.textContent = wijmo.Globalize.format(value, 'F');
        theInputDateTimeReadOnly.value = value;
    }
    //
    const theFormatString = new input.ComboBox('#theFormatCombo', {
        textChanged: (sender) => {
            const format = sender.text || 'g';
            theInputDateTime.format = format;
            theInputDateTimeReadOnly.format = format;
            withPlaceholder.format = format;
        },
        isRequired: false,
        isEditable: true,
        itemsSource: formats,
        selectedIndex: -1,
    });
}
