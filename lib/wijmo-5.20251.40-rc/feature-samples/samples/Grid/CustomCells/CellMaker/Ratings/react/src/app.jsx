import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { CollectionView } from '@mescius/wijmo';
import { CellMaker } from '@mescius/wijmo.grid.cellmaker';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import './app.css';
import { getData, getCountries } from './data';
const countries = getCountries();
const view = new CollectionView(getData(1000), {
    getError: (item, prop) => {
        if (prop == 'rating') {
            if (item.rating < 0 || item.rating > 5) {
                return 'Ratings should be between zero and five.';
            }
        }
        return null;
    }
});
function App() {
    return (<div className="container-fluid">
      <FlexGrid showMarquee={true} selectionMode="MultiRange" autoGenerateColumns={false} itemsSource={view}>
        <FlexGridColumn binding="id" header="ID" isReadOnly={true} width={80}/>
        <FlexGridColumn binding="country" header="Country" dataMap={countries}/>
        <FlexGridColumn binding="rating" header="Rating (no stars)"/>
        <FlexGridColumn binding="rating" header="Rating (editable)" width={220} align="center" cellTemplate={CellMaker.makeRating({
            range: [0, 5],
            label: 'Edit Product Rating'
        })}/>
        <FlexGridColumn binding="rating" header="Rating (read-only)" isReadOnly={true} width={220} align="center" cssClass="custom-rating" cellTemplate={CellMaker.makeRating({
            range: [0, 5],
            label: 'See Product Rating'
        })}/>
      </FlexGrid>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
