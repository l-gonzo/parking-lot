import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
import * as gridFilter from '@mescius/wijmo.grid.filter';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjGridFilterModule } from '@mescius/wijmo.angular2.grid.filter';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridModule, WjGridFilterModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    //
    // customize grid filter conditions
    let filter = wijmo.culture.FlexGridFilter,
      Operator = gridFilter.Operator;
    //
    filter.stringOperators = [
      { name: '(not set)', op: null },
      { name: 'Same', op: Operator.EQ },
      { name: 'Different', op: Operator.NE },
      { name: 'Bigger', op: Operator.GT },
      { name: 'Smaller', op: Operator.LT },
    ];
    //
    filter.numberOperators = [
      { name: '(not set)', Operator: null },
      { name: 'Same', op: Operator.EQ },
      { name: 'Different', op: Operator.NE },
      { name: 'Bigger', op: Operator.GT },
      { name: 'Smaller', op: Operator.LT },
    ];
    //
    filter.dateOperators = [
      { name: '(not set)', op: null },
      { name: 'Same', op: Operator.EQ },
      { name: 'Earlier', op: Operator.LT },
      { name: 'Later', op: Operator.GT },
    ];
    //
    filter.booleanOperators = [
      { name: '(not set)', op: null },
      { name: 'Is', op: Operator.EQ },
      { name: "Isn't", op: Operator.NE },
    ];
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
