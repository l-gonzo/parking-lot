import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { CollectionView } from '@mescius/wijmo';
import { ComboBox } from '@mescius/wijmo.react.input';
import { getCountries, getCities } from './data';
const cities = new CollectionView(getCities());
const countries = new CollectionView(getCountries(), {
    currentChanged: (sender) => {
        cities.refresh(); // apply the filte
    }
});
cities.filter = (city) => {
    return countries.currentItem.id == city.country;
};
function App() {
    return (<main className="container-fluid">
      <ComboBox displayMemberPath="name" itemsSource={countries}/>
      <ComboBox displayMemberPath="name" itemsSource={cities}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
