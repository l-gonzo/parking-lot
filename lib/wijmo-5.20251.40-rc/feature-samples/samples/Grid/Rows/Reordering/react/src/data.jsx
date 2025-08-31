// generate some random data
function getData(cnt) {
    let countries = ['US', 'Germany', 'UK', 'Japan', 'Italy', 'Greece'], data = [];
    for (let i = 0; i < cnt; i++) {
        data.push({
            id: i,
            country: countries[i % countries.length],
            active: i % 5 != 0,
            downloads: Math.round(Math.random() * 200000),
            sales: Math.round(Math.random() * 100000 * 100) / 100,
            expenses: Math.round(Math.random() * 50000 * 100) / 100
        });
    }
    return data;
}
export const data = getData(50);
