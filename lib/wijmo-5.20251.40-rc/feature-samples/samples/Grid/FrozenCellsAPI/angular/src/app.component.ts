import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, enableProdMode, NgModule, ViewChild } from '@angular/core';

import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { BrowserModule } from '@angular/platform-browser';
import * as wjcGrid from '@mescius/wijmo.grid';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
//
@Component({
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];

  // DataSvc will be passed by derived classes
  constructor() {
    this.data = this._getData();
  }

  @ViewChild('flex', { static: true }) grid: wjcGrid.FlexGrid;

  freezeCells(
    topFreeze: HTMLInputElement,
    bottomFreeze: HTMLInputElement,
    leftFreeze: HTMLInputElement,
    rightFreeze: HTMLInputElement,
  ) {
    const frozenCells = {
      top: parseInt(topFreeze.value) || 0,
      bottom: parseInt(bottomFreeze.value) || 0,
      left: parseInt(leftFreeze.value) || 0,
      right: parseInt(rightFreeze.value) || 0,
    };

    // Apply the frozenCells to the grid
    this.grid.frozenCells = frozenCells;
    // Read back what was actually applied
    const appliedFrozenCells = this.grid.frozenCells;

    // Prepare the message
    const messageElement = document.getElementById('errorMsg');
    let appliedFreezeMsg = 'Applied freeze: ';

    if (Object.keys(appliedFrozenCells).length === 0) {
      appliedFreezeMsg += 'None';
    } else {
      appliedFreezeMsg += (Object as any)
        .entries(appliedFrozenCells)
        .map(([key, value]: [string, any]) => `${key}: ${value}`)
        .join(', ');
    }

    // Display the message
    messageElement.style.display = 'block';
    messageElement.style.color = 'green';
    messageElement.textContent = appliedFreezeMsg;
  }

  clearFreezeCells(
    topFreeze: HTMLInputElement,
    bottomFreeze: HTMLInputElement,
    leftFreeze: HTMLInputElement,
    rightFreeze: HTMLInputElement,
  ) {
    this.grid.frozenCells = { top: 0, bottom: 0, left: 0, right: 0 };
    topFreeze.value = bottomFreeze.value = leftFreeze.value = rightFreeze.value = '0';
    this.handleInputChange(topFreeze, bottomFreeze, leftFreeze, rightFreeze);
    document.getElementById('errorMsg').innerHTML = '';
  }

  handleInputChange(
    topFreeze: HTMLInputElement,
    bottomFreeze: HTMLInputElement,
    leftFreeze: HTMLInputElement,
    rightFreeze: HTMLInputElement,
  ) {
    const topValue = parseInt(topFreeze.value, 10) || 0;
    const bottomValue = parseInt(bottomFreeze.value, 10) || 0;
    const leftValue = parseInt(leftFreeze.value, 10) || 0;
    const rightValue = parseInt(rightFreeze.value, 10) || 0;

    this.toggleDisable(topValue, bottomFreeze);
    this.toggleDisable(bottomValue, topFreeze);
    this.toggleDisable(leftValue, rightFreeze);
    this.toggleDisable(rightValue, leftFreeze);
  }

  toggleDisable(primaryValue: number, secondaryElement: HTMLInputElement) {
    secondaryElement.disabled = primaryValue > 0;
  }

  private _getData() {
    // generate some random data
    var countries = 'US,Germany,UK,Japan,Italy,Greece'.split(','),
      data = [];
    for (var i = 0; i < 200; i++) {
      data.push({
        id: i,
        country: countries[i % countries.length],
        downloads: Math.round(Math.random() * 20000),
        sales: Math.random() * 10000,
        expenses: Math.random() * 5000,
        num1: Math.random() * 5000,
        num2: Math.random() * 5000,
        num3: Math.random() * 5000,
        num4: Math.random() * 5000,
        num5: Math.random() * 5000,
      });
    }
    return data;
  }
}
//
@NgModule({
  imports: [WjGridModule, BrowserModule],
  declarations: [AppComponent],
  bootstrap: [AppComponent],
})
export class AppModule {}
//
enableProdMode();
// Bootstrap application with hash style navigation and global services.
platformBrowserDynamic().bootstrapModule(AppModule);
