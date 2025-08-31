import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, enableProdMode, Inject, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { Color, Globalize } from '@mescius/wijmo';
//
@Component({
  standalone: true,
  imports: [WjInputModule, FormsModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  fore = 'black';
  back = 'white';
  ratio = this.getRatio(this.fore, this.back);

  getRatio(fore: string, back: string): number {
    let lFore = this.getRelativeLuminance(fore);
    let lBack = this.getRelativeLuminance(back);
    return (Math.max(lFore, lBack) + 0.05) / (Math.min(lFore, lBack) + 0.05);
  }

  colorChanged(sender: any) {
    this.fore = sender.value;
    this.ratio = this.getRatio(this.fore, this.back);
  }

  backChanged(sender: any) {
    this.back = sender.value;
    this.ratio = this.getRatio(this.fore, this.back);
  }

  format(value: any, format: string): string {
    return Globalize.format(value, format);
  }

  // https://developer.mozilla.org/en-US/docs/Web/Accessibility/Understanding_Colors_and_Luminance
  getRelativeLuminance(color: string): number {
    let c = new Color(color);
    let r = this.getChannel(c.r);
    let g = this.getChannel(c.g);
    let b = this.getChannel(c.b);
    return r * 0.2126 + g * 0.7152 + b * 0.0722;
  }
  getChannel(rgb: number): number {
    rgb /= 255;
    return rgb <= 0.03928 ? rgb / 12.92 : Math.pow((rgb + 0.055) / 1.055, 2.4);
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
