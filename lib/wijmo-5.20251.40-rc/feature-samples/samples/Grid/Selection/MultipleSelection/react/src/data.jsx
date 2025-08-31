function getData() {
    let data = [];
    let countries = 'Austria,Belgium,Chile,Denmark,Finland,Japan,UK'.split(',');
    for (let i = 0; i < 300; i++) {
        data.push({
            id: i,
            from: countries[i % countries.length],
            to: countries[(i + 1) % countries.length],
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
            amount: Math.random() * 10000,
            extra: Math.random() * 10000,
        });
    }
    return data;
}
export const data = getData();
