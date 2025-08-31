import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import { Code128 } from '@mescius/wijmo.barcode.common';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    let barcode = new Code128('#barcode', {
        value: 'Code128Demo',
        autoWidthZoom: 2
    });
}
