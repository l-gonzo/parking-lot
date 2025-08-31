import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import * as wjcGrid from '@mescius/wijmo.grid';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
//
@Component({
  standalone: true,
  imports: [WjGridModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  private _theColumn: string;

  constructor() {
    this.data = this._getData();
  }

  @ViewChild('flex', { static: true }) flex: wjcGrid.FlexGrid;

  ngAfterViewInit() {
    this._makeDragSource(this.flex);
    this._makeDropTarget(document.querySelector('#theTarget'));
  }

  // make grid rows draggable
  private _makeDragSource(s: wjcGrid.FlexGrid) {
    // make rows draggable
    s.itemFormatter = (panel: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) => {
      if (panel.cellType == wjcGrid.CellType.RowHeader) {
        cell.textContent = (r + 1).toString();
        cell.draggable = true;
      }
    };
    // disable built-in row drag/drop
    s.addEventListener(
      s.hostElement,
      'mousedown',
      (e: MouseEvent) => {
        if (s.hitTest(e).cellType == wjcGrid.CellType.RowHeader) {
          e.stopPropagation();
        }
      },
      true,
    );
    // handle drag start
    s.addEventListener(
      s.hostElement,
      'dragstart',
      (e: DragEvent) => {
        let ht = s.hitTest(e);
        if (ht.cellType == wjcGrid.CellType.RowHeader) {
          s.select(new wjcGrid.CellRange(ht.row, 0, ht.row, s.columns.length - 1));
          e.dataTransfer.effectAllowed = 'copy';
          e.dataTransfer.setData('text', ht.row.toString());
        }
      },
      true,
    );
  }

  // enable drop operations on an element
  private _makeDropTarget(s: HTMLElement) {
    s.addEventListener('dragover', (e: DragEvent) => {
      let dragRow = e.dataTransfer.getData('text');
      if (dragRow != null) {
        e.dataTransfer.dropEffect = 'copy';
        e.preventDefault();
      }
    });
    s.addEventListener('drop', (e: DragEvent) => {
      let dragRow = e.dataTransfer.getData('text');
      if (dragRow != null) {
        let item = this.flex.rows[parseInt(dragRow)].dataItem;
        alert('thanks for dropping row ' + JSON.stringify(item) + ' here.');
        e.preventDefault();
      }
    });
  }

  private _getData() {
    // generate some random data
    let countries = 'US,Germany,UK,Japan,Italy,Greece'.split(','),
      data = [];
    for (let i = 0; i < countries.length; i++) {
      data.push({
        country: countries[i],
        downloads: Math.round(Math.random() * 20000),
        sales: Math.random() * 10000,
        expenses: Math.random() * 5000,
      });
    }
    return data;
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
