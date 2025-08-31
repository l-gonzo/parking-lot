import { Injectable } from '@angular/core';
import { DateTime } from '@mescius/wijmo';

export interface DataItem {
    orderId: number;
    platform: string;
    product: string;
    agent: string;
    region: string;
    date: Date;
    sales: number;
    downloads: number;
    revenue: number;
}

var products = [
    { product: 'Wijmo', platform: 'Web' },
    { product: 'ActiveReports', platform: 'Desktop' },
    { product: 'ActiveReportsJS', platform: 'Web' },
    { product: 'ComponentOne', platform: 'Desktop' },
    { product: 'Spread', platform: 'Desktop' },
    { product: 'SpreadJS', platform: 'Web' },
    { product: 'GCDocs', platform: 'Desktop' }
];

var agents = [
    { agent: 'Ashlyn Dunlop', region: 'East' },
    { agent: 'Keith Vang', region: 'East' },
    { agent: 'Bobbi Rodrigues', region: 'West' },
    { agent: 'Charli Medina', region: 'West' },
    { agent: 'Kaitlin Salt', region: 'West' },
];
function randomInt(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

@Injectable()
export class DataService {
    addData(data: DataItem[], cnt: number): DataItem[] {
        var year = new Date().getFullYear();
        for(var i = 0; i < cnt; i++) {
            let productIndex = randomInt(0, 6);
            let agentIndex = randomInt(0, 4);
            data.push({
                orderId: randomInt(1, 10000),
                platform: products[productIndex].platform,
                product: products[productIndex].product,
                agent: agents[agentIndex].agent,
                region: agents[agentIndex].region,
                date: new Date(year - randomInt(0, 2), randomInt(0, 11), randomInt(0, 27)),
                sales: randomInt(1500, 3500),
                downloads: randomInt(10, 200),
                revenue: randomInt(500, 1000)
            });
        }
        return data;
    }
}