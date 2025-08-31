import { CollectionView } from '@mescius/wijmo';
function getData() {
    let countries = ['US', 'Germany', 'UK', 'Japan', 'Italy', 'Greece'];
    let products = 'Piano,Violin,Flute,Guitar,Cello'.split(',');
    let data = [];
    for (let i = 0; i < 1000; i++) {
        data.push({
            id: i,
            country: countries[i % countries.length],
            product: products[i % products.length],
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000
        });
    }
    // create a paged CollectionView with 6 data items per page
    return new CollectionView(data, {
        pageSize: 6,
    });
}
export const data = getData();
