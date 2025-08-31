import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as wjOlap from '@mescius/wijmo.olap';
import * as wjGrid from '@mescius/wijmo.grid';
import { getData } from './data';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    //
    // initialize pivot engine
    var ng = new wjOlap.PivotEngine({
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
        rowFields: ['Quarter', 'Region'],
        columnFields: ['Platform', 'Product'],
        valueFields: ['Sales', 'Downloads', 'Revenue']
    });
    //
    // show raw data
    var rawData = new wjGrid.FlexGrid('#rawData', {
        itemsSource: ng.collectionView
    });
    //
    // show summary
    var pivotGrid = new wjOlap.PivotGrid('#pivotGrid', {
        itemsSource: ng
    });
}
