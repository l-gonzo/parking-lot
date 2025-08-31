import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import { MicroPdf417 } from '@mescius/wijmo.barcode.composite';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    let barcode = new MicroPdf417('#barcode', {
        value: 'This is a MicroPDF417 barcode'
    });
}
