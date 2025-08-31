import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import * as wjGrid from '@mescius/wijmo.grid';
import * as wjGridFilter from '@mescius/wijmo.grid.filter';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    //
    // generate some random data
    var countries = 'US,Germany,UK,Japan,Italy,Greece'.split(','), data = [];
    for (var i = 0; i < 2000; i++) {
        data.push({
            id: i,
            country: countries[i % countries.length],
            downloads: Math.round(Math.random() * 20000),
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
        });
    }
    //
    // FlexGridFilter client-side filtering
    var theGrid = new wjGrid.FlexGrid('#theGrid', {
        itemsSource: data,
        sortingColumn: (s, e) => {
            let col = s.columns[e.col];
            let logText = 'SortingColumn event fired on ' + col.header + ' column';
            document.querySelector("#log").innerHTML = logText;
        },
        sortedColumn: (s, e) => {
            let col = s.columns[e.col];
            let logText = '<br>SortedColumn event fired on ' + col.header + ' column';
            document.querySelector("#log").innerHTML += logText;
        }
    });
    var filter = new wjGridFilter.FlexGridFilter(theGrid);
    document.querySelector("#cbShowIncludeSelection").addEventListener("change", (e) => {
        filter.showIncludeSelection = e.target.checked;
    });
}
