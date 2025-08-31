import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import { Pdf417 } from '@mescius/wijmo.barcode.composite';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    let barcode = new Pdf417('#barcode', {
        value: 'This is a PDF417 barcode',
        autoWidthZoom: 2
    });
}
