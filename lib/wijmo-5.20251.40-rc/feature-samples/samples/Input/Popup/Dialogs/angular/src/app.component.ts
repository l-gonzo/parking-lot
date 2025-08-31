import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import '@angular/compiler';
import './styles.css';
//
import * as input from '@mescius/wijmo.input';
//
import { Directive, forwardRef, Attribute, Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { Validator, AbstractControl, NG_VALIDATORS, FormsModule } from '@angular/forms';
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
  onSubmit(popup: input.Popup) {
    alert('form submitted');
    popup.hide();
  }
}
//
// EqualValidator
@Directive({
  selector: '[validateEqual][formControlName],[validateEqual][formControl],[validateEqual][ngModel]',
  providers: [{ provide: NG_VALIDATORS, useExisting: forwardRef(() => EqualValidator), multi: true }],
})
export class EqualValidator implements Validator {
  constructor(@Attribute('validateEqual') public validateEqual: string) {}
  //
  validate(c: AbstractControl): { [key: string]: any } {
    // self value (e.g. retype password)
    let v = c.value;
    // control value (e.g. password)
    let e = c.root.get(this.validateEqual);
    //
    // value not equal
    if (e && v !== e.value)
      return {
        validateEqual: false,
      };
    //
    return null;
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
