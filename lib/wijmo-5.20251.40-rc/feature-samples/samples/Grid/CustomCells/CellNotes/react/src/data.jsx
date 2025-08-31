function getData(cnt) {
    let countries = ['US', 'Germany', 'UK', 'Japan', 'Italy', 'Greece'], data = [];
    // create the data
    for (let i = 0; i < cnt; i++) {
        data.push({
            country: countries[i % countries.length],
            active: i % 5 != 0,
            downloads: Math.round(Math.random() * 200000),
            sales: Math.random() * 100000,
            expenses: Math.random() * 50000
        });
    }
    // add some notes
    for (let i = 0; i < data.length; i++) {
        let item = data[i], notes = {};
        if (item.sales < 5000) {
            notes.sales = 'What\'s going on in <b>' + item.country + '</b>?';
        }
        if (item.downloads < 20000) {
            notes.downloads = 'Too few downloads, check adwords...';
        }
        if (item.expenses > 40000) {
            notes.expenses = 'We\'re spending too much here!';
        }
        if (item.country == countries[0] && !item.active) {
            notes.country = 'Why isn\'t this active?';
        }
        if (Object.keys(notes).length) {
            item.notes = notes;
        }
    }
    // done
    return data;
}
export const data = getData(200);
