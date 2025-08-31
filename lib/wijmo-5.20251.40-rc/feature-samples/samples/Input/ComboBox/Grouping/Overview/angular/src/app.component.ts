import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
import * as input from '@mescius/wijmo.input';
//
import '@angular/compiler';
import { Component, enableProdMode, ViewChild, Inject, ɵresolveComponentResources } from '@angular/core';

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
  private _formatGroupHeaders = true;
  private _showCheckboxes = false;
  //
  @ViewChild('theListBox', { static: true }) theListBox: input.ListBox;
  data: wijmo.CollectionView;
  showGroups = true;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
  }
  //
  get formatGroupHeaders() {
    return this._formatGroupHeaders;
  }
  set formatGroupHeaders(value: boolean) {
    if (this._formatGroupHeaders !== value) {
      this._formatGroupHeaders = value;
      this.data.refresh();
    }
  }
  //
  get showCheckboxes() {
    return this._showCheckboxes;
  }
  set showCheckboxes(value: boolean) {
    if (this._showCheckboxes !== value) {
      this._showCheckboxes = value;
      this.theListBox.checkedMemberPath = value ? 'checked' : '';
    }
  }
  //
  formatGroupHeader(e: input.FormatItemEventArgs) {
    if (this.formatGroupHeaders && e.index < 0 && e.data instanceof wijmo.CollectionViewGroup) {
      let group = e.data,
        code = this.dataService.getCountryCode(group.name);
      //
      if (code) {
        e.item.innerHTML = `<span class="flag-icon flag-icon-${code}"></span> ${group.name}`;
      }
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
