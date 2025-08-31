function getData(count) {
    const countries = ['US', 'Germany', 'UK', 'Japan', 'Italy', 'Greece'];
    const products = ['Tents', 'Boots', 'Knives', 'Bows', 'Arrows', 'Sleeping Bags', 'Lamps'];
    const data = [];
    for (let i = 0; i < count; i++) {
        data.push({
            id: i,
            country: countries[i % countries.length],
            product: products[i % products.length],
            active: i % 5 != 0,
            downloads: Math.round(Math.random() * 200000),
            sales: Math.random() * 100000,
            expenses: Math.random() * 50000,
        });
    }
    return data;
}
;
export const data = getData(100);
