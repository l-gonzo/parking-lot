import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import { Gs1DataBarTruncated } from '@mescius/wijmo.barcode.composite';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    let barcode = new Gs1DataBarTruncated('#barcode', {
        value: '(01)20012345678909'
    });
}
