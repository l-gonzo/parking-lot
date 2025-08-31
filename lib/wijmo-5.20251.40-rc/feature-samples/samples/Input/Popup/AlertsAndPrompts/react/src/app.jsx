import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    const [thePopup, setThePopup] = useState();
    const [itemSource, setItemSource] = useState(['Alert', 'Prompt']);
    const [small, setSmall] = useState(false);
    const [clsDialogText, setClsDialogText] = useState('modal-dialog');
    const [clsHeaderText, setClsHeaderText] = useState('modal-header');
    const [headerText, setHeaderText] = useState('Header');
    const [clsBodyText, setClsBodyText] = useState('modal-body');
    const [bodyText, setBodyText] = useState('Dialog message.');
    const [clsInputText, setClsInputText] = useState('form-control');
    const [clsFooterText, setClsFooterText] = useState('modal-footer');
    const [clsOKText, setClsOKText] = useState('btn btn-primary');
    const [okText, setOkText] = useState('OK');
    const [clsCancelText, setClsCancelText] = useState('btn btn-default');
    const [cancelText, setCancelText] = useState('Cancel');
    const [typeText, setTypeText] = useState('Alert');
    const initPopup = useEvent((popup) => {
        setThePopup(popup);
    });
    const showAlert = useEvent((popup) => {
        popup.show(true, (sender) => {
            alert('you entered: ' + sender.dialogResult);
        });
    });
    const showPrompt = useEvent((popup) => {
        popup.show(true, (sender) => {
            let result = sender.dialogResult && sender.dialogResult.indexOf('ok') > -1
                ? popup.hostElement.querySelector('input').value
                : null;
            alert('you entered: ' + result);
        });
    });
    const textChanged = useEvent((combo) => {
        switch (combo.hostElement.id) {
            case "clsHeader":
                setClsHeaderText(combo.text);
                break;
            case "header":
                setHeaderText(combo.text);
                break;
            case "clsBody":
                setClsBodyText(combo.text);
                break;
            case "body":
                setBodyText(combo.text);
                break;
            case "clsInput":
                setClsInputText(combo.text);
                break;
            case "clsFooter":
                setClsFooterText(combo.text);
                break;
            case "clsOK":
                setClsOKText(combo.text);
                break;
            case "ok":
                setOkText(combo.text);
                break;
            case "clsCancel":
                setClsCancelText(combo.text);
                break;
            case "cancel":
                setCancelText(combo.text);
                break;
            case "type":
                setTypeText(combo.text);
                break;
        }
    });
    const updateSmallStatus = (target) => {
        setSmall(target.checked);
    };
    return (<main className="container-fluid">
      <wjInput.Popup style={{ width: small ? '20%' : '40%' }} className={[clsDialogText || 'wj-dialog', 'wj-popup'].join(' ')} role="dialog" initialized={initPopup}>
        <div className={clsHeaderText || 'wj-dialog-header'}>
          <h4>{headerText}</h4>
        </div>
        <div className={clsBodyText || 'wj-dialog-body'}>
          <p>{bodyText}</p>
          {(typeText == 'Prompt')
            ? (<input className={clsInputText || 'form-control'}></input>)
            : null}
        </div>
        <div className={clsFooterText || 'wj-dialog-footer'}>
          <button className={[clsOKText || 'wj-btn', ' wj-hide-ok'].join(' ')}>{okText || "OK"}</button>
          <button className={[clsCancelText || 'wj-btn', 'wj-hide'].join(' ')}>{cancelText || "Cancel"}</button>
        </div>
      </wjInput.Popup>

      <div className="form-group">
        <label htmlFor="btnShow">Show</label>
        <button id="btnShow" className="btn btn-primary" onClick={e => typeText == 'Alert' ? showAlert(thePopup) : showPrompt(thePopup)}>
          Show {typeText}
        </button>
      </div>

      <div className="row">
        <div className="col-xs-6">
          <div className="form-group">
            <label htmlFor="type">Type</label>
            <wjInput.ComboBox id="type" itemsSource={itemSource} selectedIndexChanged={textChanged}>
            </wjInput.ComboBox>
          </div>
          <div className="form-group">
            <label htmlFor="header">Header</label>
            <wjInput.ComboBox id="header" text={headerText} textChanged={textChanged}>
            </wjInput.ComboBox>
          </div>
          <div className="form-group">
            <label htmlFor="body">Body</label>
            <wjInput.ComboBox id="body" text={bodyText} textChanged={textChanged}>
            </wjInput.ComboBox>
          </div>
          <div className="form-group">
            <label htmlFor="small">Small</label>
            <input id="small" type="checkbox" defaultChecked={false} onChange={e => updateSmallStatus(e.target)}/>
          </div>
          <div className="form-group">
            <label htmlFor="ok">OK Text</label>
            <wjInput.ComboBox id="ok" text={okText} textChanged={textChanged}>
            </wjInput.ComboBox>
          </div>
          <div className="form-group">
            <label htmlFor="cancel">Cancel Text</label>
            <wjInput.ComboBox id="cancel" text={cancelText} textChanged={textChanged}>
            </wjInput.ComboBox>
          </div>
        </div>

        <div className="col-xs-6">
          <div className="form-group">
            <label htmlFor="clsDialog">Dialog Class</label>
            <wjInput.ComboBox id="clsDialog" text={clsDialogText} textChanged={textChanged}>
            </wjInput.ComboBox>
          </div>
          <div className="form-group">
            <label htmlFor="clsHeader">Header Class</label>
            <wjInput.ComboBox id="clsHeader" text={clsHeaderText} textChanged={textChanged}>
            </wjInput.ComboBox>
          </div>
          <div className="form-group">
            <label htmlFor="clsBody">Body Class</label>
            <wjInput.ComboBox id="clsBody" text={clsBodyText} textChanged={textChanged}>
            </wjInput.ComboBox>
          </div>
          <div className="form-group">
            <label htmlFor="clsInput">Input Class</label>
            <wjInput.ComboBox id="clsInput" text={clsInputText} textChanged={textChanged}>
            </wjInput.ComboBox>
          </div>
          <div className="form-group">
            <label htmlFor="clsFooter">Footer Class</label>
            <wjInput.ComboBox id="clsFooter" text={clsFooterText} textChanged={textChanged}>
            </wjInput.ComboBox>
          </div>
          <div className="form-group">
            <label htmlFor="clsOK">OK Class</label>
            <wjInput.ComboBox id="clsOK" text={clsOKText} textChanged={textChanged}>
            </wjInput.ComboBox>
          </div>
          <div className="form-group">
            <label htmlFor="clsCancel">Cancel Class</label>
            <wjInput.ComboBox id="clsCancel" text={clsCancelText} textChanged={textChanged}>
            </wjInput.ComboBox>
          </div>
        </div>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
