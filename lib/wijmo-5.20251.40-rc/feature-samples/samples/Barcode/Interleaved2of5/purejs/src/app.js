import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import { Interleaved2of5 } from '@mescius/wijmo.barcode.specialized';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    let barcode = new Interleaved2of5('#barcode', {
        value: '1234567895',
        autoWidthZoom: 2
    });
}
