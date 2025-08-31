// data used to generate random items
function getData() {
    let countries = getCountries(), products = getProducts(), data = [];
    for (var i = 0; i < 30; i++) {
        data.push({
            id: i,
            country: countries[i % countries.length].id,
            products: products[i % products.length].name,
            downloads: Math.round(Math.random() * 20000),
            button: ''
        });
    }
    return data;
}
export const data = getData();
//
function getCountries() {
    return [
        { id: 0, name: "US" },
        { id: 1, name: "Germany" },
        { id: 2, name: "UK" },
        { id: 3, name: "Japan" },
        { id: 4, name: "Italy" },
        { id: 5, name: "Greece" },
    ];
}
export const countries = getCountries();
function getProducts() {
    return [
        { id: 0, name: 'Widgets' },
        { id: 1, name: 'Gadgets' },
        { id: 2, name: 'Yahoos' }
    ];
}
export const products = getProducts();
