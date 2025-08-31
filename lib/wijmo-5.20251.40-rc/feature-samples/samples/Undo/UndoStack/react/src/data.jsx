// create some data
const getColors = () => {
    return 'Black,Blue,Brown,Green,Magenta,Orange,Pink,Purple,Red,Teal,Violet,White,Yellow'.split(',');
};
const getCountries = () => {
    return ['US', 'Germany', 'UK', 'Japan', 'Italy', 'Greece'];
};
const getNames = () => {
    return 'Abe,Bob,Chuck,Dan,Ed,Fred'.split(',');
};
const getData = () => {
    let countries = getCountries(), names = getNames(), data = [];
    for (let i = 0; i < 50; i++) {
        data.push({
            id: i,
            name: names[i % names.length],
            country: countries[i % countries.length],
            active: i % 5 != 0,
            downloads: Math.round(Math.random() * 200000),
            sales: Math.round(Math.random() * 20000),
        });
    }
    return data;
};
export const colors = getColors();
export const countries = getCountries();
export const names = getNames();
export const data = getData();
