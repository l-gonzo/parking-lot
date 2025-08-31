import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wjcCore from '@mescius/wijmo';
import * as input from '@mescius/wijmo.input';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  imports: [WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  musicians: any[];
  palettes = new wjcCore.CollectionView(DataService.getPalettes());
  thePalette = 'Standard';

  constructor() {
    const musicianNames = DataService.getMusicians();
    this.musicians = [];
    for (let i = 0; i < musicianNames.length; i++) {
      let item = {
        id: i,
        name: musicianNames[i],
        photo:
          '|Paul|John|George|Ringo|'.indexOf('|' + musicianNames[i] + '|') >= 0
            ? 'resources/' + musicianNames[i] + '.png'
            : null,
      };
      this.musicians.push(item);
    }
  }

  // handle menu clicks: this method gets invoked when the menu's itemClicked event fires
  menuItemClicked(menu: input.Menu) {
    alert(`You selected option **${menu.selectedIndex}** from menu **${menu.header}**`);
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
