const getData = (cnt = 10) => {
    const countries = ['US', 'Germany', 'UK', 'Japan', 'Italy', 'Greece'];
    const data = [];
    for (var i = 0; i < cnt; i++) {
        data.push({
            id: i,
            date: new Date(2020, i % 12, (i + 1) % 25),
            active: i % 4 == 0,
            country: countries[i % countries.length],
            sales: Math.random() * 2000,
            expenses: Math.random() * 1000,
        });
    }
    return data;
};
export const data = getData();
