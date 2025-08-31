import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import { RestCollectionViewFirestore } from './rest-collection-view-firestore';
import { CollectionViewNavigator } from '@mescius/wijmo.react.input';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import { FlexGridFilter } from '@mescius/wijmo.react.grid.filter';
import { OAuth2 } from '@mescius/wijmo.cloud';
import './app.css';
const PROJECT_ID = 'test-9c0be';
const API_KEY = 'AIzaSyBeEwDqO_h1KOMRekRrDizOZweSiTXRj2Y';
const CLIENT_ID = '4727401369-ia1ur90eb7et0udmkvugc8i7c3v7u4t4.apps.googleusercontent.com';
const SCOPES = ['https://www.googleapis.com/auth/userinfo.email'];
const fields = 'CustomerID,CompanyName,ContactName,ContactTitle,Address,City,Region,PostalCode,Country,Phone,Fax'.split(',');
const view = new RestCollectionViewFirestore(PROJECT_ID, API_KEY, 'Customers', {
    fields: fields,
    pageSize: 8,
    sortDescriptions: ['CustomerID'],
});
function App() {
    const [update, setUpdate] = useState(0);
    const [isReadOnly, setIsReadOnly] = useState(true);
    const [msg, setMsg] = useState('');
    const auth = useRef(new OAuth2(API_KEY, CLIENT_ID, SCOPES, {
        userChanged: (s) => {
            let user = s.user;
            let oAuthBtn = document.getElementById('auth-btn');
            // update button text
            oAuthBtn.textContent = user ? 'Sign Out' : 'Sign In';
            // apply OAuth id token to the RestCollectionViewFirestore
            view.idToken = s.idToken;
            // make the grid read-only if the user is not signed in
            setIsReadOnly(user == null);
            setMsg(user
                ? 'You are signed in as [<b>' + user.eMail + '</b>], so you may edit the grid (if you have permissions).'
                : 'You are not signed in, so you cannot edit the grid.');
        }
    }));
    return (<div className="container-fluid">
      <label>
        Paging{' '}
        <input id="paging" type="checkbox" checked={view.pageSize > 0} onChange={e => {
            view.pageSize = view.pageSize == 0 ? 8 : 0;
            setUpdate(new Date().getTime());
        }}>
        </input>
      </label>
      <button id="auth-btn" className="btn btn-primary" style={{ float: "right" }} onClick={e => {
            if (auth.current.user) {
                auth.current.signOut();
            }
            else {
                auth.current.signIn();
            }
        }}>
        Sign In
      </button>

      <br />

      <CollectionViewNavigator cv={view} byPage={true} headerFormat="{current:n0}"/>
      <FlexGrid allowAddNew={true} allowDelete={true} showMarquee={true} selectionMode='MultiRange' deferResizing={true} alternatingRowStep={0} isReadOnly={isReadOnly} itemsSource={view} initialized={(s) => s.topLeftCells.columns[0].cellTemplate = ($) => $.text || ($.row.index + 1).toString()}>
        <FlexGridFilter />
      </FlexGrid>

      <p dangerouslySetInnerHTML={{ __html: msg }}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
