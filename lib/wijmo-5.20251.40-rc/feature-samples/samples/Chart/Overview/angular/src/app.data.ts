import { Injectable } from '@angular/core';
import { httpRequest } from '@mescius/wijmo';
//
@Injectable()
export class DataService {
    getData(cb:Function) {
      httpRequest('data/data.json', {
        success: xhr => {
          let data = JSON.parse(xhr.responseText);
          data.forEach((v:any) => v.date = new Date(v.date));
          cb(data);
        }
      });
   }
}