import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    const renderCalendar = () => {
        const curr = new Date();
        const firstDay = new Date(curr.setDate(curr.getDate() - curr.getDay()));
        const lastDay = new Date(curr.setDate(curr.getDate() - curr.getDay() + 6));
        return (<wjInput.Calendar showHeader={false} min={firstDay} max={lastDay}/>);
    };
    return (<main className="container-fluid">
      {renderCalendar()}
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
