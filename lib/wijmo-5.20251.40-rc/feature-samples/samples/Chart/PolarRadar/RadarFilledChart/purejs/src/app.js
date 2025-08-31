import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import * as chart from '@mescius/wijmo.chart';
import * as radar from '@mescius/wijmo.chart.radar';
import * as animation from '@mescius/wijmo.chart.animation';
import { getData } from './data';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    var r = new radar.FlexRadar('#chart', {
        palette: chart.Palettes.cocoa,
        bindingX: 'country',
        series: [
            { name: 'Sales', binding: 'sales' },
            { name: 'Downloads', binding: 'downloads' }
        ],
        axisY: {
            min: 0,
            max: 100
        }
    });
    r.chartType = radar.RadarChartType.Area;
    let ani = new animation.ChartAnimation(r, {
        animationMode: animation.AnimationMode.Series,
        easing: animation.Easing.Linear,
        duration: 500
    });
    //
    setTimeout(function () {
        r.itemsSource = getData();
    }, 200);
}
