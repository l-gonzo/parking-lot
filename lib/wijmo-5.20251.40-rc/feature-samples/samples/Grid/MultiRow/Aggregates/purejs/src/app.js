import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import { GroupRow } from '@mescius/wijmo.grid';
import { MultiRow } from '@mescius/wijmo.grid.multirow';
import { getGroupedData, getLayoutDefinition } from './data';
document.readyState === 'complete' ? init() : window.onload = init;
function init() {
    // create the MultiRow
    let theMultiRow = new MultiRow('#theMultiRow', {
        itemsSource: getGroupedData(200),
        layoutDefinition: getLayoutDefinition(),
        multiRowGroupHeaders: true
    });
    // start collapsed
    theMultiRow.collapseGroupsToLevel(1);
    // toggle multiRowGroupHeaders
    document.getElementById('cbMultiRowGroupHeaders').addEventListener('click', function (e) {
        theMultiRow.multiRowGroupHeaders = e.target.checked;
    });
    //
    // Push aggregate rows as per Multirow's layout definition
    theMultiRow.columnFooters.rows.push(new GroupRow());
    theMultiRow.columnFooters.rows.push(new GroupRow());
    theMultiRow.bottomLeftCells.setCellData(1, 0, 'Σ');
}
