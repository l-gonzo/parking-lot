import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import { Gs1DataBarExpandedStacked } from '@mescius/wijmo.barcode.composite';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    let barcode = new Gs1DataBarExpandedStacked('#barcode', {
        value: '(01)00012345678905(10)ABC123',
        autoWidthZoom: 2
    });
}
