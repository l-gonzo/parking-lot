import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
//
import '@angular/compiler';
import { Component, enableProdMode, Inject, ɵresolveComponentResources } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjInputModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: wijmo.CollectionView;
  showGroups = true;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    // create GroupDescription to group by initial
    let gdInitial = new wijmo.GroupDescription();
    gdInitial.groupNameFromItem = (item: string) => item[0];
    //
    // get grouped CollectionView
    this.data = new wijmo.CollectionView(dataService.getData(), {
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
