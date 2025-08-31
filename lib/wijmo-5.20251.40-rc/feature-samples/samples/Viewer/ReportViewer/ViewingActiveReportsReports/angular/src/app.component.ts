import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjViewerModule } from '@mescius/wijmo.angular2.viewer';
import { getReports, TReportCategory } from './app.data';
//
@Component({
  standalone: true,
  imports: [WjViewerModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  public categories: TReportCategory[];
  public filePath: string;
  //
  constructor() {
    let reports = getReports();
    //
    this.categories = reports.categories;
    // Get the selected report's filePath property.
    this.filePath = reports.categories
      .find((cat) => cat.name === reports.selectedReport.categoryName)
      .reports.find((rep) => rep.reportName === reports.selectedReport.reportName).filePath;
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
