import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import { FlexGrid } from '@mescius/wijmo.grid';
import * as wjStyle from "@mescius/wijmo.grid.style";
import * as wjGrid from '@mescius/wijmo.grid';
import * as wjInput from '@mescius/wijmo.input';
document.readyState === 'complete' ? init() : window.onload = init;
function init() {
    //#region Controls
    var theCombo = new wjInput.ComboBox('#cboStyle', {});
    var theGrid = new FlexGrid('#theGrid', {
        itemsSource: getData(),
        selectionMode: 'MultiRange',
        allowSorting: false,
        formatItem: function (s, e) {
            if (e.panel.cellType == wjGrid.CellType.RowHeader)
                e.cell.innerHTML = e.row;
        }
    });
    //#endregion
    //#region FlexGridStyle
    var gridStyle = new wjStyle.FlexGridStyle(theGrid);
    var styleObject1 = {
        'background-color': 'yellow',
        'font-size': '18px'
    };
    var styleObject2 = {
        'color': 'red'
    };
    document.getElementById('applyStyle1').addEventListener('click', () => {
        gridStyle.toggleClass(theGrid.selection, 'myStyle1');
    });
    document.getElementById('applyStyle2').addEventListener('click', () => {
        if (theCombo.selectedIndex == 0)
            gridStyle.applyStyle(theGrid.selection, styleObject1);
        else
            gridStyle.applyStyle(theGrid.selection, styleObject2, theGrid.cells, false);
    });
    document.getElementById('applyStyle4').addEventListener('click', () => {
        gridStyle.toggleClass(new wjGrid.CellRange(0, 0, 1, 1), 'myStyle1', theGrid.columnHeaders);
        gridStyle.toggleClass(new wjGrid.CellRange(0, 0, 4, 0), 'myStyle1', theGrid.rowHeaders);
    });
    document.getElementById('removeStyle2').addEventListener('click', () => {
        gridStyle.removeStyle(theGrid.selection, styleObject1);
        gridStyle.removeStyle(theGrid.selection, styleObject2);
    });
    document.getElementById('clearAllStyles1').addEventListener('click', () => {
        gridStyle.clearAllStyles(theGrid.selection);
    });
    document.getElementById('clearAllStyles2').addEventListener('click', () => {
        gridStyle.clearAllStyles();
    });
    //#endregion
    //#region Data
    function getData() {
        var countries = 'US,Germany,UK,Japan,Italy,Greece'.split(','), data = [];
        for (var i = 0; i < 50; i++) {
            data.push({
                id: i,
                country: countries[i % countries.length],
                downloads: Math.round(Math.random() * 20000),
                sales: Math.random() * 10000,
                expenses: Math.random() * 5000
            });
        }
        return data;
    }
    //#endregion
}
