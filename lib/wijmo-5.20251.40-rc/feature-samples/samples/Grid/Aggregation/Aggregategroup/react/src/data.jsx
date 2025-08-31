function getData() {
    // create some random data
    let countries = ['US', 'Germany', 'UK', 'Japan', 'Italy', 'Greece'], products = 'Phones,Computers,Cameras,Stereos'.split(','), data = [];
    for (let i = 0; i < 200; i++) {
        data.push({
            id: i,
            country: countries[i % countries.length],
            product: products[i % products.length],
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000
        });
    }
    return data;
}
export const groupSummaryPositionOptions = ['Top', 'Bottom', 'Auto'];
export const data = getData();
