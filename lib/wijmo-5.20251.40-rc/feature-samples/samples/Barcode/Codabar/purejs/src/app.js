import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import { Codabar } from '@mescius/wijmo.barcode.common';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    let barcode = new Codabar('#barcode', {
        value: 'A15126893B',
        autoWidthZoom: 2
    });
}
