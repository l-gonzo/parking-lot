// Comparison of imports vs exports of the United States https://en.wikipedia.org/wiki/Comparison_of_imports_vs_exports_of_the_United_States
function getData() {
    return [
        { month: 'Jan', low: -2.8, high: 3.5 },
        { month: 'Feb', low: -1.7, high: 5.3 },
        { month: 'Mar', low: 1.8, high: 9.8 },
        { month: 'Apr', low: 7.1, high: 16.2 },
        { month: 'May', low: 12.2, high: 21.6 },
        { month: 'Jun', low: 17.6, high: 26.3 },
        { month: 'Jul', low: 20.4, high: 28.9 },
        { month: 'Aug', low: 19.9, high: 28.1 },
        { month: 'Sep', low: 16, high: 24 },
        { month: 'Oct', low: 10, high: 17.7 },
        { month: 'Nov', low: 5.3, high: 12.1 },
        { month: 'Dec', low: 0, high: 6.1 }
    ];
}
export const data = getData();
export const palette = [
    'rgba(136,189,230,1)',
    'rgba(251,178,88,1)',
    'rgba(144,205,151,1)',
    'rgba(246,170,201,1)',
    'rgba(191,165,84,1)',
    'rgba(188,153,199,1)',
    'rgba(237,221,70,1)',
    'rgba(240,126,110,1)',
    'rgba(140,140,140,1)'
];
