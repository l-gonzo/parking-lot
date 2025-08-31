import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import { isArray } from '@mescius/wijmo';
import { FlexChart, Palettes, Position, SelectionMode } from '@mescius/wijmo.chart';
import { Menu } from '@mescius/wijmo.input';
import { getData } from './data';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    let barchart = new FlexChart('#chart', {
        header: 'Country GDP',
        legend: {
            position: Position.Bottom
        },
        bindingX: 'country',
        series: [{
                binding: '2014',
                name: '2014'
            }, {
                binding: '2015',
                name: '2015'
            }, {
                binding: '2016',
                name: '2016'
            }],
        selectionMode: SelectionMode.Point,
        itemsSource: getData()
    });
    barchart.palette = getRandomPalette();
    //
    let selection = new Menu('#selection');
    selection.itemClicked.addHandler(function (sender) {
        if (!sender.selectedValue)
            return;
        barchart.selectionMode = sender.selectedValue;
        updateMenuHeader(selection, 'Selection');
    });
    updateMenuHeader(selection, 'Selection');
}
//
function getRandomPalette() {
    let palettes = Object.keys(Palettes).filter(prop => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
}
function updateMenuHeader(menu, prefix) {
    menu.header = `<b>${prefix}</b>: ${menu.selectedValue}`;
}
