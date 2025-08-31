import { isArray } from '@mescius/wijmo';
import { Palettes } from '@mescius/wijmo.chart';
import * as wijmo from '@mescius/wijmo';
export function getData() {
    let data = new wijmo.ObservableArray();
    //
    for (let i = 0; i < 5; i++) {
        data.push(getRandomData('random' + getRandomValue(1000)));
    }
    //
    return data;
}
export function getRandomData(id) {
    return {
        id: id,
        y0: getRandomValue(200),
        y1: getRandomValue(400),
        y2: getRandomValue(600),
        y3: getRandomValue(800),
        y4: getRandomValue(1000)
    };
}
function getRandomPalette() {
    let palettes = Object.keys(Palettes).filter(prop => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
}
function getRandomValue(max) {
    return Math.round(Math.random() * max);
}
export const data = getData();
export const palette = getRandomPalette();
