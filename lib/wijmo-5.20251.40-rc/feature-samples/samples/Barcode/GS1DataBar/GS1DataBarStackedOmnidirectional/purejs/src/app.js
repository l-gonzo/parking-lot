import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import { Gs1DataBarStackedOmnidirectional } from '@mescius/wijmo.barcode.composite';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    let barcode = new Gs1DataBarStackedOmnidirectional('#barcode', {
        value: '(01)20012345678909'
    });
}
