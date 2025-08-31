import { isArray } from '@mescius/wijmo';
import { Palettes } from '@mescius/wijmo.chart';
function getData() {
    return [
        { stage: 'Prospects', count: 750 },
        { stage: 'Qualified Prospects', count: 520 },
        { stage: 'Needs Analysis', count: 200 },
        { stage: 'Price Quotes', count: 150 },
        { stage: 'Negotiations', count: 100 },
        { stage: 'Closed Sales', count: 90 }
    ];
}
function getPalette() {
    // Get random palette
    let palettes = Object.keys(Palettes).filter(prop => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
}
export const data = getData();
export const palette = getPalette();
