import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import { isArray } from '@mescius/wijmo';
import { FlexChart, ChartType, Palettes, Position } from '@mescius/wijmo.chart';
import * as analytics from '@mescius/wijmo.chart.analytics';
import * as animation from '@mescius/wijmo.chart.animation';
import { getData } from './data';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    let linechart = new FlexChart('#chart', {
        header: 'Logarithmic Axis',
        legend: {
            position: Position.None
        },
        chartType: ChartType.Scatter,
        bindingX: 'x',
        series: [{
                binding: 'y'
            }],
        axisX: {
            logBase: 10,
            minorUnit: 1,
            minorTickMarks: 'Outside'
        },
        itemsSource: getData(),
        palette: getRandomPalette()
    });
    //
    let ani = new animation.ChartAnimation(linechart);
    //
    linechart.series.push(new analytics.TrendLine({
        name: 'Trendline',
        binding: 'y',
        sampleCount: 100
    }));
}
//
function getRandomPalette() {
    let palettes = Object.keys(Palettes).filter(prop => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
}
