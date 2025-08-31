import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as wjOlap from '@mescius/wijmo.olap';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjOlapModule } from '@mescius/wijmo.angular2.olap';
import { DataService } from './app.data';

// custom template for PivotPanel, which uses Grid-based layout for the PivotPanel
const customTemplate: string = `
  <div class="root">   
     <div class="field-list-label">   
       <label wj-part="g-flds"></label>   
     </div>   
     <div class="field-list pad">   
       <div wj-part="d-fields"></div>   
     </div>   
     <div class="drag-areas-label">   
       <label wj-part="g-drag"></label>   
     </div>   
     <div class="filter-list pad">   
       <label>   
         <span class="wj-glyph wj-glyph-filter"></span>    
         <span wj-part="g-flt"></span>   
       </label>   
       <div wj-part="d-filters"></div>   
     </div>   
     <div class="column-list pad bdr-left">   
       <label>   
         <span class="wj-glyph">⫴</span>    
         <span wj-part="g-cols"></span>   
       </label>   
       <div wj-part="d-cols"></div>   
     </div>   
     <div class="row-list pad bdr-top">   
       <label>   
         <span class="wj-glyph">≡</span>    
         <span wj-part="g-rows"></span>   
       </label>   
       <div wj-part="d-rows"></div>   
     </div>   
     <div class="values-list pad bdr-left bdr-top">   
       <label>   
         <span class="wj-glyph">Σ</span>    
         <span wj-part="g-vals"></span>   
       </label>   
       <div wj-part="d-vals"></div>   
     </div>   
		 <div wj-part="d-prog" class="progress-bar"></div>   
     <div class="control-area">   
       <label>   
         <input wj-part="chk-defer" type="checkbox">    
         <span wj-part="g-defer">Defer Updates</span>   
       </label>   
       <button wj-part="btn-update" class="wj-btn wj-state-disabled" type="button" disabled>
         Update   
       </button>   
     </div>   
   </div>`;
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjOlapModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  ngPanel: wjOlap.PivotEngine;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    // apply custom template to PivotPanel
    wjOlap.PivotPanel.controlTemplate = customTemplate;
    this.ngPanel = new wjOlap.PivotEngine({
      itemsSource: dataService.getData(), // raw data
      valueFields: ['Amount'], // summarize amounts
      rowFields: ['Buyer', 'Type'], // summarize amounts
    });

    this.ngPanel.fields.getField('Amount').format = 'c0';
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
