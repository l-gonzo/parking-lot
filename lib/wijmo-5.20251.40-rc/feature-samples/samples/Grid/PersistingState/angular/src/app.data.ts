import * as wjcCore from '@mescius/wijmo';
//
// data used to generate random items
export function getData() {
    var countries = this.getCountries(), products = 'Widgets,Gadgets,Yahoos'.split(','),
        data = [];
    for (var i = 0; i < 30; i++) {
        data.push({
            id: i,
            country: countries[i % countries.length].id,
            products: products[i % products.length],
            downloads: Math.round(Math.random() * 20000),
            button: ''
        });
    }
    return data;
}
//
export function getCountries() {
    return [
        { id: 0, name: 'US' },
        { id: 1, name: 'Germany' },
        { id: 2, name: 'UK' },
        { id: 3, name: 'Japan' },
        { id: 4, name: 'Italy' },
        { id: 5, name: 'Greece' },
    ];
}
export function getProducts() {
    return [
        { id: 0, name: 'Widgets' },
        { id: 1, name: 'Gadgets' },
        { id: 2, name: 'Yahoos' }
    ];
}
//
export function getCv(data: any) {
    var dataCv = new wjcCore.CollectionView(data);
    dataCv.groupDescriptions.push(
        new wjcCore.PropertyGroupDescription('country_editor')
    );
    return dataCv;
}
