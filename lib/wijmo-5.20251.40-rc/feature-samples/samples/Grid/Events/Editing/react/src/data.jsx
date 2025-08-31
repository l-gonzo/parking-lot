function getCountries() {
    return ['US', 'Germany', 'UK', 'Japan', 'Sweden', 'Norway', 'Denmark'];
}
function getData() {
    return countries.map((country, index) => {
        return {
            id: index,
            country: country,
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
            overdue: (index + 1) % 4 == 0
        };
    });
}
export const countries = getCountries();
export const data = getData();
