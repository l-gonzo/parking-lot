import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, ElementRef, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import * as wjGrid from '@mescius/wijmo.grid';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
//
@Component({
    standalone: true,
    imports: [WjGridModule, BrowserModule],
    selector: 'app-component',
    templateUrl: 'src/app.component.html'
})
export class AppComponent {
    data: any[];

    // references FlexGrid named 'flex' in the view
    @ViewChild('flex', { static: true }) flex: wjGrid.FlexGrid;
    @ViewChild('cboFlexGridSortOrder', { static: true }) cboFlexGridSortOrder: ElementRef;
    @ViewChild('cboColumns', { static: true }) cboColumns: ElementRef;
    @ViewChild('cboColumnSortOrder', { static: true }) cboColumnSortOrder: ElementRef;
    @ViewChild('colList', { static: true }) colList: ElementRef;

    constructor() {
        this.data = this._getData();       
    }

    ngAfterViewInit() {
        this.cboFlexGridSortOrder.nativeElement.value = wjGrid.SortOrder[this.flex.sortOrder];
       
        for (let c = 0; c< this.flex.columns.length; c++) {
            let col = this.flex.columns[c];
            if(col.allowSorting) {
                this.cboColumns.nativeElement.options.add(new Option(col.header, c.toString()));
            }
            let sortOrder = this.flex.columns[c].sortOrder == null ? col.allowSorting ? 'Default' : 'null' : wjGrid.SortOrder[this.flex.columns[c].sortOrder];
            let li = document.createElement('li');
            let liContent = document.createElement('p');
            liContent.innerHTML = col.header + " - <b>" + sortOrder + "</b>";
            li.appendChild(liContent);
            this.colList.nativeElement.appendChild(li);
        }
    }

    private _getData() {
        let countries = 'US,Germany,UK,Japan,Italy,Greece'.split(','),
            data = [];
        for (let i = 0; i < countries.length; i++) {
            data.push({
                id: i,
                country: countries[i],
                downloads: Math.round(Math.random() * 20000),
                sales: Math.random() * 10000,
                expenses: Math.random() * 5000
            });
        }
        return data;
    }

    cboFlexGridSortOrder_change(s: HTMLElement) {
        // @ts-ignore
        this.flex.sortOrder = wjGrid.SortOrder[this.cboFlexGridSortOrder.nativeElement.value];
    }

    cboColumns_change(s: HTMLElement) {
        if(this.cboColumns.nativeElement.value == "-1")
            this.cboColumnSortOrder.nativeElement.setAttribute('disabled', 'disabled');
        else {
            this.cboColumnSortOrder.nativeElement.removeAttribute('disabled');
            let selCol = parseInt(this.cboColumns.nativeElement.value);
            this.cboColumnSortOrder.nativeElement.value = this.flex.columns[selCol].sortOrder == null ? null : wjGrid.SortOrder[this.flex.columns[selCol].sortOrder];
        }
    }

    cboColumnSortOrder_change(s: HTMLElement) {
        let selCol = parseInt(this.cboColumns.nativeElement.value);
        let selSortOrder = this.cboColumnSortOrder.nativeElement.value;
        if(selSortOrder == 'null')
            selSortOrder = 'Default';
        if(selCol != -1) {
            // @ts-ignore
           this.flex.columns[selCol].sortOrder = selSortOrder == 'null' ? null : wjGrid.SortOrder[selSortOrder];
           this.colList.nativeElement.children[(selCol as any)].innerHTML = this.flex.columns[selCol].header + " - <b>" + selSortOrder + "</b>";
        }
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