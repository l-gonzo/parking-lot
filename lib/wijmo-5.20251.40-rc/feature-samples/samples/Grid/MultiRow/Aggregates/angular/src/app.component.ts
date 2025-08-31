import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import { GroupRow } from '@mescius/wijmo.grid';
//
import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';
import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridMultirowModule } from '@mescius/wijmo.angular2.grid.multirow';
import { getGroupedData, getLayoutDefinition } from './app.data';

@Component({
  standalone: true,
  imports: [WjGridMultirowModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data = getGroupedData(200);
  layout = getLayoutDefinition();
  multiRowGroupHeaders = true;

  // start collapsed
  initialized(sender: any) {
    sender.collapseGroupsToLevel(1);
    // Push aggregate rows as per Multirow's layout definition
    sender.columnFooters.rows.push(new GroupRow());
    sender.columnFooters.rows.push(new GroupRow());
    sender.bottomLeftCells.setCellData(1, 0, 'Σ');
  }

  // toggle multiRowGroupHeaders
  cbChecked(e: MouseEvent) {
    this.multiRowGroupHeaders = (e.target as HTMLInputElement).checked;
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
