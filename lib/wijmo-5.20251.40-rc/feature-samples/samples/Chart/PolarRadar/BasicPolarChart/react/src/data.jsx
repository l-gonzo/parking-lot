import { isArray } from '@mescius/wijmo';
import { Palettes } from '@mescius/wijmo.chart';
function getData() {
    var data = [];
    for (var i = 0; i <= 360; i += 10) {
        data.push({
            longitude: i,
            latitude1: Math.ceil(Math.random() * 30) + 60,
            latitude2: Math.ceil(Math.random() * 30) + 30
        });
    }
    return data;
}
const getRandomPalette = () => {
    let palettes = Object.keys(Palettes).filter(prop => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    return Palettes[palettes[rand]];
};
export const palette = getRandomPalette();
export const data = getData();
