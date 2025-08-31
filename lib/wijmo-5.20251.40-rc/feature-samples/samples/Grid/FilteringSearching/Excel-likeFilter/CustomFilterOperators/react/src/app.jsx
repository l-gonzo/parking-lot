import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect } from 'react';
import * as wjGrid from '@mescius/wijmo.react.grid';
import * as wjcCore from '@mescius/wijmo';
import * as wjFilter from '@mescius/wijmo.react.grid.filter';
import * as wjcGridFilter from '@mescius/wijmo.grid.filter';
import './app.css';
import { data } from './data';
function App() {
    const customizeFilterConditions = () => {
        let filter = wjcCore.culture.FlexGridFilter, Operator = wjcGridFilter.Operator;
        filter.stringOperators = [
            { name: "(doesn't matter)", op: null },
            { name: "Is", op: Operator.EQ },
            { name: "Is not", op: Operator.NE },
            { name: "Is bigger than", op: Operator.GT },
            { name: "Is smaller than", op: Operator.LT } // added
        ];
        filter.numberOperators = [
            { name: "(doesn't matter)", op: null },
            { name: "Is", op: Operator.EQ },
            { name: "Is not", op: Operator.NE },
            { name: "Is bigger than", op: Operator.GT },
            { name: "Is smaller than", op: Operator.LT }
        ];
        filter.dateOperators = [
            { name: "(doesn't matter)", op: null },
            { name: "Is", op: Operator.EQ },
            { name: "Is earlier than", op: Operator.LT },
            { name: "Is later than", op: Operator.GT }
        ];
        filter.booleanOperators = [
            { name: "(not set)", op: null },
            { name: "Is", op: Operator.EQ },
            { name: "Is not", op: Operator.NE }
        ];
    };
    useEffect(() => {
        customizeFilterConditions();
    }, []);
    return (<main className="container-fluid">
      <wjGrid.FlexGrid itemsSource={data}>
        <wjFilter.FlexGridFilter defaultFilterType="Condition"/>
      </wjGrid.FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
