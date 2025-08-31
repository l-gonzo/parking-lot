import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';

import { Clipboard } from '@mescius/wijmo';
import { getData } from './app.data';

@Component({
  standalone: true,
  imports: [WjGridModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data = getData();
  includeHeaders = true;
  hasHeaders = false;

  // copying with or without headers
  copying(s: any, e: any) {
    this.hasHeaders = this.includeHeaders;
    if (this.hasHeaders) {
      // copy text with headers and copyright notice to clipboard
      let text = s.getClipString(null, false, true, false);
      text = text + '\r\n(c) 2019 MESCIUS inc';

      // put text with headers on the clipboard
      Clipboard.copy(text);

      // prevent the grid from overwriting our clipboard content
      e.cancel = true;
    }
  }

  // prevent pasting content with headers...
  pasting(s: any, e: any) {
    if (this.hasHeaders) {
      e.cancel = true;
    }
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
