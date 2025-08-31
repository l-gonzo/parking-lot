import { Component, Input, ViewChild } from '@angular/core';
import { MultiAutoComplete } from '@mescius/wijmo.input';

@Component({
  selector: 'app-dialog-add-symbol',
  templateUrl: './dialog-add-symbol.component.html',
  styleUrls: ['./dialog-add-symbol.component.css'],
  standalone: false,
})
export class DialogAddSymbolComponent {
  @ViewChild('symbolsList', { static: true }) symbolsList: MultiAutoComplete;
  @Input() 
  set allSymbols(val: string[]) {
    if (val) {
      this._allSymbols = val;
      this.refresh();
    }
  };
  private _allSymbols: string[];

  @Input() 
  set selectedSymbols(val: string[]) {
    this._selectedSymbols = [...val];
  }
  _selectedSymbols: string[] = [];

  @Input() onSave: (symbols?: string[]) => void;

  availableSymbols: string[];
  availableSymbolsList: string;

  constructor() { }

  refresh(): void {
    if (this._allSymbols) {
      this.availableSymbols = this._allSymbols.filter((symbol: string) => 
        this._selectedSymbols.indexOf(symbol) == -1
      );
      this.availableSymbolsList = this.availableSymbols.join(', ');
    }
  }

  save(): void {
    this.onSave(this._selectedSymbols);
  }
  cancel(): void {
    this.onSave();
  }

  selectedItemsChanged(): void {
    this.refresh(); //update the available symbols list
  }
}
