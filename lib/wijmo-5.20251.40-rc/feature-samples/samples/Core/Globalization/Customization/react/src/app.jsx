import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect } from 'react';
import * as wjGrid from '@mescius/wijmo.react.grid';
import * as wjGridFilter from '@mescius/wijmo.react.grid.filter';
import * as wijmo from '@mescius/wijmo';
import * as gridFilter from '@mescius/wijmo.grid.filter';
import './app.css';
import { data } from './data';
function App() {
    useEffect(() => {
        // customize grid filter conditions
        let filter = wijmo.culture.FlexGridFilter, Operator = gridFilter.Operator;
        //
        filter.stringOperators = [
            { name: "(not set)", op: null },
            { name: "Same", op: Operator.EQ },
            { name: "Different", op: Operator.NE },
            { name: "Bigger", op: Operator.GT },
            { name: "Smaller", op: Operator.LT }
        ];
        //
        filter.numberOperators = [
            { name: "(not set)", Operator: null },
            { name: "Same", op: Operator.EQ },
            { name: "Different", op: Operator.NE },
            { name: "Bigger", op: Operator.GT },
            { name: "Smaller", op: Operator.LT }
        ];
        //
        filter.dateOperators = [
            { name: "(not set)", op: null },
            { name: "Same", op: Operator.EQ },
            { name: "Earlier", op: Operator.LT },
            { name: "Later", op: Operator.GT }
        ];
        //
        filter.booleanOperators = [
            { name: "(not set)", op: null },
            { name: "Is", op: Operator.EQ },
            { name: "Isn't", op: Operator.NE }
        ];
    }, []);
    return (<div className="container-fluid">
      <wjGrid.FlexGrid itemsSource={data}>
        <wjGridFilter.FlexGridFilter />
      </wjGrid.FlexGrid>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
