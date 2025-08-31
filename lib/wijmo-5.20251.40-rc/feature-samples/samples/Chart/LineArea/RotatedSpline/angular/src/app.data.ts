import { Injectable } from '@angular/core';
//
@Injectable()
// The climate of New York & Los Angeles
// https://en.wikipedia.org/wiki/Climate_of_New_York
// https://en.wikipedia.org/wiki/Climate_of_Los_Angeles
export class DataService {
    getData() {
        return [
        { month: 'Jan', ny: 0.9, la:14.7 },
        { month: 'Feb', ny: 2.2, la:15.0 },
        { month: 'Mar', ny: 6.0, la:16.2 },
        { month: 'Apr', ny:12.1, la:17.6 },
        { month: 'May', ny:17.3, la:18.8 },
        { month: 'Jun', ny:22.2, la:20.7 },
        { month: 'Jul', ny:25.3, la:22.9 },
        { month: 'Aug', ny:24.5, la:23.7 },
        { month: 'Sep', ny:20.7, la:23.1 },
        { month: 'Oct', ny:14.4, la:20.7 },
        { month: 'Nov', ny: 8.9, la:17.2 },
        { month: 'Dec', ny: 3.9, la:14.3 }
        ];
    }
}