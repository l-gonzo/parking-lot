import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import * as wjMultiRow from '@mescius/wijmo.grid.multirow';
import * as wjGridFilter from '@mescius/wijmo.grid.filter';
import { generateAppData } from './data';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    let appData = generateAppData();
    let filterMultirow = new wjMultiRow.MultiRow('#filterMultirow', {
        itemsSource: appData.orders,
        layoutDefinition: appData.ldThreeLines
    });
    let filter = new wjGridFilter.FlexGridFilter(filterMultirow);
}
