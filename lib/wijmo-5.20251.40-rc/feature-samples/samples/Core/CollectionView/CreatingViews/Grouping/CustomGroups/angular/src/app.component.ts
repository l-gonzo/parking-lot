import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjInputModule, FormsModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  showGroups = true;
  view: wijmo.CollectionView;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    // create GroupDescription to group by initial
    let gdInitial = new wijmo.GroupDescription();
    gdInitial.groupNameFromItem = (item) => item[0];
    //
    // get grouped CollectionView
    this.view = new wijmo.CollectionView(dataService.getData(), {
      sortDescriptions: [''],
      groupDescriptions: [gdInitial],
      currentItem: null,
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
