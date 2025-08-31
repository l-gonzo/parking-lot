import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
//
@Component({
  standalone: true,
  imports: [BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  glyphs = [
    'asterisk',
    'calendar',
    'check',
    'circle',
    'clipboard',
    'clock',
    'diamond',
    'dimension',
    'down',
    'down-left',
    'down-right',
    'drag',
    'file',
    'filter',
    'left',
    'measure',
    'minus',
    'pencil',
    'pin',
    'plus',
    'right',
    'square',
    'step-backward',
    'step-forward',
    'up',
    'up-left',
    'up-right',
  ];
}
//

//
enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
