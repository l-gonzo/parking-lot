import { isArray } from '@mescius/wijmo';
import { Palettes } from '@mescius/wijmo.chart';
import * as wijmo from '@mescius/wijmo';
function getData() {
    // some raw data
    let data = [
        { make: 'Vokswagen', sales: 2532435 },
        { make: 'Toyota', sales: 2338453 },
        { make: 'Renault-Nissan', sales: 2336543 },
        { make: 'GM', sales: 2252543 },
        { make: 'Hyundai-Kia', sales: 1553547 },
        { make: 'Ford', sales: 1521153 },
        { make: 'Suzuki', sales: 739123 },
        { make: 'PSA', sales: 682121 },
        { make: 'Daimler', sales: 440234 },
        { make: 'BMW Group', sales: 586121 },
        { make: 'Geely', sales: 410353 },
        { make: 'Mazda', sales: 389243 },
        { make: 'Chang\'an', sales: 389323 },
        { make: 'Subaru', sales: 230221 },
        { make: 'Tata Group', sales: 242123 }
    ];
    //
    // created sorted view
    let view = new wijmo.CollectionView(data);
    view.sortDescriptions.push(new wijmo.SortDescription('sales', false));
    //
    // add cumulative sales
    _updateCumSales(view);
    //
    // update cumulative sales when the data changes
    view.collectionChanged.addHandler(() => _updateCumSales(view));
    //
    // done
    return view;
}
function getPalette() {
    // Get random palette
    let palettes = Object.keys(Palettes).filter(prop => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
}
function _updateCumSales(view) {
    let totalSales = view.getAggregate(wijmo.Aggregate.Sum, 'sales'), cumSales = 0;
    //
    view.items.forEach((item) => {
        cumSales += item.sales;
        item.cumSales = cumSales / totalSales;
    });
}
export const data = getData();
export const palette = getPalette();
