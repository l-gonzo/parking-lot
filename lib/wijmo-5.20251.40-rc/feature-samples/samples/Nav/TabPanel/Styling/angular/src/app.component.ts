import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import wjCore from '@mescius/wijmo';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { WjNavModule, WjTabPanel } from '@mescius/wijmo.angular2.nav';
import { WjInputModule, WjComboBox } from '@mescius/wijmo.angular2.input';
//
@Component({
  standalone: true,
  providers: [],
  imports: [WjNavModule, WjInputModule, FormsModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  //
  isAnimated = true;
  tabAligns = 'Left,Center,Right'.split(',');
  tabPositions = 'Left,Right,Above,Below'.split(',');
  constructor() {}

  tabAlignChanged(cmbTabAlign: WjComboBox, tabCss: WjTabPanel) {
    (tabCss.hostElement.querySelector('.wj-tabheaders') as HTMLElement).style.textAlign = cmbTabAlign.text;
  }

  tabPositionChanged(cmbTabPosition: WjComboBox, tabCss: WjTabPanel) {
    var host = tabCss.hostElement;
    cmbTabPosition.itemsSource.forEach(function (pos: string, index: number) {
      var clsName = 'tabs-' + pos.toLowerCase();
      wjCore.toggleClass(host, clsName, index == cmbTabPosition.selectedIndex);
    });
  }

  customHeaders(e: MouseEvent, tabCss: WjTabPanel) {
    wjCore.toggleClass(tabCss.hostElement, 'custom-headers', (e.target as HTMLInputElement).checked);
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
