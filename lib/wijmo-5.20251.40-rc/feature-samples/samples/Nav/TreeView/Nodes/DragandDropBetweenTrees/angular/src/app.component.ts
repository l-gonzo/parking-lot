import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import '@angular/compiler';
import './styles.css';
import * as WjNav from '@mescius/wijmo.nav';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjNavModule, WjTreeView } from '@mescius/wijmo.angular2.nav';
import { DataService, TreeItem } from './app.data';

//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjNavModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: TreeItem[];
  anotherData: TreeItem[];
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    this.anotherData = dataService.getAnotherData();
  }
  //
  onDragOverBetweenTrees(s: WjTreeView, e: WjNav.TreeNodeDragDropEventArgs) {
    var t1 = e.dragSource.treeView;
    var t2 = e.dropTarget.treeView;
    //
    // prevent dragging within trees
    if (t1 == t2 && !(document.getElementById('dragWithin') as HTMLInputElement).checked) {
      e.cancel = true;
    }
    //
    // allow dragging between trees
    if (t1 != t2 && (document.getElementById('dragBetween') as HTMLInputElement).checked) {
      e.cancel = false;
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
