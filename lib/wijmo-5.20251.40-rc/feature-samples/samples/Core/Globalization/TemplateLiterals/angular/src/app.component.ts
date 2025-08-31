import 'bootstrap.css';

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';

import { glbz } from '@mescius/wijmo';

@Component({
  standalone: true,
  imports: [BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  result1 = '';
  result2 = '';

  formatTemplate1(): string {
    return glbz`Today is \${new Date()}:d, and PI is \${Math.PI}:n4.`;
  }

  formatTemplate2(): string {
    return glbz`Today is \${new Date()}:'dddd, MMMM dd'.`;
  }
  format1() {
    this.result1 = glbz`Today is‌ ${new Date()}:d, and PI is‌ ${Math.PI}:n4.`;
  }
  format2() {
    this.result2 = glbz`Today is ${new Date()}:'dddd, MMMM dd'.`;
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
