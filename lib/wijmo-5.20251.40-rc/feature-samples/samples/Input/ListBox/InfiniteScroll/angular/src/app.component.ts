import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as input from '@mescius/wijmo.input';
//
import '@angular/compiler';
import { Component, enableProdMode, Inject, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
  }
  //
  setupScrolling(ctrl: input.ListBox) {
    // add elements when the user scrolls to the bottom of the list
    ctrl.hostElement.addEventListener('scroll', (e) => {
      let el = <Element>e.target;
      //
      // near the bottom?
      if (el.scrollTop + el.clientHeight > el.scrollHeight - 20) {
        //
        // add five elements to the list
        let arr = ctrl.itemsSource;
        for (let i = 0; i < 5; i++) {
          arr.push('item ' + arr.length);
        }
        //
        // refresh the list and keep the scroll top
        let top = el.scrollTop;
        ctrl.collectionView.refresh();
        el.scrollTop = top;
        //
        // show how many items we have
        let cnt = document.querySelector('#count');
        cnt.textContent = `The list now has ${arr.length} items.`;
      }
    });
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
