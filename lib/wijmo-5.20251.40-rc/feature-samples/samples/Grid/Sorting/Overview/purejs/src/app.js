import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import * as wjGrid from '@mescius/wijmo.grid';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    //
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
    //
    var theGrid = new wjGrid.FlexGrid('#theGrid', {
        deferResizing: true,
        sortOrder: wjGrid.SortOrder.AscDesc,
        autoGenerateColumns: false,
        columns: [
            { binding: 'id', header: 'ID', width: 60, allowSorting: false },
            { binding: 'country', header: 'Country', sortOrder: wjGrid.SortOrder.AscDescNone },
            { binding: 'sales', header: 'Sales', sortOrder: 'DescAsc' },
            { binding: 'expenses', header: 'Expenses' }
        ],
        itemsSource: data
    });
    //
    document.getElementById("cboFlexGridSortOrder").value = wjGrid.SortOrder[theGrid.sortOrder];
    let cboColumns = document.getElementById("cboColumns");
    let colList = document.getElementById("colList");
    for (let c = 0; c < theGrid.columns.length; c++) {
        let col = theGrid.columns[c];
        if (col.allowSorting) {
            cboColumns.options.add(new Option(col.header, c.toString()));
        }
        let sortOrder = theGrid.columns[c].sortOrder == null ? col.allowSorting ? 'Default' : 'null' : wjGrid.SortOrder[theGrid.columns[c].sortOrder];
        let li = document.createElement('li');
        let liContent = document.createElement('p');
        liContent.innerHTML = col.header + " - <b>" + sortOrder + "</b>";
        li.appendChild(liContent);
        colList.appendChild(li);
    }
    document.getElementById("cboFlexGridSortOrder").addEventListener('change', (s) => {
        theGrid.sortOrder = wjGrid.SortOrder[s.target.value];
    });
    document.getElementById("cboColumns").addEventListener('change', (s) => {
        if (s.target.value == "-1")
            document.getElementById("cboColumnSortOrder").setAttribute('disabled', 'disabled');
        else {
            document.getElementById("cboColumnSortOrder").removeAttribute('disabled');
            let selCol = document.getElementById('cboColumns').value;
            document.getElementById("cboColumnSortOrder").value = theGrid.columns[selCol].sortOrder == null ? null : wjGrid.SortOrder[theGrid.columns[selCol].sortOrder];
        }
    });
    document.getElementById("cboColumnSortOrder").addEventListener('change', (s) => {
        let selCol = document.getElementById('cboColumns').value;
        let selSortOrder = document.getElementById('cboColumnSortOrder').value;
        if (selCol != 'null') {
            theGrid.columns[selCol].sortOrder = selSortOrder == 'null' ? null : selSortOrder;
        }
        if (selSortOrder == 'null')
            selSortOrder = 'Default';
        colList.children[selCol].innerHTML = theGrid.columns[selCol].header + " - <b>" + selSortOrder + "</b>";
    });
}
