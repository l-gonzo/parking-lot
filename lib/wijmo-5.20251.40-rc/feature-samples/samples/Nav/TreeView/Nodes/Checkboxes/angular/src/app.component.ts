import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjNavModule, WjTreeView } from '@mescius/wijmo.angular2.nav';
import { DataService, TTreeItem } from './app.data';

//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjNavModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  @ViewChild('theTree', { static: true }) theTree: WjTreeView;
  data: TTreeItem[];
  checkedItems: any[];
  tvChkStatus: string = '';
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    this.checkedItems = [];
  }
  //
  onCheckedItemsChanged() {
    let items = this.theTree.checkedItems,
      msg = '';
    //
    if (items.length) {
      msg = '<p><b>Checked Items:</b></p><ol>\r\n';
      for (let i = 0; i < items.length; i++) {
        msg += '<li>' + items[i].header + '</li>\r\n';
      }
      msg += '</ol>';
    }
    //
    this.tvChkStatus = msg;
  }
  //
  onCheckAllClick() {
    this.theTree.checkAllItems(true);
  }
  //
  onUncheckAllClick() {
    this.theTree.checkAllItems(false);
  }
  //
  onSaveStateClick() {
    this.checkedItems = this.theTree.checkedItems || [];
  }
  //
  onRestoreStateClick() {
    this.theTree.checkedItems = this.checkedItems;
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
