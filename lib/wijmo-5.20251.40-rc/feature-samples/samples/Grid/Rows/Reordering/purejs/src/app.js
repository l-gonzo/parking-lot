import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import { AllowDragging, FlexGrid, SelectionMode } from '@mescius/wijmo.grid';
import { getData } from './data';
document.readyState === 'complete' ? init() : window.onload = init;
function init() {
    // create the grid with draggable rows
    let dragIndex;
    let theGrid = new FlexGrid('#theGrid', {
        itemsSource: getData(50),
        selectionMode: SelectionMode.ListBox,
        alternatingRowStep: 0,
        allowSorting: false,
        allowDragging: AllowDragging.Both,
        // save the drag row index when dragging starts
        draggingRow: (s, e) => {
            dragIndex = e.row;
            s.collectionView.moveCurrentToPosition(dragIndex);
        },
        // reorder items in the data source when dragging ends
        draggedRow: (s, e) => {
            let dropIndex = e.row, arr = s.collectionView.sourceCollection;
            s.collectionView.deferUpdate(() => {
                let item = arr[dragIndex];
                arr.splice(dragIndex, 1);
                arr.splice(dropIndex, 0, item);
                s.collectionView.moveCurrentToPosition(dropIndex);
            });
        },
    });
    // show the current item
    document.getElementById('currItem').addEventListener('click', () => {
        let currItem = JSON.stringify(theGrid.collectionView.currentItem);
        alert('The currentItem is: ' + currItem);
    });
}
