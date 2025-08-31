import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import * as wjChart from '@mescius/wijmo.chart';
import * as wjAnnotation from '@mescius/wijmo.chart.annotation';
import { getData, getAnnotation } from './data';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    // create the chart
    let theChart = new wjChart.FlexChart('#theChart', {
        bindingX: 'date',
        chartType: 'Line',
        itemsSource: getData(),
        series: [
            {
                name: 'Sale',
                binding: 'sale'
            }
        ]
    });
    var basicAL = new wjAnnotation.AnnotationLayer(theChart, getAnnotation());
}
