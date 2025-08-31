import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { ODataCollectionView } from '@mescius/wijmo.odata';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjGridDetailModule } from '@mescius/wijmo.angular2.grid.detail';
import { WjInputModule } from '@mescius/wijmo.angular2.input';

const url = 'https://services.odata.org/Northwind/Northwind.svc';

@Component({
  standalone: true,
  imports: [WjGridModule, WjGridDetailModule, BrowserModule, WjInputModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  categories: ODataCollectionView;
  products: ODataCollectionView;
  private _catToProductMap: Map<string, any> = new Map();

  constructor() {
    this.categories = new ODataCollectionView(url, 'Categories', {
      fields: ['CategoryID', 'CategoryName', 'Description'],
    });
    this.products = new ODataCollectionView(url, 'Products');
  }

  getProducts(categoryID: string): any[] {
    let categoryProducts = this._catToProductMap.get(categoryID);
    if (!categoryProducts) {
      categoryProducts = this.products.items.filter((product) => product.CategoryID === categoryID);
      this._catToProductMap.set(categoryID, categoryProducts);
    }
    return categoryProducts;
  }

  detailVisibilityMode = 'ExpandSingle';
  maxHeight = 0;
  isAnimated = true;
  keyActionEnter = 'None';
  readonly rowHasDetailFn = (row: any) => !(row.dataItem.CategoryID % 2);
  evenRowHasDetail = false;
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
