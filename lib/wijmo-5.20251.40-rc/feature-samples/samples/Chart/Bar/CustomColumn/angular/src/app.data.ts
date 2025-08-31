import { Injectable } from '@angular/core';
//
@Injectable()
export class DataService {
    getData() {
        return [
            { name: 'New York', t: 55.8, t2023: 57.9, p: 49.2, p2023: 59.29 },
            { name: 'San Francisco', t: 57.7, t2023: 58.1, p: 22.89, p2023: 21.27 }
        ]
    }
}