import { CollectionView, DateTime } from '@mescius/wijmo';
function getCountries() {
    return ['US', 'Germany', 'UK', 'Japan', 'Sweden', 'Norway', 'Denmark'];
}
function getData() {
    let countries = getCountries(), today = new Date(), data = [];
    for (var i = 0; i < countries.length; i++) {
        data.push({
            id: i,
            country: countries[i],
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
            date: DateTime.addDays(today, -Math.random() * 360),
            overdue: (i + 1) % 4 == 0
        });
    }
    return data;
}
export const countries = getCountries();
export const data = new CollectionView(getData(), {
    getError: (item, prop, parsing) => {
        // parsing errors
        if (parsing) {
            switch (prop) {
                case 'country':
                    return 'Please select a country from the list.';
                case 'date':
                    return 'Please enter a date in the format "M/d/yyyy".';
                default:
                    return 'Please enter a number.';
            }
        }
        // data errors
        if (prop == 'sales' && item.sales < 0) {
            return 'Sales cannot be negative!';
        }
        if (prop == 'expenses' && item.expenses < 0) {
            return 'Expenses cannot be negative!';
        }
        // no errors
        return null;
    }
});
