import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import { PivotEngine, PivotPanel, PivotGrid } from '@mescius/wijmo.olap';
import { getData } from './data';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    //
    // initialize pivot engine
    var ng = new PivotEngine({
        autoGenerateFields: false,
        itemsSource: getData(10000),
        showRowTotals: 'Subtotals',
        fields: [
            { binding: 'date', header: 'Quarter', format: '\"Q\"q yyyy' },
            { binding: 'date', header: 'Month', format: 'MMMM' },
            { binding: 'agent', header: 'Agent' },
            { binding: 'region', header: 'Region' },
            { binding: 'platform', header: 'Platform' },
            { binding: 'product', header: 'Product' },
            { binding: 'sales', header: 'Sales', format: 'c2' },
            { binding: 'downloads', header: 'Downloads', format: 'n0' },
            { binding: 'revenue', header: 'Revenue', format: 'c2' },
        ],
        rowFields: ['Quarter'],
        columnFields: ['Platform'],
        valueFields: ['Sales', 'Downloads', 'Revenue']
    });
    //
    // allow users to edit the view
    var pivotPanel = new PivotPanel('#pivotPanel', {
        itemsSource: ng
    });
    //
    // show summary
    var pivotGrid = new PivotGrid('#pivotGrid', {
        itemsSource: ng
    });
    //
    // save/load views
    document.getElementById('save').addEventListener('click', function () {
        localStorage.viewDefinition = ng.viewDefinition;
    });
    document.getElementById('load').addEventListener('click', function () {
        if (localStorage.viewDefinition) {
            ng.viewDefinition = localStorage.viewDefinition;
        }
    });
    //
    // handle click events to build the views
    document.getElementById('buttons').addEventListener('click', function (e) {
        switch (e.target.id) {
            //
            case 'basic':
                ng.rowFields.clear();
                ng.columnFields.clear();
                ng.valueFields.clear();
                ng.rowFields.push('Quarter');
                ng.columnFields.push('Platform');
                ng.valueFields.push('Sales', 'Downloads', 'Revenue');
                break;
            //
            case 'region':
                ng.rowFields.clear();
                ng.columnFields.clear();
                ng.valueFields.clear();
                ng.rowFields.push('Quarter', 'Region');
                ng.valueFields.push('Sales', 'Downloads', 'Revenue');
                break;
            //
            case 'agent-product':
                ng.rowFields.clear();
                ng.columnFields.clear();
                ng.valueFields.clear();
                ng.rowFields.push('Quarter', 'Agent');
                ng.columnFields.push('Platform', 'Product');
                ng.valueFields.push('Sales', 'Downloads', 'Revenue');
                break;
            //
            case 'quarter-month':
                ng.rowFields.clear();
                ng.columnFields.clear();
                ng.valueFields.clear();
                ng.rowFields.push('Quarter', 'Month');
                ng.valueFields.push('Sales', 'Downloads', 'Revenue');
                break;
        }
    });
}
