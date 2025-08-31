import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as viewer from '@mescius/wijmo.viewer';
//
import '@angular/compiler';
import { Component, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjViewerModule } from '@mescius/wijmo.angular2.viewer';
//
@Component({
  standalone: true,
  imports: [WjInputModule, WjViewerModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  @ViewChild('reportViewer', { static: true }) reportViewer: viewer.ReportViewer;
  //
  get continuousViewMode(): boolean {
    return this.reportViewer.viewMode === viewer.ViewMode.Continuous;
  }
  set continuousViewMode(value: boolean) {
    this.reportViewer.viewMode = value ? viewer.ViewMode.Continuous : viewer.ViewMode.Single;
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
