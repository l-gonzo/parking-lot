import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import { FlexGrid } from '@mescius/wijmo.grid';
import * as wjInput from '@mescius/wijmo.input';
document.readyState === 'complete' ? init() : window.onload = init;
function init() {
    // generate some random data
    var countries = 'US,Germany,UK,Japan,Italy,Greece'.split(','), data = [];
    for (var i = 0; i < countries.length; i++) {
        data.push({
            id: i,
            country: countries[i],
            downloads: Math.round(Math.random() * 20000),
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000
        });
    }
    var theGrid = new FlexGrid('#theGrid', {
        deferResizing: true,
        autoGenerateColumns: false,
        columns: [
            { binding: 'id', header: 'ID', width: 80 },
            { binding: 'country', header: 'Country' },
            { binding: 'sales', header: 'Sales' },
            { binding: 'expenses', header: 'Expenses' }
        ],
        itemsSource: data
    });
    // pick Resize Mode
    var allowResizing = new wjInput.ComboBox('#columnResize', {
        itemsSource: 'None,Columns,Rows,Both,ColumnsAllCells,RowsAllCells,BothAllCells,ColumnsOverflow,RowsOverflow,BothOverflow,ColumnsAllCellsOverflow,RowsAllCellsOverflow,BothAllCellsOverflow'.split(','),
        text: 'Columns',
        textChanged: function () {
            theGrid.allowResizing = allowResizing.selectedValue;
        }
    });
}
