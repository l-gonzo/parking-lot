import { isArray } from '@mescius/wijmo';
import { Palettes } from '@mescius/wijmo.chart';
function getData() {
    let countries = 'US,Canada,Mexico,Japan,Korea,China,Germany,France,UK,Italy,Greece'.split(','), data = [];
    //
    for (let i = 0; i < countries.length; i++) {
        data.push({
            country: countries[i],
            leads: Math.random() * 100000,
            qualified: Math.random() * 50000,
            analysis: Math.random() * 5000,
            quotes: Math.random() * 4000,
            negotiations: Math.random() * 1000,
            sales: Math.random() * 800
        });
    }
    //
    return data;
}
function getRandomPalette() {
    let palettes = Object.keys(Palettes).filter(prop => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
}
export const data = getData();
export const palette = getRandomPalette();
