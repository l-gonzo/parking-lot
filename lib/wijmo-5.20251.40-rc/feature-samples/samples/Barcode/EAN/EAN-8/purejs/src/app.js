import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import { Ean8 } from '@mescius/wijmo.barcode.common';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    let ean8 = new Ean8('#barcode', {
        value: '9031101'
    });
}
