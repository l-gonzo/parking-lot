import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as WjNav from '@mescius/wijmo.nav';

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { WjNavModule, WjTreeView } from '@mescius/wijmo.angular2.nav';
import { DataService, TreeItem } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjNavModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  @ViewChild('theTree', { static: true }) theTree: WjTreeView;
  data: TreeItem[];
  allowDraggingParentNodes = true;
  allowDroppingIntoEmpty = true;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
  }
  //
  onDragStart(e: WjNav.TreeNodeEventArgs) {
    if (e && e.node && e.node.hasChildren) {
      if (!this.allowDraggingParentNodes) {
        e.cancel = true; // prevent dragging parent nodes
      } else {
        e.node.isCollapsed = true; // collapse parent nodes when dragging
      }
    }
  }
  //
  onDragOver(e: WjNav.TreeNodeDragDropEventArgs) {
    if (!this.allowDroppingIntoEmpty && !e.dropTarget.hasChildren && e.position == WjNav.DropPosition.Into) {
      e.position = WjNav.DropPosition.Before;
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
