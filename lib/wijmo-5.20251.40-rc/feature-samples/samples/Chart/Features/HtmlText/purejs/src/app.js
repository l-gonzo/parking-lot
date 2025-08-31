import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import { FlexChart } from '@mescius/wijmo.chart';
import { getData } from './data';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    new FlexChart('#chart', {
        header: 'Country <b>GDP</b>',
        headerStyle: { halign: 'left' },
        footer: 'Data Source: <a href="https://en.wikipedia.org/wiki/List_of_IMF_ranked_countries_by_GDP">Wikipedia</a>',
        footerStyle: { halign: 'left' },
        bindingX: 'htmlCountry',
        series: [
            {
                binding: '2014',
                name: '<span style="font-weight:bold;color:#66c2a4">2014</span>'
            },
            {
                binding: '2015',
                name: '<span style="font-weight:bold;color:#238b45">2015</span>'
            },
            {
                binding: '2016',
                name: '<span style="font-weight:bold;color:#00441b">2016</span>'
            }
        ],
        itemsSource: getData(),
        tooltip: { content: '{country} {seriesName} <br> {value}' },
        palette: ['rgba(102, 194, 164, 0.9)', 'rgba(35, 139, 69, 0.9)', 'rgba(0, 68, 27, 0.9)'],
        options: { htmlText: true }
    });
}
