import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
import * as input from '@mescius/wijmo.input';
//
import '@angular/compiler';
import {
  Component,
  enableProdMode,
  ElementRef,
  Inject,
  ViewChild,
  OnInit,
  ɵresolveComponentResources,
} from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { DataService, TMenuTree, TMenuItem } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjInputModule, FormsModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent implements OnInit {
  @ViewChild('menuTarget', { static: true }) private _menuTarget: ElementRef; // element used to show menu commands
  @ViewChild('fileMenu', { static: true }) private _fileMenu: input.Menu;
  @ViewChild('editMenu', { static: true }) private _editMenu: input.Menu;
  @ViewChild('formatMenu', { static: true }) private _formatMenu: input.Menu;
  private _rtl = false;
  //
  menuTree: TMenuTree;
  isAnimated = true;
  openOnHover = true;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.menuTree = dataService.getMenuTree();
  }
  //
  get rtl(): boolean {
    return this._rtl;
  }
  set rtl(value: boolean) {
    let menubar = <HTMLElement>document.querySelector('.menubar');
    menubar.setAttribute('dir', (this._rtl = value) ? 'rtl' : 'ltr');
    wijmo.Control.refreshAll(menubar);
  }
  //
  ngOnInit() {
    this._fileMenu.itemClicked.addHandler(this.menuItemClicked.bind(this));
    this._editMenu.itemClicked.addHandler(this.menuItemClicked.bind(this));
    this._formatMenu.command = this.formatMenuCommand;
  }
  //
  menuItemClicked(menu: input.Menu) {
    this._menuTarget.nativeElement.innerHTML = `Thank you for clicking <b><i>${menu.text}</i></b>!`;
  }
  //
  formatMenuCommand = {
    executeCommand: (param: TMenuItem) => {
      let ts = this._menuTarget.nativeElement.style;
      let cs = getComputedStyle(this._menuTarget.nativeElement);
      //
      switch (param.prop) {
        case 'face':
          ts.fontFamily = param.header;
          break;
        case 'font':
          switch (param.header) {
            case 'Bold':
              ts.fontWeight = ts.fontWeight ? '' : 'bold';
              break;
            case 'Italic':
              ts.fontStyle = ts.fontStyle ? '' : 'italic';
              break;
            case 'Underline':
              ts.textDecoration = ts.textDecoration ? '' : 'underline';
              break;
            case 'Larger':
              ts.fontSize = parseFloat(cs.fontSize) * 1.2 + 'px';
              break;
            case 'Smaller':
              ts.fontSize = parseFloat(cs.fontSize) * 0.8 + 'px';
              break;
          }
          break;
        case 'color':
          ts.color = param.header.toLowerCase();
          break;
        case 'background':
          ts.background = param.header.toLowerCase();
          break;
      }
    },
    canExecuteCommand: (param: TMenuItem) => {
      let ts = this._menuTarget.nativeElement.style;
      let cs = getComputedStyle(this._menuTarget.nativeElement);
      //
      switch (param.prop) {
        case 'face':
          return ts.fontFamily != param.header;
        case 'font':
          switch (param.header) {
            case 'Larger':
              return parseFloat(cs.fontSize) < 24;
            case 'Smaller':
              return parseFloat(cs.fontSize) > 8;
          }
          break;
        case 'color':
        case 'background':
          let color = param.header.toLowerCase();
          return ts.color != color && ts.backgroundColor != color;
      }
      return true;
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
