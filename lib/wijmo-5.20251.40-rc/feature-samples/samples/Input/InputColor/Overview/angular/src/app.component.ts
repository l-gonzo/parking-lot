import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as input from '@mescius/wijmo.input';
//
import '@angular/compiler';
import { Component, enableProdMode, Inject, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { DataService, TPalette } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjInputModule, FormsModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  private _showAlphaChannel = true;
  //
  palettes: TPalette[];
  background: string;
  @ViewChild('theInputColorCst', { static: true }) theInputColorCst: input.InputColor;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.palettes = dataService.getPalettes();
  }
  //
  get showAlphaChannel() {
    return this._showAlphaChannel;
  }
  set showAlphaChannel(value: boolean) {
    if (value !== this._showAlphaChannel) {
      this._showAlphaChannel = value;
      this.theInputColorCst.colorPicker.showAlphaChannel = value;
    }
  }
  //
  changePalette(palette: TPalette) {
    this.theInputColorCst.colorPicker.palette = palette.colors;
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
