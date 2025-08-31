import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wjGrid from '@mescius/wijmo.grid';
import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, AfterViewInit, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { DataService } from './app.data';

//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent implements AfterViewInit {
  @ViewChild('workersGrid', { static: true }) workersGrid: wjGrid.FlexGrid;
  // DataSvc will be passed by derived classes
  constructor(@Inject(DataService) private dataService: DataService) {}
  //
  ngAfterViewInit() {
    let workers = this.dataService.getWorkers();
    // add columns
    this.workersGrid.columns.push(new wjGrid.Column({ header: 'Name' }));
    this.workersGrid.columns.push(new wjGrid.Column({ header: 'Hours', dataType: 'Number', format: 'n2' }));
    this.workersGrid.columns.push(new wjGrid.Column({ header: 'Rate', dataType: 'Number', format: 'n2' }));
    //
    // add rows
    for (var w = 0; w < workers.length; w++) {
      //
      // add worker
      var worker = workers[w];
      var row = new wjGrid.GroupRow();
      row.dataItem = worker;
      row.isReadOnly = false;
      row.level = 0;
      this.workersGrid.rows.push(row);
      this.workersGrid.setCellData(row.index, 0, worker.name);
      for (var c = 0; c < worker.checks.length; c++) {
        //
        // add check
        var check = worker.checks[c];
        row = new wjGrid.GroupRow();
        row.dataItem = check;
        row.isReadOnly = false;
        row.level = 1;
        this.workersGrid.rows.push(row);
        this.workersGrid.setCellData(row.index, 0, check.name);
        for (var e = 0; e < check.earnings.length; e++) {
          //
          // add earning
          var earning = check.earnings[e];
          row = new wjGrid.GroupRow();
          row.dataItem = earning;
          row.isReadOnly = false;
          row.level = 2;
          this.workersGrid.rows.push(row);
          this.workersGrid.setCellData(row.index, 0, earning.name);
          this.workersGrid.setCellData(row.index, 1, earning.hours);
          this.workersGrid.setCellData(row.index, 2, earning.rate);
          //
        }
      }
    }
  }
  //
  onBeginningEdit(flexGird: wjGrid.FlexGrid, e: wjGrid.FormatItemEventArgs) {
    var value = e.panel.getCellData(e.row, e.col, true);
    if (value == null) {
      e.cancel = true; // can't edit!
    }
  }
}
//\\

//
enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
