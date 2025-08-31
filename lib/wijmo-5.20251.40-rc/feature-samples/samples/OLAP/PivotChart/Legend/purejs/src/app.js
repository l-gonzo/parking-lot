import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import * as wjOlap from '@mescius/wijmo.olap';
import * as wjInput from '@mescius/wijmo.input';
import { getData } from './data';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    //
    // initialize pivot engine
    var ngChart = new wjOlap.PivotEngine({
        itemsSource: getData(),
        valueFields: ['Amount'],
        rowFields: ['Buyer', 'Type'], // by buyer and type
    });
    ngChart.fields.getField('Amount').format = 'c0'; // customize field
    //
    // show the chart
    var pivotChart = new wjOlap.PivotChart('#pivotChart', {
        itemsSource: ngChart,
        showTitle: false,
        showLegend: 'Auto'
    });
    //
    // allow users to customize the chart legend
    var cmbShowLegend = new wjInput.ComboBox('#showLegend', {
        textChanged: function (s, e) {
            pivotChart.showLegend = s.text;
        },
        itemsSource: 'Auto,Always,Never'.split(',')
    });
}
