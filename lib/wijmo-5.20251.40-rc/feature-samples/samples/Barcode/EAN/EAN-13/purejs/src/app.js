import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import { Ean13 } from '@mescius/wijmo.barcode.common';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    let barcode = new Ean13('#barcode', {
        value: '963850741111',
        addOn: 86
    });
}
