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
  categories: TReportCategory[];
  filePath: string;
  reportName: string;
  //
  constructor() {
    let reports = getReports(),
      sr = reports.selectedReport;
    //
    this.categories = reports.categories;
    this.reportInfo = `${sr.categoryName}/${sr.reportName}.flxr*${sr.reportName}`;
  }
  //
  get reportInfo(): string {
    return `${this.filePath}*${this.reportName}`;
  }
  set reportInfo(value: string) {
    let info = value.split('*');
    this.filePath = info[0];
    this.reportName = info[1];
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
