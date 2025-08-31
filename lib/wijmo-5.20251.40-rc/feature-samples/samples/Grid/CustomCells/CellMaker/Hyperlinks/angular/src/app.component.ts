import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import '@angular/compiler';
import { Component, enableProdMode, Inject, ɵresolveComponentResources } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';

import { CellMaker } from '@mescius/wijmo.grid.cellmaker';
import { getData, getCountries } from './app.data';

@Component({
  standalone: true,
  imports: [WjGridModule, FormsModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  // data
  data = getData(1000);
  countries = getCountries();

  // templates
  tplSimpleLink = CellMaker.makeLink({
    click: (e, ctx) => alert('Clicked Link ** ' + ctx.item.country + ' **'),
  });
  tplRealLink = CellMaker.makeLink({
    text: 'Visit <b>${item.country}</b>',
    href: '${item.url} ${item.country}',
    attributes: {
      target: '_blank',
      rel: 'noopener noreferrer',
      tabIndex: -1,
    },
  });
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
