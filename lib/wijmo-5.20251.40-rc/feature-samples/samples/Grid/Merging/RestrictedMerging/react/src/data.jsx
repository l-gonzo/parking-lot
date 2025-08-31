function getData() {
    // create some random data
    var countries = "US,Germany,UK,Japan,Italy,Greece".split(","), customers = "Paul Smith,Susan Johnson".split(",");
    let data = [];
    for (var i = 0; i < 12; i++) {
        data.push({
            customer: customers[i % customers.length],
            country: countries[i % countries.length],
            downloads: Math.round(Math.random() * 20000),
            sales: Math.random() * 5000,
            expenses: Math.random() * 5000
        });
    }
    return data;
}
export const data = getData();
