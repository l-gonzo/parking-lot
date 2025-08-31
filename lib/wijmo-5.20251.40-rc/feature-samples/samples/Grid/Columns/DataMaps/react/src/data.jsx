const getData = () => {
    const data = [];
    for (let i = 0; i < countries.length; i++) {
        data.push({
            id: i,
            country: countries[i],
            customer: customers[i % customers.length].id,
            active: i % 5 != 0,
            downloads: Math.round(Math.random() * 200000),
            sales: Math.random() * 100000,
            expenses: Math.random() * 50000
        });
    }
    return data;
};
export const countries = ['US', 'Germany', 'UK', 'Japan', 'Sweden', 'Norway', 'Denmark'];
export const customers = [
    { id: 0, name: 'Paul Perkins', address: '123 Main St' },
    { id: 1, name: 'Susan Smith', address: '456 Grand Ave' },
    { id: 2, name: 'Joan Jett', address: '789 Broad St' },
    { id: 3, name: 'Don Davis', address: '321 Shattuck Ave' },
];
export const data = getData();
