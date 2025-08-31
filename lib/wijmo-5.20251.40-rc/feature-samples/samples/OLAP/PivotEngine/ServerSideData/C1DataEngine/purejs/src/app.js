import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as wjOlap from '@mescius/wijmo.olap';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    //
    // initialize pivot engine
    var svcUrl = 'https://developer.mescius.com/componentone/demos/aspnet/c1webapi/latest/api/dataengine/';
    var ngCube = new wjOlap.PivotEngine({
        //
        // connect to ComponentOne Data Service
        itemsSource: `${svcUrl}complex10`,
        //
        // build default view
        valueFields: ['Sales', 'Downloads'],
        rowFields: ['Country', 'Product']
    });
    //
    // show pivot panel
    var pivotPanel = new wjOlap.PivotPanel('#pivotPanel', {
        itemsSource: ngCube
    });
    //
    // show summary
    var pivotGrid = new wjOlap.PivotGrid('#pivotGrid', {
        itemsSource: ngCube
    });
}
