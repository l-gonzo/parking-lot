import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import { JapanesePostal } from '@mescius/wijmo.barcode.specialized';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    let barcode = new JapanesePostal('#barcode', {
        value: '6540123789-A-K-Z'
    });
}
