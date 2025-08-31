const getData = () => {
    let countries = ['US', 'Germany', 'UK', 'Japan', 'Italy', 'Greece'], names = 'Abe,Bob,Chuck,Dan,Ed,Fred'.split(','), data = [];
    for (let i = 0; i < 50; i++) {
        data.push({
            id: i,
            name: names[i % names.length],
            country: countries[i % countries.length],
            active: i % 5 != 0,
            downloads: Math.round(Math.random() * 200000),
            sales: Math.round(Math.random() * 20000),
        });
    }
    return data;
};
export const data = getData();
