import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import '@mescius/wijmo.touch';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjGridTransposedModule } from '@mescius/wijmo.angular2.grid.transposed';
import { getRowGroups, getDeeperRowGroups, getData } from './app.data';

@Component({
  standalone: true,
  imports: [WjGridModule, WjGridTransposedModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  rowGroups1 = getRowGroups();
  rowGroups2 = getDeeperRowGroups();
  animated = true;
  data = getData();
  rowGroups = this.rowGroups1;
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
