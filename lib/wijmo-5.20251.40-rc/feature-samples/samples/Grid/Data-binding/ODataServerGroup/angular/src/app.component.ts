import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { ODataCollectionView } from '@mescius/wijmo.odata';
import { createElement } from '@mescius/wijmo';
import * as wjcGrid from '@mescius/wijmo.grid';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjGridFilterModule } from '@mescius/wijmo.angular2.grid.filter';
import { CollectionViewNavigator} from '@mescius/wijmo.input';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { ElementRef } from '@angular/core';

//
@Component({
    standalone: true,
    imports: [WjGridModule, WjGridFilterModule, WjInputModule, BrowserModule],
    selector: 'app-component',
    templateUrl: 'src/app.component.html'
})
export class AppComponent {
    customers: ODataCollectionView;
    // odata config
    url: string = "https://demodata.mescius.io/adventureworks/odata/v1/";
    tableName: string = "SalesOrderHeaders";
    fields: string[] = "AccountNumber,PurchaseOrderNumber,SalesOrderNumber,SubTotal,TaxAmt,Freight,TotalDue,ModifiedDate".split(',');
    // feature settings
    cvSettings = {
        fields: this.fields,
        groupOnServer: true,
        groupLazyLoading: true,
        groupDescriptions: ['AccountNumber'],
        pageSize: 10,
        loading:()=>this.toggleSpinner(this._flexGrid,true),
        loaded:()=>this.toggleSpinner(this._flexGrid,false)
    }
    @ViewChild('flex', { static: true }) private _flexGrid: wjcGrid.FlexGrid;
    @ViewChild('pager', { static: true }) private _pager: CollectionViewNavigator;
    @ViewChild('pageChecker',{static:true}) private pageChecker:ElementRef;
    constructor() {
        this.customers = new ODataCollectionView(this.url, this.tableName, this.cvSettings);
    }
      //show gif loader while data loading
    toggleSpinner(grid:wjcGrid.FlexGrid, show:boolean){
        let _rect = grid.controlRect;
        let elem:HTMLElement = grid.hostElement.querySelector('.spinner');
        if(!elem)
            elem = createElement(`<div class='spinner' style="left:${_rect.left}px;top:${_rect.top}px;width:${_rect.width}px;height:${_rect.height}px;"><img src="resources/Rounded%20blocks.gif"></div>`,grid.hostElement);
        elem.style.display = show ? 'block':'none';
    }
    toggleFeature(feature: string) {
        const pageChecker = this.pageChecker.nativeElement as HTMLInputElement;
        //default server grouping
        if (feature == 'groupServer') {
            this.cvSettings.groupLazyLoading = false;
        }
        //enable group lazy loading
        if (feature == "lazyload") {
            this.cvSettings.groupLazyLoading = true;
        }
        if(feature == 'paging'){
            this.cvSettings.pageSize = pageChecker.checked ? 10 : 0;
            this._pager.hostElement.style.display = pageChecker.checked ? "inline-flex" : "none";
        }
        // reset itemsSource
        const cv = new ODataCollectionView(this.url, this.tableName, this.cvSettings);
        this._flexGrid.itemsSource =cv;
        this._pager.cv = cv;
    }
}
//


//
enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
    // Bootstrap application 
    bootstrapApplication(AppComponent).catch(err => console.error(err));
});