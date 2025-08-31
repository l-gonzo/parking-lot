import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import * as wjMultiRow from '@mescius/wijmo.grid.multirow';
import { generateAppData } from './data';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    let appData = generateAppData();
    var styleMultirow = new wjMultiRow.MultiRow('#styleMultirow', {
        itemsSource: appData.orders,
        layoutDefinition: appData.ldThreeLines
    });
}
