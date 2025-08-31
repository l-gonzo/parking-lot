import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
import * as input from '@mescius/wijmo.input';
import * as grid from '@mescius/wijmo.grid';
//
import '@angular/compiler';
import { Component, enableProdMode, ViewChild, Inject, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjInputModule, WjGridModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  @ViewChild('thePopup', { static: true }) thePopup: input.Popup;
  data: any;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
  }
  //
  initGrid(grid: grid.FlexGrid) {
    grid.hostElement.addEventListener(
      'keydown',
      (e) => {
        let view = grid.collectionView;
        //
        // looking for ctrl+Delete
        if (e.ctrlKey && e.keyCode == wijmo.Key.Delete && view.currentItem) {
          // prevent the grid from getting the key
          e.preventDefault();
          //
          // confirm row deletion
          this.thePopup.show(true, (sender: input.Popup) => {
            // delete the row
            if (sender.dialogResult == 'wj-hide-ok') {
              (<wijmo.CollectionView>view).remove(view.currentItem);
            }
            //
            // return focus to the grid
            grid.focus();
          });
        }
      },
      true,
    );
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
