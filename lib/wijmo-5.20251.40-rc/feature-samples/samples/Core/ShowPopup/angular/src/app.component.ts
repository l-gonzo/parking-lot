import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
import * as input from '@mescius/wijmo.input';
import * as grid from '@mescius/wijmo.grid';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridModule, WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  @ViewChild('theGrid', { static: true }) private _grid: grid.FlexGrid;
  data: any;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
  }
  //
  showPicker(picker: input.ListBox, e: MouseEvent) {
    // show the column picker when the user clicks the top-left cell
    const ref = this._grid.hostElement.querySelector('.wj-topleft');
    wijmo.showPopup(picker.hostElement, ref, false, true, false);
    picker.focus();
    e.preventDefault();
  }
  //
  hidePicker(picker: input.ListBox) {
    wijmo.hidePopup(picker.hostElement);
  }
  //
  saveLayout(flex: grid.FlexGrid) {
    localStorage.setItem('myLayout', flex.columnLayout);
  }
  //
  restoreLayout(flex: grid.FlexGrid) {
    let layout = localStorage.getItem('myLayout');
    if (layout) {
      flex.columnLayout = layout;
    }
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
