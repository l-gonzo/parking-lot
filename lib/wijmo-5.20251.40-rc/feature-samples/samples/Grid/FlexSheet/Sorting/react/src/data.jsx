function getData(count) {
    let data = [], i = 0, countryId, productId;
    for (; i < count; i++) {
        countryId = Math.floor(Math.random() * countries.length);
        productId = Math.floor(Math.random() * products.length);
        data.push({
            id: i,
            countryId: countryId,
            productId: productId,
            date: new Date(2014, i % 12, i % 28),
            amount: Math.random() * 10000,
            active: i % 4 === 0
        });
    }
    return data;
}
export const countries = ['US', 'Germany', 'UK', 'Japan', 'Italy', 'Greece'];
export const products = ['Widget', 'Gadget', 'Doohickey'];
export const data = getData(50);
