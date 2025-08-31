var products = ['Widget', 'Gadget', 'Doohickey'];
var colors = ['Black', 'White', 'Red', 'Green', 'Blue'];
var someCountries = ['US', 'Germany', 'UK', 'Japan', 'Italy', 'Greece'];
function getCountries() {
    return someCountries;
}
function getProducts() {
    return products;
}
function getColors() {
    return colors;
}
function getData(count) {
    var data = [];
    var dt = new Date();
    // add count items
    for (var i = 0; i < count; i++) {
        // constants used to create data items
        var date = new Date(dt.getFullYear(), i % 12, 25, i % 24, i % 60, i % 60), countryId = Math.floor(Math.random() * someCountries.length), productId = Math.floor(Math.random() * products.length), colorId = Math.floor(Math.random() * colors.length);
        // create the item
        var item = {
            id: i,
            start: date,
            end: new Date(date.getTime() + Math.random() * 30 * (24 * 60 * 60 * 1000)),
            country: someCountries[countryId],
            product: products[productId],
            color: colors[colorId],
            countryId: countryId,
            productId: productId,
            colorId: colorId,
            amount: Math.random() * 10000 - 5000,
            amount2: Math.random() * 10000 - 5000,
            discount: Math.random() / 4,
            active: i % 4 == 0
        };
        // add the item to the list
        data.push(item);
    }
    return data;
}
export const data = getData(500);
