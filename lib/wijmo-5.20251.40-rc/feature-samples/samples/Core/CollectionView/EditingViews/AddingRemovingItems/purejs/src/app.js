import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import * as wijmo from '@mescius/wijmo';
import * as grid from '@mescius/wijmo.grid';
import { getData } from './data';
document.readyState === 'complete' ? init() : window.onload = init;
function init() {
    // create a CollectionView
    let view = new wijmo.CollectionView(getData(), {
        sortDescriptions: ['country']
    });
    // create grid for editing
    let theGrid = new grid.FlexGrid('#theGrid', {
        itemsSource: view,
        allowAddNew: true,
        allowDelete: true
    });
}
