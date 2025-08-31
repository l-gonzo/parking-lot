import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import { QrCode } from '@mescius/wijmo.barcode.common';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    let qrCode = new QrCode('#barcode', {
        value: 'https://en.wikipedia.org/wiki/QR_code'
    });
}
