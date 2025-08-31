import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import * as chart from '@mescius/wijmo.chart';
import * as animation from '@mescius/wijmo.chart.animation';
import { getData } from './data';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    let linechart = new chart.FlexChart('#chart', {
        header: 'Monthly Mean Temperature',
        rotated: true,
        legend: {
            position: chart.Position.Right
        },
        chartType: chart.ChartType.SplineSymbols,
        symbolSize: 12,
        bindingX: 'month',
        series: [{
                binding: 'ny',
                name: 'New York 🗽',
                style: { fill: 'white', strokeWidth: 1 }
            }, {
                binding: 'la',
                name: 'Los Angeles 🌴',
                style: { fill: 'white', strokeWidth: 1 }
            },
        ],
        axisX: {
            format: 'n"°C"'
        },
        axisY: {
            reversed: true,
            majorGrid: false,
            minorGrid: true,
        },
        itemsSource: getData(),
        tooltip: {
            content: '<b>{seriesName}</b><br>{value:n1}°C'
        },
        palette: chart.Palettes.Qualitative.Set2
    });
    //
    let ani = new animation.ChartAnimation(linechart);
    ani.animationMode = animation.AnimationMode.Point;
}
