import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
import * as input from '@mescius/wijmo.input';
//cultures
import "@mescius/wijmo.cultures/wijmo.culture.en";
import "@mescius/wijmo.cultures/wijmo.culture.en-GB";
import "@mescius/wijmo.cultures/wijmo.culture.es";
import "@mescius/wijmo.cultures/wijmo.culture.de";
import "@mescius/wijmo.cultures/wijmo.culture.it";
import "@mescius/wijmo.cultures/wijmo.culture.fr";
import "@mescius/wijmo.cultures/wijmo.culture.pt";
import "@mescius/wijmo.cultures/wijmo.culture.ru";
import "@mescius/wijmo.cultures/wijmo.culture.ja";
import "@mescius/wijmo.cultures/wijmo.culture.ko";
import "@mescius/wijmo.cultures/wijmo.culture.zh";
wijmo.changeCulture("en");
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    // select culture
    let theCulture = new input.ComboBox('#theCulture', {
        displayMemberPath: 'name',
        itemsSource: [
            { name: 'English (US)', key: 'en' },
            { name: 'English (UK)', key: 'en-GB' },
            { name: 'Spanish', key: 'es' },
            { name: 'German', key: 'de' },
            { name: 'Italian', key: 'it' },
            { name: 'French', key: 'fr' },
            { name: 'Portuguese', key: 'pt' },
            { name: 'Russian', key: 'ru' },
            { name: 'Japanese', key: 'ja' },
            { name: 'Korean', key: 'ko' },
            { name: 'Chinese', key: 'zh-CN' }
        ],
        selectedIndexChanged: (sender) => {
            wijmo.changeCulture(sender.selectedItem.key)
                .then(() => updateTables());
        }
    });
    //
    // initialize value and precision
    let theValue = new input.InputNumber('#theValue', {
        value: 1234.5678,
        step: 1,
        valueChanged: updateTables
    });
    let thePrecision = new input.InputNumber('#thePrecision', {
        value: 2,
        step: 1,
        min: 0,
        max: 10,
        valueChanged: updateTables
    });
    //
    // update the tables
    updateTables();
    //
    function updateTables() {
        // update dates
        let theDate = new Date(), rows = document.body.querySelectorAll('#tblDates tbody tr');
        //
        for (let i = 0; i < rows.length; i++) {
            let cells = rows[i].children, fmt = cells[0].textContent;
            //
            cells[2].textContent = wijmo.Globalize.format(theDate, fmt);
        }
        //
        // update numbers
        rows = document.body.querySelectorAll('#tblNumbers tbody tr');
        for (let i = 0; i < rows.length; i++) {
            let cells = rows[i].children, fmt = cells[0].textContent.replace('*', thePrecision.value.toString());
            //
            cells[2].textContent = wijmo.Globalize.format(theValue.value, fmt);
        }
    }
}
