import { isArray } from '@mescius/wijmo';
import { Palettes } from '@mescius/wijmo.chart';
function getData() {
    let list = [];
    'germany,us,italy,uk,japan,canada,greece'.split(',').forEach(country => {
        list.push({
            country: country,
            sales: Math.round(Math.random() * 10000),
            downloads: Math.round(Math.random() * 50000)
        });
    });
    return list;
}
function getRandomPalette() {
    let palettes = Object.keys(Palettes).filter(prop => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
}
export const data = getData();
export const palette = getRandomPalette();
