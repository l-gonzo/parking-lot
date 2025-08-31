import { isArray } from '@mescius/wijmo';
import { Palettes } from '@mescius/wijmo.chart';
function getData(num) {
    let data = [], cnt = 0;
    for (let i = 0; cnt < num; i++) {
        let x = 1 - 2 * Math.random();
        let y = 1 - 2 * Math.random();
        if (x * x + y * y <= 1) {
            data.push({
                x: x,
                y1: y,
                y2: 0 - y
            });
            cnt++;
        }
    }
    return data;
}
function getRandomPalette() {
    let palettes = Object.keys(Palettes).filter((prop) => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
}
export const data = getData(750);
export const palette = getRandomPalette();
