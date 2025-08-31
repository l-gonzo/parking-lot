import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
import * as input from '@mescius/wijmo.input';
//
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
            // apply new culture to page
            wijmo.changeCulture(sender.selectedItem.key);
        }
    });
    //
    // parse dates
    document.querySelector('#dtBtn').addEventListener('click', () => {
        let text = document.querySelector('#dtIn').value, fmt = document.querySelector('#dtFmt').value, value = wijmo.Globalize.parseDate(text, fmt), output = document.querySelector('#dtOutput');
        //
        output.textContent = wijmo.isDate(value)
            ? 'Parsed OK: ' + wijmo.Globalize.format(value, fmt)
            : '** Could not parse date... **';
    });
    //
    // parse numbers
    document.querySelector('#numBtn').addEventListener('click', () => {
        let text = document.querySelector('#numIn').value, fmt = document.querySelector('#numFmt').value, value = wijmo.Globalize.parseFloat(text, fmt), output = document.querySelector('#numOutput');
        //
        output.textContent = wijmo.isNumber(value)
            ? 'Parsed OK: ' + wijmo.Globalize.format(value, fmt)
            : '** Could not parse number... **';
    });
    //init en culture
    wijmo.changeCulture("en");
}
