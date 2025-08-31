import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { Control } from '@mescius/wijmo';
import { ComboBox, MultiSelect } from '@mescius/wijmo.input';
//
@Component({
  standalone: true,
  imports: [WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  countries = 'US,UK,Japan,Germany,France,Italy,Russia,China'.split(',');
  colors = 'Black,White,Grey,Red,Green,Blue'.split(',');

  // handle form submit and reset events
  submit(e: Event) {
    e.preventDefault();
    (e.target as HTMLFormElement).reset();
    alert('The form has been submitted.');
  }
  reset(e: Event) {
    let ctls = (e.target as HTMLFormElement).querySelectorAll('.wj-control');
    for (let i = 0; i < ctls.length; i++) {
      let ctl = Control.getControl(ctls[i]);
      if (ctl instanceof ComboBox && ctl.itemsSource) {
        ctl.selectedIndex = -1;
      }
      if (ctl instanceof MultiSelect) {
        ctl.checkedItems = [];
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
