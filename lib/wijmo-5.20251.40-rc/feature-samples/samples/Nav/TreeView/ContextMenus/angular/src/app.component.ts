import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjNavModule } from '@mescius/wijmo.angular2.nav';
import { WjInputModule, WjMenu } from '@mescius/wijmo.angular2.input';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjNavModule, WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  @ViewChild('theMenu', { static: true }) theMenu: WjMenu;
  data: any[];
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
  }
  //
  showContextMenu(e: any) {
    e.preventDefault();
    this.theMenu.show(e);
  }
  //
  menuItemClick(contextMenu: WjMenu) {
    alert('thanks for selecting ' + contextMenu.selectedValue);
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
