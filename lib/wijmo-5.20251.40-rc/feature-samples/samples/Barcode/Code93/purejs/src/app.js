import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import { Code93 } from '@mescius/wijmo.barcode.specialized';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    let barcode = new Code93('#barcode', {
        value: 'CODE93',
        checkDigit: true,
        autoWidthZoom: 2
    });
}
