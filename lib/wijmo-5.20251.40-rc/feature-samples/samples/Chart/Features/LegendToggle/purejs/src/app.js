import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import { isArray } from '@mescius/wijmo';
import { FlexChart, Palettes } from '@mescius/wijmo.chart';
import { getData } from './data';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    // create a chart
    let theChart = new FlexChart('#theChart', {
        legendToggle: true,
        itemsSource: getData(),
        bindingX: 'country',
        series: [
            { binding: '2014', name: '2014' },
            { binding: '2015', name: '2015' },
            { binding: '2016', name: '2016' }
        ]
    });
    theChart.palette = getRandomPalette();
    //
    // change legendToggle
    document.querySelector('#legendToggle').addEventListener('click', e => {
        theChart.legendToggle = e.target.checked;
    });
}
//
function getRandomPalette() {
    let palettes = Object.keys(Palettes).filter(prop => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
}
