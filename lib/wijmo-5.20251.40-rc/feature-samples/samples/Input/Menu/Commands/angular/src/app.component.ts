import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
//
@Component({
  standalone: true,
  imports: [WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  tax = 0.0825;
  command = {
    // execute the command
    executeCommand: (arg: any) => {
      if (wijmo.isNumber(arg)) {
        this.tax += arg;
      }
    },
    //
    // check if a command can be executed
    canExecuteCommand: (arg: any) => {
      if (wijmo.isNumber(arg)) {
        let val = this.tax + arg;
        return val >= 0 && val <= 1;
      }
      return false;
    },
  };
}
//

//
enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
