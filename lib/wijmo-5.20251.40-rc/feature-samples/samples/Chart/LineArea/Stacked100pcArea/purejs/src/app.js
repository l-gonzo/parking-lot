import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import { isArray } from '@mescius/wijmo';
import { FlexChart, ChartType, Stacking, Palettes } from '@mescius/wijmo.chart';
import * as animation from '@mescius/wijmo.chart.animation';
import { getData } from './data';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    let chart = new FlexChart('#chart', {
        stacking: Stacking.Stacked100pc,
        chartType: ChartType.Area,
        bindingX: 'year',
        series: [
            { binding: 'africa', name: 'Africa' },
            { binding: 'oceania', name: 'Oceania' },
            { binding: 'asia', name: 'Asia' },
            { binding: 'europe', name: 'Europe' },
            { binding: 'southAmerica', name: 'South America' },
            { binding: 'northAmerica', name: 'North America' }
        ],
        axisY: {
            title: 'Populations'
        },
        itemsSource: getData(),
        palette: getRandomPalette()
    });
    //
    let ani = new animation.ChartAnimation(chart);
}
//
function getRandomPalette() {
    let palettes = Object.keys(Palettes).filter(prop => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
}
