import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
import * as input from '@mescius/wijmo.input';
import * as nav from '@mescius/wijmo.nav';
//
import '@angular/compiler';
import {
  Component,
  enableProdMode,
  ElementRef,
  ViewChild,
  AfterViewInit,
  ɵresolveComponentResources,
} from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjNavModule } from '@mescius/wijmo.angular2.nav';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
//
@Component({
  standalone: true,
  imports: [WjNavModule, WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent implements AfterViewInit {
  @ViewChild('ribbon', { static: true }) private _ribbon: nav.TabPanel;
  @ViewChild('editor', { static: true }) private _editor: ElementRef;
  private _selection: Range;
  //
  ngAfterViewInit() {
    this.execCommand('styleWithCSS', true);
    //
    if (localStorage.editorContent) {
      this._editor.nativeElement.innerHTML = localStorage.editorContent;
    }
    //
    // toggle ribbon content visibility on double-clicks, restore on clicks
    document.querySelector('.wj-tabheaders').addEventListener('dblclick', (e) => {
      if (!wijmo.hasClass(e.target as Element, 'wj-tabheader')) {
        wijmo.toggleClass(this._ribbon.hostElement, 'hide-content');
      }
    });
    document.querySelector('.wj-tabheaders').addEventListener('click', (e) => {
      if (wijmo.hasClass(e.target as Element, 'wj-tabheader')) {
        wijmo.toggleClass(this._ribbon.hostElement, 'hide-content', false);
      }
    });
    //
    this._addTooltips(this._ribbon);
    //
    // save/restore editor selection on focus changes
    this._editor.nativeElement.addEventListener('keyup', () => (this._selection = this._saveSelection()));
    this._editor.nativeElement.addEventListener('mouseup', () => (this._selection = this._saveSelection()));
    this._editor.nativeElement.addEventListener('focus', () => this._restoreSelection(this._selection));
  }
  //
  // execute editor commands
  execCommand(cmd: string, parm?: any) {
    this._editor.nativeElement.focus();
    document.execCommand(cmd, false, parm);
  }
  //
  showPicker(picker: input.ColorPicker, e: Event) {
    picker.hostElement.id = (e.target as HTMLElement).id;
    wijmo.showPopup(picker.hostElement, e.target, false, true, false);
    picker.focus();
  }
  hidePicker(picker: input.ColorPicker) {
    this.execCommand(picker.hostElement.id == 'color' ? 'foreColor' : 'backColor', picker.value);
    wijmo.hidePopup(picker.hostElement);
  }
  //
  onTabPanelClick(e: Event) {
    switch ((e.target as HTMLElement).id) {
      // format group
      case 'save':
        localStorage.editorContent = this._editor.nativeElement.innerHTML;
        alert('Document Saved to Local Storage.');
        break;
      case 'undo':
      case 'redo':
      case 'preview':
      case 'removeFormat':
      case 'cut':
      case 'copy':
      case 'paste':
      case 'selectAll':
        this.execCommand((e.target as HTMLElement).id);
        break;
      //
      // font group
      case 'bold':
      case 'italic':
      case 'underline':
      case 'strikethrough':
      case 'subscript':
      case 'superscript':
        this.execCommand((e.target as HTMLElement).id);
        break;
      //
      case 'click-me':
        alert('Wijmo Ribbon Sample');
    }
  }
  //
  private _addTooltips(ctl: nav.TabPanel) {
    let tt = new wijmo.Tooltip();
    let els = ctl.hostElement.querySelectorAll('[aria-label]');
    for (let i = 0; i < els.length; i++) {
      tt.setTooltip(els[i], els[i].getAttribute('aria-label'));
    }
  }
  //
  private _saveSelection() {
    let sel: Selection = window.getSelection();
    return sel && sel.rangeCount ? sel.getRangeAt(0) : null;
  }
  //
  private _restoreSelection(range: Range) {
    if (range) {
      let sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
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
