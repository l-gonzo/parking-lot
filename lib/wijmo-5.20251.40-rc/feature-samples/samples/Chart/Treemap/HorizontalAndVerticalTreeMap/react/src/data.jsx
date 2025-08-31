import { isArray } from '@mescius/wijmo';
import { Palettes } from '@mescius/wijmo.chart';
// Get random data.
var categories = ['Beverages', 'Condiments', 'Confections', 'Dairy Products', 'Grains/Cereals', 'Meat/Poultry', 'Produce', 'Seafood'];
var subCategories = [
    ['Soft drinks', 'Coffees', 'Teas', 'Beers', 'Ales'],
    ['Sweet and Savory sauces', 'Relishes', 'Spreads', 'Seasonings'],
    ['Desserts', 'Candies', 'Sweet breads'],
    ['Cheeses'],
    ['Breads', 'Crackers', 'Pasta', 'Cereal'],
    ['Prepared meats'],
    ['Dried fruit', 'Bean curd'],
    ['Seaweed', 'Fish']
];
function getSales() {
    return Math.round(Math.random() * 100);
}
function getData() {
    var data = [];
    categories.forEach(function (category, index) {
        subCategories[index].forEach(function (subCategory) {
            data.push({
                category: category,
                subCategory: subCategory,
                sales: getSales()
            });
        });
    });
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
