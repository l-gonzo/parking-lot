import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as input from '@mescius/wijmo.input';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
//
@Component({
  standalone: true,
  imports: [WjInputModule, FormsModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  showAlert(popup: input.Popup) {
    popup.show(true, (sender: input.Popup) => {
      alert('you entered: ' + sender.dialogResult);
    });
  }
  //
  showPrompt(popup: input.Popup) {
    popup.show(true, (sender: input.Popup) => {
      let result =
        sender.dialogResult && sender.dialogResult.indexOf('ok') > -1
          ? popup.hostElement.querySelector('input').value
          : null;
      alert('you entered: ' + result);
    });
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
