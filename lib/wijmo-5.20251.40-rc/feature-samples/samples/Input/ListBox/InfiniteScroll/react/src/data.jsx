function getData() {
    let arr = [];
    for (let i = 0; i < 20; i++) {
        arr.push('item ' + i);
    }
    return arr;
}
export const data = getData();
