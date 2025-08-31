function getData() {
    return [
        {
            header: 'root 1', items: [
                { header: 'Item 1.1' },
                { header: 'Item 1.2' },
                { header: 'Item 1.3' }
            ]
        }
    ];
}
function getAnotherData() {
    return [
        {
            header: 'root 2', items: [
                { header: 'Item 2.1' },
                { header: 'Item 2.2' },
                { header: 'Item 2.3' }
            ]
        }
    ];
}
export const data = getData();
export const anotherData = getAnotherData();
