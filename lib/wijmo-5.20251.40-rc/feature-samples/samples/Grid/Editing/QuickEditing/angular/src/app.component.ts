import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import '@angular/compiler';
import { Component, enableProdMode, Inject, ɵresolveComponentResources } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import * as wjcGrid from '@mescius/wijmo.grid';
import { DataService } from './app.data';

@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridModule, FormsModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  quickEdit: boolean = true;

  // DataSvc will be passed by derived classes
  constructor(@Inject(DataService) dataSvc: DataService) {
    this.data = dataSvc.getData();
  }

  initializeGrid(flex: wjcGrid.FlexGrid) {
    flex.beginningEdit.addHandler((s: wjcGrid.FlexGrid, e: wjcGrid.CellRangeEventArgs) => {
      if (e.data && e.data.type == 'keypress' && !this.quickEdit) {
        e.cancel = true;
      }
    });
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
