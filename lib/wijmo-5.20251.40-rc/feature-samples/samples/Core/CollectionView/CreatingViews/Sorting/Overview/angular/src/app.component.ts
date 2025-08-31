import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  view: wijmo.CollectionView;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.view = new wijmo.CollectionView(dataService.getData());
    //
    document.addEventListener('change', (e) => {
      // remove the old sort
      this.view.sortDescriptions.clear();
      //
      // add the new sorts
      (<HTMLInputElement>e.target).value.split(',').forEach((prop) => {
        // Sort country in ascending order, other in descending order
        this.view.sortDescriptions.push(new wijmo.SortDescription(prop, prop === 'country'));
      });
    });
  }
}
//

//
enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
