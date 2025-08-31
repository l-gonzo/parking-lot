import { DataMap } from '@mescius/wijmo.grid';
function getDataMap() {
    let countries = 'US,UK,Japan,Other'.split(',');
    let arr = countries.map((name, id) => ({ id, name }));
    return new DataMap(arr, 'id', 'name');
}
function getData() {
    let data = [];
    let map = getDataMap();
    let len = map.collectionView.items.length;
    for (let i = 0; i < 20; i++) {
        data.push({
            id: i,
            country: Math.floor(Math.random() * len),
            active: i % 5 !== 0,
            downloads: Math.round(Math.random() * 200000),
            sales: Math.random() * 100000,
            expenses: Math.random() * 50000
        });
    }
    return data;
}
export const dataMap = getDataMap();
export const data = getData();
