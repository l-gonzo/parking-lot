import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import { FlexGrid, HeadersVisibility } from '@mescius/wijmo.grid';
document.readyState === 'complete' ? init() : window.onload = init;
function init() {
    // create some random data
    var countries = 'US,Germany,UK,Japan,Sweden,Norway,Denmark'.split(',');
    var data = [];
    for (var i = 0; i < countries.length; i++) {
        data.push({
            id: i,
            country: countries[i],
            active: i % 5 != 0,
            downloads: Math.round(Math.random() * 200000),
            sales: Math.random() * 100000,
            expenses: Math.random() * 50000
        });
    }
    // default clipboard behavior
    var grid = new FlexGrid('#theGrid', {
        autoGenerateColumns: false,
        itemsSource: data,
        columns: [
            { binding: 'id', header: 'ID', isReadOnly: true },
            { binding: 'country', header: 'Country' },
            { binding: 'active', header: 'Active' },
            { binding: 'downloads', header: 'Downloads' },
            { binding: 'sales', header: 'Sales' },
            { binding: 'expenses', header: 'Expenses' }
        ],
        copying: function (s, e) {
            var selRng = grid.selection, readOnlyCells = [];
            // check if cells in the selected range are read only
            for (var row = selRng.topRow; row <= selRng.bottomRow; row++) {
                for (var col = selRng.leftCol; col <= selRng.rightCol; col++) {
                    var cell = grid.cells.getCellElement(row, col);
                    if (cell && grid.columns[col].isReadOnly)
                        readOnlyCells.push({ row: row, col: col });
                }
            }
            // show popup if a cell read-only is selected
            if (readOnlyCells.length > 0) {
                var popup = document.getElementById('thePopup');
                popup.classList.add('add-popup');
                setTimeout(function () {
                    popup.classList.remove('add-popup');
                }, 3000);
            }
        }
    });
    // read-only, copy headers as well as data
    new FlexGrid('#theCustomGrid', {
        copyHeaders: HeadersVisibility.Column,
        isReadOnly: true,
        alternatingRowStep: 0,
        itemsSource: data
    });
}
