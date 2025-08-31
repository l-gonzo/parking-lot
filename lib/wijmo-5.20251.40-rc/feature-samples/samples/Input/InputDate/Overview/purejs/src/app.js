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
    // a regular input date
    let theDate = new input.InputDate('#theDate', {
        valueChanged: () => showCurrentDate(theDate)
    });
    showCurrentDate(theDate);
    //
    document.querySelector("#theDatePCN").addEventListener('click', (e) => {
        theDate.preserveCalendarNavigation = e.target.checked;
    });
    //
    // you can clear this one
    let theDateNotRequired = new input.InputDate('#theDateNotRequired', {
        isRequired: false,
        value: null,
        placeholder: 'Your birth date (optional)'
    });
    let fixedDate = new Date('2011-11-08');
    //
    // readOnly control
    let theDateReadOnly = new input.InputDate('#theDateReadOnly', {
        isReadOnly: true,
        showDropDownButton: false,
        value: fixedDate,
    });
    //
    // readOnly control
    let theDateDisabled = new input.InputDate('#theDateDisabled', {
        isDisabled: true,
        showDropDownButton: false,
        value: fixedDate,
    });
    //
    // show the currently selected date
    function showCurrentDate(ctrl) {
        let el = document.querySelector('#theDateOutput');
        el.textContent = wijmo.Globalize.format(ctrl.value, 'D');
    }
}
