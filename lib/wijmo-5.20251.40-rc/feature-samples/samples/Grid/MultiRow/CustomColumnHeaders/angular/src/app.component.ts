import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';

import { WjGridMultirowModule } from '@mescius/wijmo.angular2.grid.multirow';
import { getData, getLayoutDefinition, getHeaderLayoutDefinition } from './app.data';

@Component({
  standalone: true,
  imports: [WjGridMultirowModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data = getData();
  layout = getLayoutDefinition();
  headerLayout = getHeaderLayoutDefinition();

  // toggle multiRowGroupHeaders
  cbChecked(e: MouseEvent) {
    this.headerLayout = (e.target as HTMLInputElement).checked ? getHeaderLayoutDefinition() : null;
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
