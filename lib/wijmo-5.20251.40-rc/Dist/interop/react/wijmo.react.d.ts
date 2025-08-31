/*!
    *
    * Wijmo Library 5.20251.40
    * https://developer.mescius.com/wijmo
    *
    * Copyright(c) MESCIUS inc. All rights reserved.
    *
    * Licensed under the End-User License Agreement For MESCIUS Wijmo Software.
    * us.sales@mescius.com
    * https://developer.mescius.com/wijmo/licensing
    *
    */

declare module wijmo.react {
    function softInput(): typeof wijmo.input;
    function softGridDetail(): typeof wijmo.grid.detail;
}
declare module wijmo.react {
    interface _IProcessTemplateCtx {
        needCellValue: boolean;
        isCvGroup: boolean;
        isEdit: boolean;
        riOriginal: number;
        ciOriginal: number;
        templContextProp: string;
        rng?: wijmo.grid.CellRange;
        row: wijmo.grid.Row;
        col: wijmo.grid.Column;
    }
    abstract class DirectiveCellFactoryBase extends wijmo.grid.CellFactory {
        private static _templateTypes;
        protected static _cellStampProp: string;
        private static _FOCUS_INTERVAL;
        grid: wijmo.grid.FlexGrid;
        private _baseCf;
        private _closingApplyTimeOut;
        private _lastApplyTimeStamp;
        private _noApplyLag;
        private _editChar;
        private _startingEditing;
        private _evtInput;
        private _evtBlur;
        private _cellStampCounter;
        private _cellEditorVars;
        private _composing;
        private _autoSizeCache;
        protected _isCheckingHeight: boolean;
        protected _backupHeight: number;
        protected _cacheRow: wijmo.grid.Row;
        constructor(grid: wijmo.grid.FlexGrid);
        protected _updatedViewHandler(): void;
        protected canRender(tplCtx: any): boolean;
        updateCell(panel: wijmo.grid.GridPanel, rowIndex: number, colIndex: number, cell: HTMLElement, rng?: wijmo.grid.CellRange): void;
        _processTemplate(panel: wijmo.grid.GridPanel, rowIndex: number, colIndex: number, cell: HTMLElement, templContext: ICellTemplateInfo, ctx: _IProcessTemplateCtx): boolean;
        private _updateEditRowSize;
        private _autoSizePanelCells;
        protected getHeight(panel: wijmo.grid.GridPanel, r: number, c: number, cell: HTMLElement): number;
        protected _autoSizeIfRequired(): void;
        private _autoSizePendingCells;
        private _markForAutoSize;
        getEditorValue(g: wijmo.grid.FlexGrid): any;
        disposeCell(cell: HTMLElement): void;
        /**
         * Indicates whether a new template instance must be created for the cell.
         * @param cell
         * @param templContextProp
         */
        protected abstract shouldInstantiate(cellInfo: ICellRenderingInfo): boolean;
        protected abstract renderTemplate(cellInfo: ICellRenderingInfo, initNew: boolean): any;
        protected disposeTemplate(cell: HTMLElement, templateCache: ICellTemplateCache, templateContext: ICellTemplateInfo): void;
        /**
         * Forces template to apply all changes immediately (apply bindings, etc - whatever is relevant),
         * to make its size up to date. Usually used in cell size measurement scenarios.
         * @param cellInfo
         */
        protected abstract applyImmediately(cellInfo: ICellRenderingInfo): any;
        /**
         * Causes the control to immediately trigger pending framework events.
         * @param control
         */
        protected abstract flushPendingEvents(control: wijmo.Control): any;
        protected abstract getEditorFocusFlag(): boolean;
        protected abstract setEditorFocusFlag(value: boolean): any;
        protected setBindingsData(context: any, row: wijmo.grid.Row, col: wijmo.grid.Column, dataItem: any, cellValue: any, valuePaths: Object): CellBindingsData;
        protected checkHeight(cellInfo: ICellRenderingInfo): void;
        protected _restoreRowHeight(): void;
        protected doDisposeCell(cell: HTMLElement): void;
        protected abstract clearCell(cell: HTMLElement): any;
        static getTemplContextProp(templateType: GridCellTemplateType): string;
        private _doDisposeCell;
        protected _initEditInput(cellContext: ICellTemplateCache | any, templContext: ICellTemplateInfo, initialValue: string): void;
        protected _initImeEditInput(cellContext: ICellTemplateCache | any, templContext: ICellTemplateInfo): void;
        private _findInitialInput;
        private static _setSelectionRange;
        private _triggerEditorEvents;
        protected _isFullEdit(): boolean;
        private _setFullEdit;
    }
    /**
    * Defines the type of cell on which a template is to be applied. This value is specified in the <b>cellType</b> attribute
    * of the frameworks' cell template components/directives.
    */
    enum GridCellTemplateType {
        /** Defines a regular (data) cell. */
        Cell = 0,
        /** Defines a cell in edit mode. */
        CellEdit = 1,
        /** Defines a column header cell. */
        ColumnHeader = 2,
        /** Defines a row header cell. */
        RowHeader = 3,
        /** Defines a row header cell in edit mode. */
        RowHeaderEdit = 4,
        /** Defines a top left cell. */
        TopLeft = 5,
        /** Defines a group header cell in a group row. */
        GroupHeader = 6,
        /** Defines a regular cell in a group row. */
        Group = 7,
        /** Defines a cell in a new row template. */
        NewCellTemplate = 8,
        /** Defines a column footer cell. */
        ColumnFooter = 9,
        /** Defines a bottom left cell (at the intersection of the row header and column footer cells). **/
        BottomLeft = 10
    }
    interface ICellTemplateInfo {
        cellOverflow: string;
        autoSizeRows: boolean;
        forceFullEdit: boolean;
        valuePaths: Object;
    }
    interface ICellTemplateCache {
        column?: wijmo.grid.Column;
        templateContextProperty: string;
        rootElement: Element;
    }
    interface ICellRenderingInfo {
        cell: HTMLElement;
        column: wijmo.grid.Column;
        row: wijmo.grid.Row;
        cellValue: any;
        cellValueFormatted: string;
        panel: wijmo.grid.GridPanel;
        rng: wijmo.grid.CellRange;
        isEdit: boolean;
        isImeInput: boolean;
        isTrueImeInput: boolean;
        templateContextProperty: string;
        templateContext: ICellTemplateInfo;
        templateCache: ICellTemplateCache;
        cellBindingsData?: CellBindingsData;
        cellStamp: number;
    }
    interface CellBindingsData {
        localVars: {
            row: any;
            col: any;
            item: any;
            value: any;
            valueFormatted: string;
            values: any;
        };
        bindings?: any;
    }
}
declare module wijmo.react {
}
declare module wijmo.react {
    interface WjForwardRefExoticComponent<P> extends React.NamedExoticComponent<P> {
        defaultProps?: Partial<P>;
        propTypes?: React.WeakValidationMap<P>;
        /** bugFix: WJM-35713
          * **NOTE**: Due to the limitations of React Exotic components, we need to
          * redeclare the props function signature here.
          *
          * Exotic components in React (such as those created by `React.forwardRef`
          * or `React.memo`) are treated as non-callable. This means that the default
          * behavior of exotic components doesn't allow us to directly call them as
          * normal functions. As a workaround, we explicitly redeclare the function
          * signature to ensure proper handling of `props` in our custom implementation.
          *
          * This is done to maintain compatibility with React's internal `ExoticComponent`
          * type while allowing the component to function as expected with `props`.
          */
        (props: P): (React.ReactElement | null);
    }
    function wjForwardRef(fn: any): any;
    /**
    * From 5.20241.19, React interop now supports strict state mode.
    * This means that on each re-render cycle, all of the component properties
    * get synced with their values provided in the JSX.
    * Setting properties via JSX will make that prop externally controlled, and
    * changing its value will be allowed only by updating the state variables passed in JSX.
    *
    * By default, this option is set to false to maintain compatibility with existing user applications.
    * If users want to utilize the Wijmo API in accordance with React's state management philosophy,
    * they can set **strictStateMode** to true.
    *
    * When the strictStateMode flag is false, the value of the underlying component gets synced only when
    * the prop value changes and not when the component re-renders. This makes it possible for JSX to become
    * out of sync with the rendered state.
    *
    * Consider the following: if you set the value on an input control like {@link InputDate} and if strictStateMode
    * is false, it is possible to select a different value in the control. After the value is selected,
    * there is a mismatch between the React-provided state and the rendered state. This leads to potential bugs.
    * That is why React recommends using controlled components. In controlled components, once the value is
    * provided externally via JSX, the control value is not allowed to change unless the externally provided value
    * is changed itself. So in the above scenario (for strictStateMode = true), to be able to change the value,
    * we need to handle the valueChanged event and update the state variable to update the controlled value.
    *
    * ```typescript
    * function App() {
    *   const [date, setDate] = useState(new Date());
    *
    *   return (
    *     <div>
    *       <InputDate value={date} valueChanged={(s) => setDate(s.value)} />
    *     </div>
    *   );
    * }
    * ```
    *
    * @param value Whether to use the strict state mode or not
    */
    function strictStateMode(value?: boolean): void;
    type Overwrite<T, U> = Pick<T, Exclude<keyof T, keyof U>> & U;
    type WjRef<T> = {
        control: T;
        props: any;
    };
    type ControlBaseEvents<T> = {
        gotFocus?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        invalidInput?: wijmo.IEventHandler<T, wijmo.CancelEventArgs>;
        lostFocus?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        refreshed?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        refreshing?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    type ControlBaseInputs = {
        isDisabled?: boolean;
        tabOrder?: number;
        initialized?: any;
        [key: string]: any;
        children?: any;
    };
    type BaseInputs = {
        initialized?: any;
        ref?: any;
    };
    const ControlBaseMeta: {
        inputs: string[];
        events: string[];
    };
    function useWjComponentBase(initInfo: {
        properties: string[];
        events: string[];
        customProps?: {
            [key: string]: (control: any, value: any) => void;
        };
        constructor: typeof wijmo.Control;
        props: any;
        ref?: any;
        prePropsInit?: (control: any) => void;
        initControl?: (control: any) => void;
    }): {
        renderResult: any;
        wjControl: any;
    };
    function useWjComponentChildBase(initInfo: {
        ref?: any;
        properties: string[];
        events: string[];
        constructor: any;
        props: any;
        needParentInstance: boolean;
        parentProp: string;
        isParentPropArray: boolean;
        assignedToParent: boolean;
        customConstructor?: (parent: any, initData: any, customPropData?: any) => any;
        customProps?: {
            [key: string]: (control: any, value: any) => void;
        };
    }): {
        getInstance: (parentProp?: any) => {
            instance: any;
            updateProps: (props: any) => void;
        };
        props: any;
        parentProp: string;
        wjProperty: any;
        isParentPropArray: boolean;
        assignedToParent: boolean;
    };
    function selectiveDomRender(component: any, host: HTMLElement, useMicroTask?: boolean): HTMLElement;
    function selectiveDomUnmount(host?: HTMLElement): void;
    function baseFlushSync(): void;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type BarcodeBaseInputs = ControlBaseInputs & {
        backgroundColor?: string;
        color?: string;
        font?: wijmo.barcode.IBarcodeFont;
        hideExtraChecksum?: boolean;
        isValid?: boolean;
        quietZone?: wijmo.barcode.IQuietZone;
        renderType?: wijmo.barcode.RenderType | string;
        value?: string | number;
    };
    type BarcodeBaseEvents<T> = ControlBaseEvents<T> & {
        isValidChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const BarcodeBaseMeta: {
        inputs: string[];
        events: string[];
    };
}
declare module wijmo.react {
}
declare module wijmo.react {
    type BarcodeCodebarInputs = BarcodeBaseInputs & {
        autoWidth?: boolean;
        autoWidthZoom?: number;
        checkDigit?: number;
        labelPosition?: wijmo.barcode.LabelPosition | string;
        nwRatio?: wijmo.barcode.NarrowToWideRatio | string;
        showLabel?: boolean;
    };
    type BarcodeCodebarEvents<T> = BarcodeBaseEvents<T> & {};
    const BarcodeCodebarMeta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeCodabarProps = BarcodeCodebarInputs & BarcodeCodebarEvents<wijmo.barcode.common.Codabar>;
    type BarcodeCodabarRef = WjRef<wijmo.barcode.common.Codabar>;
    /**
     * React component for the {@link wijmo.barcode.common.Codabar} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.common.Codabar} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeCodabar: WjForwardRefExoticComponent<BarcodeCodabarProps>;
    type BarcodeEanBaseInputs = BarcodeBaseInputs & {
        labelPosition?: wijmo.barcode.LabelPosition | string;
        showLabel?: boolean;
    };
    type BarcodeEanBaseEvents<T> = BarcodeBaseEvents<T> & {};
    const BarcodeEanBaseMeta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeEan8Inputs = BarcodeEanBaseInputs & {};
    type BarcodeEan8Events<T> = BarcodeEanBaseEvents<T> & {};
    const BarcodeEan8Meta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeEan8Props = BarcodeEan8Inputs & BarcodeEan8Events<wijmo.barcode.common.Ean8>;
    type BarcodeEan8Ref = WjRef<wijmo.barcode.common.Ean8>;
    /**
     * React component for the {@link wijmo.barcode.common.Ean8} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.common.Ean8} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeEan8: WjForwardRefExoticComponent<BarcodeEan8Props>;
    type BarcodeEan13Inputs = BarcodeEanBaseInputs & {
        addOn?: string | number;
        addOnHeight?: string | number;
        addOnLabelPosition?: wijmo.barcode.LabelPosition | string;
    };
    type BarcodeEan13Events<T> = BarcodeEanBaseEvents<T> & {};
    const BarcodeEan13Meta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeEan13Props = BarcodeEan13Inputs & BarcodeEan13Events<wijmo.barcode.common.Ean13>;
    type BarcodeEan13Ref = WjRef<wijmo.barcode.common.Ean13>;
    /**
     * React component for the {@link wijmo.barcode.common.Ean13} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.common.Ean13} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeEan13: WjForwardRefExoticComponent<BarcodeEan13Props>;
    type BarcodeCode39Inputs = BarcodeBaseInputs & {
        autoWidth?: boolean;
        autoWidthZoom?: number;
        checkDigit?: boolean;
        fullAscii?: boolean;
        labelPosition?: wijmo.barcode.LabelPosition | string;
        labelWithStartAndStopCharacter?: boolean;
        nwRatio?: wijmo.barcode.NarrowToWideRatio | string;
        showLabel?: boolean;
    };
    type BarcodeCode39Events<T> = BarcodeBaseEvents<T> & {};
    const BarcodeCode39Meta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeCode39Props = BarcodeCode39Inputs & BarcodeCode39Events<wijmo.barcode.common.Code39>;
    type BarcodeCode39Ref = WjRef<wijmo.barcode.common.Code39>;
    /**
     * React component for the {@link wijmo.barcode.common.Code39} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.common.Code39} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeCode39: WjForwardRefExoticComponent<BarcodeCode39Props>;
    type BarcodeCode128Inputs = BarcodeBaseInputs & {
        autoWidth?: boolean;
        autoWidthZoom?: number;
        codeSet?: wijmo.barcode.common.Code128CodeSet | string;
        labelPosition?: wijmo.barcode.LabelPosition | string;
        showLabel?: boolean;
    };
    type BarcodeCode128Events<T> = BarcodeBaseEvents<T> & {};
    const BarcodeCode128Meta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeCode128Props = BarcodeCode128Inputs & BarcodeCode128Events<wijmo.barcode.common.Code128>;
    type BarcodeCode128Ref = WjRef<wijmo.barcode.common.Code128>;
    /**
     * React component for the {@link wijmo.barcode.common.Code128} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.common.Code128} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeCode128: WjForwardRefExoticComponent<BarcodeCode128Props>;
    type BarcodeGs1_128Inputs = BarcodeBaseInputs & {
        autoWidth?: boolean;
        autoWidthZoom?: number;
        labelPosition?: wijmo.barcode.LabelPosition | string;
        showLabel?: boolean;
    };
    type BarcodeGs1_128Events<T> = BarcodeBaseEvents<T> & {};
    const BarcodeGs1_128Meta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeGs1_128Props = BarcodeGs1_128Inputs & BarcodeGs1_128Events<wijmo.barcode.common.Gs1_128>;
    type BarcodeGs1_128Ref = WjRef<wijmo.barcode.common.Gs1_128>;
    /**
     * React component for the {@link wijmo.barcode.common.Gs1_128} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.common.Gs1_128} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeGs1_128: WjForwardRefExoticComponent<BarcodeGs1_128Props>;
    type BarcodeUpcBaseInputs = BarcodeBaseInputs & {
        addOn?: string | number;
        addOnHeight?: string | number;
        addOnLabelPosition?: wijmo.barcode.LabelPosition | string;
        labelPosition?: wijmo.barcode.LabelPosition | string;
        quietZone?: wijmo.barcode.IQuietZoneWithAddOn;
        showLabel?: boolean;
    };
    type BarcodeUpcBaseEvents<T> = BarcodeBaseEvents<T> & {};
    const BarcodeUpcBaseMeta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeUpcAInputs = BarcodeUpcBaseInputs & {};
    type BarcodeUpcAEvents<T> = BarcodeUpcBaseEvents<T> & {};
    const BarcodeUpcAMeta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeUpcAProps = BarcodeUpcAInputs & BarcodeUpcAEvents<wijmo.barcode.common.UpcA>;
    type BarcodeUpcARef = WjRef<wijmo.barcode.common.UpcA>;
    /**
     * React component for the {@link wijmo.barcode.common.UpcA} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.common.UpcA} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeUpcA: WjForwardRefExoticComponent<BarcodeUpcAProps>;
    type BarcodeUpcE0Inputs = BarcodeUpcBaseInputs & {};
    type BarcodeUpcE0Events<T> = BarcodeUpcBaseEvents<T> & {};
    const BarcodeUpcE0Meta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeUpcE0Props = BarcodeUpcE0Inputs & BarcodeUpcE0Events<wijmo.barcode.common.UpcE0>;
    type BarcodeUpcE0Ref = WjRef<wijmo.barcode.common.UpcE0>;
    /**
     * React component for the {@link wijmo.barcode.common.UpcE0} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.common.UpcE0} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeUpcE0: WjForwardRefExoticComponent<BarcodeUpcE0Props>;
    type BarcodeUpcE1Inputs = BarcodeUpcBaseInputs & {};
    type BarcodeUpcE1Events<T> = BarcodeUpcBaseEvents<T> & {};
    const BarcodeUpcE1Meta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeUpcE1Props = BarcodeUpcE1Inputs & BarcodeUpcE1Events<wijmo.barcode.common.UpcE1>;
    type BarcodeUpcE1Ref = WjRef<wijmo.barcode.common.UpcE1>;
    /**
     * React component for the {@link wijmo.barcode.common.UpcE1} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.common.UpcE1} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeUpcE1: WjForwardRefExoticComponent<BarcodeUpcE1Props>;
    type BarcodeQrCodeInputs = BarcodeBaseInputs & {
        charCode?: number[];
        charset?: wijmo.barcode.common.QrCodeCharset | string;
        connection?: boolean;
        connectionIndex?: number;
        errorCorrectionLevel?: wijmo.barcode.common.QrCodeCorrectionLevel | string;
        mask?: number;
        model?: wijmo.barcode.common.QrCodeModel | string;
        version?: number;
    };
    type BarcodeQrCodeEvents<T> = BarcodeBaseEvents<T> & {};
    const BarcodeQrCodeMeta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeQrCodeProps = BarcodeQrCodeInputs & BarcodeQrCodeEvents<wijmo.barcode.common.QrCode>;
    type BarcodeQrCodeRef = WjRef<wijmo.barcode.common.QrCode>;
    /**
     * React component for the {@link wijmo.barcode.common.QrCode} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.common.QrCode} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeQrCode: WjForwardRefExoticComponent<BarcodeQrCodeProps>;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type BarcodeGs1DataBarBaseInputs = BarcodeBaseInputs & {
        hideAiText?: boolean;
        hideLinkageText?: boolean;
        labelPosition?: wijmo.barcode.LabelPosition | string;
        linkage?: string;
        linkageHeight?: string | number;
        linkageVersion?: wijmo.barcode.composite.Gs1DataBarLinkageVersion | string;
        showLabel?: boolean;
    };
    type BarcodeGs1DataBarBaseEvents<T> = BarcodeBaseEvents<T> & {};
    const BarcodeGs1DataBarBaseMeta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeGs1DataBarOmnidirectionalInputs = BarcodeGs1DataBarBaseInputs & {};
    type BarcodeGs1DataBarOmnidirectionalEvents<T> = BarcodeGs1DataBarBaseEvents<T> & {};
    const BarcodeGs1DataBarOmnidirectionalMeta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeGs1DataBarOmnidirectionalProps = BarcodeGs1DataBarOmnidirectionalInputs & BarcodeGs1DataBarOmnidirectionalEvents<wijmo.barcode.composite.Gs1DataBarOmnidirectional>;
    type BarcodeGs1DataBarOmnidirectionalRef = WjRef<wijmo.barcode.composite.Gs1DataBarOmnidirectional>;
    /**
     * React component for the {@link wijmo.barcode.composite.Gs1DataBarOmnidirectional} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.composite.Gs1DataBarOmnidirectional} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeGs1DataBarOmnidirectional: WjForwardRefExoticComponent<BarcodeGs1DataBarOmnidirectionalProps>;
    type BarcodeGs1DataBarTruncatedInputs = BarcodeGs1DataBarBaseInputs & {};
    type BarcodeGs1DataBarTruncatedEvents<T> = BarcodeGs1DataBarBaseEvents<T> & {};
    const BarcodeGs1DataBarTruncatedMeta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeGs1DataBarTruncatedProps = BarcodeGs1DataBarTruncatedInputs & BarcodeGs1DataBarTruncatedEvents<wijmo.barcode.composite.Gs1DataBarTruncated>;
    type BarcodeGs1DataBarTruncatedRef = WjRef<wijmo.barcode.composite.Gs1DataBarTruncated>;
    /**
     * React component for the {@link wijmo.barcode.composite.Gs1DataBarTruncated} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.composite.Gs1DataBarTruncated} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeGs1DataBarTruncated: WjForwardRefExoticComponent<BarcodeGs1DataBarTruncatedProps>;
    type BarcodeGs1DataBarStackedInputs = BarcodeGs1DataBarBaseInputs & {
        ratio?: number;
    };
    type BarcodeGs1DataBarStackedEvents<T> = BarcodeGs1DataBarBaseEvents<T> & {};
    const BarcodeGs1DataBarStackedMeta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeGs1DataBarStackedProps = BarcodeGs1DataBarStackedInputs & BarcodeGs1DataBarStackedEvents<wijmo.barcode.composite.Gs1DataBarStacked>;
    type BarcodeGs1DataBarStackedRef = WjRef<wijmo.barcode.composite.Gs1DataBarStacked>;
    /**
     * React component for the {@link wijmo.barcode.composite.Gs1DataBarStacked} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.composite.Gs1DataBarStacked} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeGs1DataBarStacked: WjForwardRefExoticComponent<BarcodeGs1DataBarStackedProps>;
    type BarcodeGs1DataBarStackedOmnidirectionalInputs = BarcodeGs1DataBarBaseInputs & {
        ratio?: number;
    };
    type BarcodeGs1DataBarStackedOmnidirectionalEvents<T> = BarcodeGs1DataBarBaseEvents<T> & {};
    const BarcodeGs1DataBarStackedOmnidirectionalMeta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeGs1DataBarStackedOmnidirectionalProps = BarcodeGs1DataBarStackedOmnidirectionalInputs & BarcodeGs1DataBarStackedOmnidirectionalEvents<wijmo.barcode.composite.Gs1DataBarStackedOmnidirectional>;
    type BarcodeGs1DataBarStackedOmnidirectionalRef = WjRef<wijmo.barcode.composite.Gs1DataBarStackedOmnidirectional>;
    /**
     * React component for the {@link wijmo.barcode.composite.Gs1DataBarStackedOmnidirectional} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.composite.Gs1DataBarStackedOmnidirectional} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeGs1DataBarStackedOmnidirectional: WjForwardRefExoticComponent<BarcodeGs1DataBarStackedOmnidirectionalProps>;
    type BarcodeGs1DataBarLimitedInputs = BarcodeGs1DataBarBaseInputs & {};
    type BarcodeGs1DataBarLimitedEvents<T> = BarcodeGs1DataBarBaseEvents<T> & {};
    const BarcodeGs1DataBarLimitedMeta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeGs1DataBarLimitedProps = BarcodeGs1DataBarLimitedInputs & BarcodeGs1DataBarLimitedEvents<wijmo.barcode.composite.Gs1DataBarLimited>;
    type BarcodeGs1DataBarLimitedRef = WjRef<wijmo.barcode.composite.Gs1DataBarLimited>;
    /**
     * React component for the {@link wijmo.barcode.composite.Gs1DataBarLimited} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.composite.Gs1DataBarLimited} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeGs1DataBarLimited: WjForwardRefExoticComponent<BarcodeGs1DataBarLimitedProps>;
    type BarcodeGs1DataBarExpandedInputs = BarcodeGs1DataBarBaseInputs & {
        autoWidth?: boolean;
        autoWidthZoom?: number;
    };
    type BarcodeGs1DataBarExpandedEvents<T> = BarcodeGs1DataBarBaseEvents<T> & {};
    const BarcodeGs1DataBarExpandedMeta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeGs1DataBarExpandedProps = BarcodeGs1DataBarExpandedInputs & BarcodeGs1DataBarExpandedEvents<wijmo.barcode.composite.Gs1DataBarExpanded>;
    type BarcodeGs1DataBarExpandedRef = WjRef<wijmo.barcode.composite.Gs1DataBarExpanded>;
    /**
     * React component for the {@link wijmo.barcode.composite.Gs1DataBarExpanded} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.composite.Gs1DataBarExpanded} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeGs1DataBarExpanded: WjForwardRefExoticComponent<BarcodeGs1DataBarExpandedProps>;
    type BarcodeGs1DataBarExpandedStackedInputs = BarcodeGs1DataBarBaseInputs & {
        autoWidth?: boolean;
        autoWidthZoom?: number;
        rowCount?: number;
    };
    type BarcodeGs1DataBarExpandedStackedEvents<T> = BarcodeGs1DataBarBaseEvents<T> & {};
    const BarcodeGs1DataBarExpandedStackedMeta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeGs1DataBarExpandedStackedProps = BarcodeGs1DataBarExpandedStackedInputs & BarcodeGs1DataBarExpandedStackedEvents<wijmo.barcode.composite.Gs1DataBarExpandedStacked>;
    type BarcodeGs1DataBarExpandedStackedRef = WjRef<wijmo.barcode.composite.Gs1DataBarExpandedStacked>;
    /**
     * React component for the {@link wijmo.barcode.composite.Gs1DataBarExpandedStacked} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.composite.Gs1DataBarExpandedStacked} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeGs1DataBarExpandedStacked: WjForwardRefExoticComponent<BarcodeGs1DataBarExpandedStackedProps>;
    type BarcodePdf417Inputs = BarcodeBaseInputs & {
        autoWidth?: boolean;
        autoWidthZoom?: number;
        columns?: number;
        compact?: boolean;
        errorCorrectionLevel?: number;
        rows?: number;
    };
    type BarcodePdf417Events<T> = BarcodeBaseEvents<T> & {};
    const BarcodePdf417Meta: {
        inputs: string[];
        events: string[];
    };
    type BarcodePdf417Props = BarcodePdf417Inputs & BarcodePdf417Events<wijmo.barcode.composite.Pdf417>;
    type BarcodePdf417Ref = WjRef<wijmo.barcode.composite.Pdf417>;
    /**
     * React component for the {@link wijmo.barcode.composite.Pdf417} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.composite.Pdf417} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodePdf417: WjForwardRefExoticComponent<BarcodePdf417Props>;
    type BarcodeMicroPdf417Inputs = BarcodeBaseInputs & {
        compactionMode?: wijmo.barcode.composite.MicroPdfCompactionMode | string;
        dimensions?: wijmo.barcode.composite.MicroPdfDimensions | string;
        fileId?: number;
        optionalFields?: wijmo.barcode.composite.IOptionalFields;
        segmentIndex?: number;
        structuredAppend?: boolean;
    };
    type BarcodeMicroPdf417Events<T> = BarcodeBaseEvents<T> & {};
    const BarcodeMicroPdf417Meta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeMicroPdf417Props = BarcodeMicroPdf417Inputs & BarcodeMicroPdf417Events<wijmo.barcode.composite.MicroPdf417>;
    type BarcodeMicroPdf417Ref = WjRef<wijmo.barcode.composite.MicroPdf417>;
    /**
     * React component for the {@link wijmo.barcode.composite.MicroPdf417} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.composite.MicroPdf417} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeMicroPdf417: WjForwardRefExoticComponent<BarcodeMicroPdf417Props>;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type BarcodeDataMatrixBaseInputs = BarcodeBaseInputs & {};
    type BarcodeDataMatrixBaseEvents<T> = BarcodeBaseEvents<T> & {};
    const BarcodeDataMatrixBaseMeta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeDataMatrixEcc000Inputs = BarcodeDataMatrixBaseInputs & {
        symbolSize?: wijmo.barcode.specialized.Ecc000_140SymbolSize;
        version?: wijmo.barcode.specialized.DataMatrixVersion | string;
    };
    type BarcodeDataMatrixEcc000Events<T> = BarcodeDataMatrixBaseEvents<T> & {};
    const BarcodeDataMatrixEcc000Meta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeDataMatrixEcc000Props = BarcodeDataMatrixEcc000Inputs & BarcodeDataMatrixEcc000Events<wijmo.barcode.specialized.DataMatrixEcc000>;
    type BarcodeDataMatrixEcc000Ref = WjRef<wijmo.barcode.specialized.DataMatrixEcc000>;
    /**
     * React component for the {@link wijmo.barcode.specialized.DataMatrixEcc000} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.specialized.DataMatrixEcc000} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeDataMatrixEcc000: WjForwardRefExoticComponent<BarcodeDataMatrixEcc000Props>;
    type BarcodeDataMatrixEcc200Inputs = BarcodeDataMatrixBaseInputs & {
        encodingMode?: wijmo.barcode.specialized.Ecc200EncodingMode;
        fileIdentifier?: number;
        structureNumber?: number;
        structuredAppend?: boolean;
        symbolSize?: wijmo.barcode.specialized.Ecc200SymbolSize;
    };
    type BarcodeDataMatrixEcc200Events<T> = BarcodeDataMatrixBaseEvents<T> & {};
    const BarcodeDataMatrixEcc200Meta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeDataMatrixEcc200Props = BarcodeDataMatrixEcc200Inputs & BarcodeDataMatrixEcc200Events<wijmo.barcode.specialized.DataMatrixEcc200>;
    type BarcodeDataMatrixEcc200Ref = WjRef<wijmo.barcode.specialized.DataMatrixEcc200>;
    /**
     * React component for the {@link wijmo.barcode.specialized.DataMatrixEcc200} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.specialized.DataMatrixEcc200} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeDataMatrixEcc200: WjForwardRefExoticComponent<BarcodeDataMatrixEcc200Props>;
    type BarcodeCode49Inputs = BarcodeBaseInputs & {
        groupIndex?: number;
        grouping?: boolean;
        labelPosition?: wijmo.barcode.LabelPosition | string;
        showLabel?: boolean;
    };
    type BarcodeCode49Events<T> = BarcodeBaseEvents<T> & {};
    const BarcodeCode49Meta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeCode49Props = BarcodeCode49Inputs & BarcodeCode49Events<wijmo.barcode.specialized.Code49>;
    type BarcodeCode49Ref = WjRef<wijmo.barcode.specialized.Code49>;
    /**
     * React component for the {@link wijmo.barcode.specialized.Code49} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.specialized.Code49} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeCode49: WjForwardRefExoticComponent<BarcodeCode49Props>;
    type BarcodeCode93Inputs = BarcodeBaseInputs & {
        autoWidth?: boolean;
        autoWidthZoom?: number;
        checkDigit?: boolean;
        fullAscii?: boolean;
        labelPosition?: wijmo.barcode.LabelPosition | string;
        showLabel?: boolean;
    };
    type BarcodeCode93Events<T> = BarcodeBaseEvents<T> & {};
    const BarcodeCode93Meta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeCode93Props = BarcodeCode93Inputs & BarcodeCode93Events<wijmo.barcode.specialized.Code93>;
    type BarcodeCode93Ref = WjRef<wijmo.barcode.specialized.Code93>;
    /**
     * React component for the {@link wijmo.barcode.specialized.Code93} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.specialized.Code93} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeCode93: WjForwardRefExoticComponent<BarcodeCode93Props>;
    type BarcodeItf14Inputs = BarcodeBaseInputs & {
        bearerBar?: boolean;
        labelPosition?: wijmo.barcode.LabelPosition | string;
        nwRatio?: wijmo.barcode.NarrowToWideRatio | string;
        showLabel?: boolean;
    };
    type BarcodeItf14Events<T> = BarcodeBaseEvents<T> & {};
    const BarcodeItf14Meta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeItf14Props = BarcodeItf14Inputs & BarcodeItf14Events<wijmo.barcode.specialized.Itf14>;
    type BarcodeItf14Ref = WjRef<wijmo.barcode.specialized.Itf14>;
    /**
     * React component for the {@link wijmo.barcode.specialized.Itf14} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.specialized.Itf14} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeItf14: WjForwardRefExoticComponent<BarcodeItf14Props>;
    type BarcodeInterleaved2of5Inputs = BarcodeBaseInputs & {
        autoWidth?: boolean;
        autoWidthZoom?: number;
        bearerBar?: boolean;
        checkCharacter?: boolean;
        labelPosition?: wijmo.barcode.LabelPosition | string;
        nwRatio?: wijmo.barcode.NarrowToWideRatio | string;
        showLabel?: boolean;
    };
    type BarcodeInterleaved2of5Events<T> = BarcodeBaseEvents<T> & {};
    const BarcodeInterleaved2of5Meta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeInterleaved2of5Props = BarcodeInterleaved2of5Inputs & BarcodeInterleaved2of5Events<wijmo.barcode.specialized.Interleaved2of5>;
    type BarcodeInterleaved2of5Ref = WjRef<wijmo.barcode.specialized.Interleaved2of5>;
    /**
     * React component for the {@link wijmo.barcode.specialized.Interleaved2of5} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.specialized.Interleaved2of5} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeInterleaved2of5: WjForwardRefExoticComponent<BarcodeInterleaved2of5Props>;
    type BarcodeJapanesePostalInputs = BarcodeBaseInputs & {
        labelPosition?: wijmo.barcode.LabelPosition | string;
        showLabel?: boolean;
    };
    type BarcodeJapanesePostalEvents<T> = BarcodeBaseEvents<T> & {};
    const BarcodeJapanesePostalMeta: {
        inputs: string[];
        events: string[];
    };
    type BarcodeJapanesePostalProps = BarcodeJapanesePostalInputs & BarcodeJapanesePostalEvents<wijmo.barcode.specialized.JapanesePostal>;
    type BarcodeJapanesePostalRef = WjRef<wijmo.barcode.specialized.JapanesePostal>;
    /**
     * React component for the {@link wijmo.barcode.specialized.JapanesePostal} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.barcode.specialized.JapanesePostal} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const BarcodeJapanesePostal: WjForwardRefExoticComponent<BarcodeJapanesePostalProps>;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type FlexChartBaseInputs = ControlBaseInputs & {
        footer?: string;
        footerStyle?: any;
        header?: string;
        headerStyle?: any;
        itemFormatter?: Function;
        itemsSource?: any[] | wijmo.collections.ICollectionView;
        legend?: Partial<wijmo.chart.Legend>;
        options?: any;
        palette?: string[];
        plotMargin?: any;
        selectionMode?: wijmo.chart.SelectionMode | string;
    };
    type FlexChartBaseEvents<T> = ControlBaseEvents<T> & {
        itemsSourceChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        itemsSourceChanging?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        rendered?: wijmo.IEventHandler<T, wijmo.chart.RenderEventArgs>;
        rendering?: wijmo.IEventHandler<T, wijmo.chart.RenderEventArgs>;
        selectionChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const FlexChartBaseMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartCoreInputs = FlexChartBaseInputs & {
        axes?: any[];
        axisX?: Partial<wijmo.chart.Axis>;
        axisY?: Partial<wijmo.chart.Axis>;
        binding?: string;
        bindingX?: string;
        dataLabel?: wijmo.chart.DataLabel;
        interpolateNulls?: boolean;
        legendToggle?: boolean;
        plotAreas?: any[];
        renderEngine?: wijmo.chart.IRenderEngine;
        selection?: wijmo.chart.SeriesBase;
        series?: any[];
        symbolSize?: number;
        tooltip?: Partial<wijmo.chart.ChartTooltip>;
    };
    type FlexChartCoreEvents<T> = FlexChartBaseEvents<T> & {
        seriesVisibilityChanged?: wijmo.IEventHandler<T, wijmo.chart.SeriesEventArgs>;
    };
    const FlexChartCoreMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartInputs = FlexChartCoreInputs & {
        chartType?: wijmo.chart.ChartType | string;
        rotated?: boolean;
        stacking?: wijmo.chart.Stacking | string;
        tooltipContent?: any;
        labelContent?: any;
    };
    type FlexChartEvents<T> = FlexChartCoreEvents<T> & {};
    const FlexChartMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartProps = FlexChartInputs & FlexChartEvents<wijmo.chart.FlexChart>;
    type FlexChartRef = WjRef<wijmo.chart.FlexChart>;
    /**
     * React component for the {@link wijmo.chart.FlexChart} control.
     *
     * The <b>flex-chart</b> component may contain
     * the following child components:
     * {@link wijmo.react.chart.analytics.FlexChartTrendLine}
     * , {@link wijmo.react.chart.analytics.FlexChartMovingAverage}
     * , {@link wijmo.react.chart.analytics.FlexChartYFunctionSeries}
     * , {@link wijmo.react.chart.analytics.FlexChartParametricFunctionSeries}
     * , {@link wijmo.react.chart.analytics.FlexChartWaterfall}
     * , {@link wijmo.react.chart.analytics.FlexChartBoxWhisker}
     * , {@link wijmo.react.chart.analytics.FlexChartErrorBar}
     * , {@link wijmo.react.chart.analytics.FlexChartBreakEven}
     * , {@link wijmo.react.chart.animation.FlexChartAnimation}
     * , {@link wijmo.react.chart.annotation.FlexChartAnnotationLayer}
     * , {@link wijmo.react.chart.interaction.FlexChartRangeSelector}
     * , {@link wijmo.react.chart.interaction.FlexChartGestures}
     * , {@link wijmo.react.chart.FlexChartAxis}
     * , {@link wijmo.react.chart.FlexChartLegend}
     * , {@link wijmo.react.chart.FlexChartDataLabel}
     * , {@link wijmo.react.chart.FlexChartSeries}
     * , {@link wijmo.react.chart.FlexChartLineMarker}
     * and {@link wijmo.react.chart.FlexChartPlotArea}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.FlexChart} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     *
     * The example below shows how to instantiate and initialize a
     * {@link wijmo.chart.FlexChart} control in JSX:
     *
     * <pre>&lt;Wj.FlexChart
     *   itemsSource={ this.state.data }
     *   bindingX="name"
     *   header={ this.state.header }
     *   footer={ this.state.footer }
     *   axisX={&#8203;{ title: this.state.titleX }}
     *   axisY={&#8203;{ title: this.state.titleY }}
     *   legend={&#8203;{ position: this.state.legendPosition }}
     *   series={[
     *       { name: 'Sales', binding: 'sales' },
     *       { name: 'Expenses', binding: 'expenses' },
     *       { name: 'Downloads', binding: 'downloads', chartType: 'LineSymbols' }
     *   ]} /&gt;</pre>
     *
    
      * The code sets the <b>itemsSource</b> property to a collection that contains
      * the data to chart and the <b>bindingX</b> property to specify the name of the
      * data property to use for the chart's X values.
      *
      * It sets the <b>header</b> and <b>footer</b> properties to specify the
      * chart titles, and customizes the chart's axes and legend.
      *
      * Finally, it sets the <b>series</b> property to an array that specifies the
      * data items that the chart should display.
      */
    const FlexChart: WjForwardRefExoticComponent<FlexChartProps>;
    type FlexPieInputs = FlexChartBaseInputs & {
        binding?: string;
        bindingName?: string;
        chartsPerLine?: number;
        dataLabel?: Partial<wijmo.chart.PieDataLabel>;
        innerRadius?: number;
        innerText?: any;
        innerTextStyle?: any;
        isAnimated?: boolean;
        offset?: number;
        reversed?: boolean;
        selectedIndex?: number;
        selectedItemOffset?: number;
        selectedItemPosition?: wijmo.chart.Position | string;
        startAngle?: number;
        titles?: string[];
        tooltip?: Partial<wijmo.chart.ChartTooltip>;
    };
    type FlexPieEvents<T> = FlexChartBaseEvents<T> & {};
    const FlexPieMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexPieProps = FlexPieInputs & FlexPieEvents<wijmo.chart.FlexPie>;
    type FlexPieRef = WjRef<wijmo.chart.FlexPie>;
    /**
     * React component for the {@link wijmo.chart.FlexPie} control.
     *
     * The <b>flex-pie</b> component may contain
     * the following child components:
     * {@link wijmo.react.chart.animation.FlexChartAnimation}
     * , {@link wijmo.react.chart.FlexChartLegend}
     * and {@link wijmo.react.chart.FlexPieDataLabel}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.FlexPie} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexPie: WjForwardRefExoticComponent<FlexPieProps>;
    type FlexChartAxisInputs = BaseInputs & {
        axisLine?: boolean;
        binding?: string;
        format?: string;
        groupsOptions?: wijmo.chart.IAxisGroupsOptions;
        itemFormatter?: Function;
        itemsSource?: any;
        labelAlign?: string;
        labelAngle?: number;
        labelMax?: boolean;
        labelMin?: boolean;
        labelPadding?: number;
        labels?: boolean;
        logBase?: number;
        majorGrid?: boolean;
        majorTickMarks?: wijmo.chart.TickMark | string;
        majorUnit?: number;
        max?: any;
        min?: any;
        minorGrid?: boolean;
        minorTickMarks?: wijmo.chart.TickMark | string;
        minorUnit?: number;
        name?: string;
        origin?: number;
        overlappingLabels?: wijmo.chart.OverlappingLabels | string;
        plotArea?: wijmo.chart.PlotArea;
        position?: wijmo.chart.Position | string;
        reversed?: boolean;
        title?: string;
        wjProperty?: string;
    };
    type FlexChartAxisEvents<T> = {
        rangeChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const FlexChartAxisMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartAxisProps = FlexChartAxisInputs & FlexChartAxisEvents<wijmo.chart.Axis>;
    type FlexChartAxisRef = WjRef<wijmo.chart.Axis>;
    /**
     * React component for the {@link wijmo.chart.Axis} class.
     *
     * The <b>flex-chart-axis</b> component should be contained in
     * one of the following components:
     * {@link wijmo.react.chart.FlexChart}
     * , {@link wijmo.react.chart.FlexChartSeries}
     * , {@link wijmo.react.chart.finance.FinancialChart}
     *  or {@link wijmo.react.chart.finance.FinancialChartSeries}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.Axis} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartAxis: WjForwardRefExoticComponent<FlexChartAxisProps>;
    type FlexChartLegendInputs = BaseInputs & {
        maxSize?: number | string;
        orientation?: wijmo.chart.Orientation | string;
        position?: wijmo.chart.Position | string;
        reverse?: boolean;
        scrollbar?: boolean;
        title?: string;
        titleAlign?: string;
        isVertical?: boolean;
    };
    type FlexChartLegendEvents<T> = {};
    const FlexChartLegendMeta: {
        inputs: string[];
        events: any[];
    };
    type FlexChartLegendProps = FlexChartLegendInputs & FlexChartLegendEvents<wijmo.chart.Legend>;
    type FlexChartLegendRef = WjRef<wijmo.chart.Legend>;
    /**
     * React component for the {@link wijmo.chart.Legend} class.
     *
     * The <b>flex-chart-legend</b> component should be contained in
     * one of the following components:
     * {@link wijmo.react.chart.FlexChart}
     * , {@link wijmo.react.chart.FlexPie}
     * , {@link wijmo.react.chart.finance.FinancialChart}
     * , {@link wijmo.react.chart.radar.FlexRadar}
     * , {@link wijmo.react.chart.hierarchical.Sunburst}
     *  or {@link wijmo.react.chart.map.FlexMap}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.Legend} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartLegend: WjForwardRefExoticComponent<FlexChartLegendProps>;
    type DataLabelBaseInputs = BaseInputs & {
        border?: boolean;
        connectingLine?: boolean;
        content?: any;
        offset?: number;
    };
    type DataLabelBaseEvents<T> = {
        rendering?: wijmo.IEventHandler<T, wijmo.chart.DataLabelRenderEventArgs>;
    };
    const DataLabelBaseMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartDataLabelInputs = DataLabelBaseInputs & {
        position?: wijmo.chart.LabelPosition | string;
    };
    type FlexChartDataLabelEvents<T> = DataLabelBaseEvents<T> & {};
    const FlexChartDataLabelMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartDataLabelProps = FlexChartDataLabelInputs & FlexChartDataLabelEvents<wijmo.chart.DataLabel>;
    type FlexChartDataLabelRef = WjRef<wijmo.chart.DataLabel>;
    /**
     * React component for the {@link wijmo.chart.DataLabel} class.
     *
     * The <b>flex-chart-data-label</b> component should be contained in
     * a {@link wijmo.react.chart.FlexChart} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.DataLabel} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartDataLabel: WjForwardRefExoticComponent<FlexChartDataLabelProps>;
    type FlexPieDataLabelInputs = DataLabelBaseInputs & {
        position?: wijmo.chart.PieLabelPosition | string;
    };
    type FlexPieDataLabelEvents<T> = DataLabelBaseEvents<T> & {};
    const FlexPieDataLabelMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexPieDataLabelProps = FlexPieDataLabelInputs & FlexPieDataLabelEvents<wijmo.chart.PieDataLabel>;
    type FlexPieDataLabelRef = WjRef<wijmo.chart.PieDataLabel>;
    /**
     * React component for the {@link wijmo.chart.PieDataLabel} class.
     *
     * The <b>flex-pie-data-label</b> component should be contained in
     * a {@link wijmo.react.chart.FlexPie} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.PieDataLabel} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexPieDataLabel: WjForwardRefExoticComponent<FlexPieDataLabelProps>;
    type SeriesBaseInputs = BaseInputs & {
        altStyle?: any;
        axisX?: Partial<wijmo.chart.Axis>;
        axisY?: Partial<wijmo.chart.Axis>;
        binding?: string;
        bindingX?: string;
        cssClass?: string;
        interpolateNulls?: boolean;
        itemFormatter?: Function;
        itemsSource?: any[] | wijmo.collections.ICollectionView;
        name?: string;
        style?: any;
        symbolMarker?: wijmo.chart.Marker | string;
        symbolSize?: number;
        symbolStyle?: any;
        tooltipContent?: any;
        visibility?: wijmo.chart.SeriesVisibility | string;
        children?: any;
    };
    type SeriesBaseEvents<T> = {
        rendered?: wijmo.IEventHandler<T, wijmo.chart.RenderEventArgs>;
        rendering?: wijmo.IEventHandler<T, wijmo.chart.SeriesRenderingEventArgs>;
    };
    const SeriesBaseMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartSeriesInputs = SeriesBaseInputs & {
        chartType?: wijmo.chart.ChartType | string;
    };
    type FlexChartSeriesEvents<T> = SeriesBaseEvents<T> & {};
    const FlexChartSeriesMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartSeriesProps = FlexChartSeriesInputs & FlexChartSeriesEvents<wijmo.chart.Series>;
    type FlexChartSeriesRef = WjRef<wijmo.chart.Series>;
    /**
     * React component for the {@link wijmo.chart.Series} class.
     *
     * The <b>flex-chart-series</b> component should be contained in
     * a {@link wijmo.react.chart.FlexChart} component.
     *
     * The <b>flex-chart-series</b> component may contain
     * a {@link wijmo.react.chart.FlexChartAxis} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.Series} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartSeries: WjForwardRefExoticComponent<FlexChartSeriesProps>;
    type FlexChartLineMarkerInputs = BaseInputs & {
        alignment?: wijmo.chart.LineMarkerAlignment | string;
        content?: Function;
        dragContent?: boolean;
        dragLines?: boolean;
        dragThreshold?: number;
        horizontalPosition?: number;
        interaction?: wijmo.chart.LineMarkerInteraction | string;
        isVisible?: boolean;
        lines?: wijmo.chart.LineMarkerLines | string;
        seriesIndex?: number;
        verticalPosition?: number;
    };
    type FlexChartLineMarkerEvents<T> = {
        positionChanged?: wijmo.IEventHandler<T, wijmo.Point>;
    };
    const FlexChartLineMarkerMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartLineMarkerProps = FlexChartLineMarkerInputs & FlexChartLineMarkerEvents<wijmo.chart.LineMarker>;
    type FlexChartLineMarkerRef = WjRef<wijmo.chart.LineMarker>;
    /**
     * React component for the {@link wijmo.chart.LineMarker} class.
     *
     * The <b>flex-chart-line-marker</b> component should be contained in
     * one of the following components:
     * {@link wijmo.react.chart.FlexChart}
     *  or {@link wijmo.react.chart.finance.FinancialChart}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.LineMarker} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartLineMarker: WjForwardRefExoticComponent<FlexChartLineMarkerProps>;
    type FlexChartDataPointInputs = BaseInputs & {
        x?: any;
        y?: any;
        wjProperty?: string;
    };
    type FlexChartDataPointEvents<T> = {};
    const FlexChartDataPointMeta: {
        inputs: string[];
        events: any[];
    };
    type FlexChartDataPointProps = FlexChartDataPointInputs & FlexChartDataPointEvents<wijmo.chart.DataPoint>;
    type FlexChartDataPointRef = WjRef<wijmo.chart.DataPoint>;
    /**
     * React component for the {@link wijmo.chart.DataPoint} class.
     *
     * The <b>flex-chart-data-point</b> component should be contained in
     * a {@link wijmo.react.chart.annotation.FlexChartAnnotation} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.DataPoint} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartDataPoint: WjForwardRefExoticComponent<FlexChartDataPointProps>;
    type FlexChartPlotAreaInputs = BaseInputs & {
        column?: number;
        height?: any;
        name?: string;
        row?: number;
        style?: any;
        width?: any;
    };
    type FlexChartPlotAreaEvents<T> = {};
    const FlexChartPlotAreaMeta: {
        inputs: string[];
        events: any[];
    };
    type FlexChartPlotAreaProps = FlexChartPlotAreaInputs & FlexChartPlotAreaEvents<wijmo.chart.PlotArea>;
    type FlexChartPlotAreaRef = WjRef<wijmo.chart.PlotArea>;
    /**
     * React component for the {@link wijmo.chart.PlotArea} class.
     *
     * The <b>flex-chart-plot-area</b> component should be contained in
     * one of the following components:
     * {@link wijmo.react.chart.FlexChart}
     *  or {@link wijmo.react.chart.finance.FinancialChart}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.PlotArea} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartPlotArea: WjForwardRefExoticComponent<FlexChartPlotAreaProps>;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type TrendLineBaseInputs = SeriesBaseInputs & {
        sampleCount?: number;
    };
    type TrendLineBaseEvents<T> = SeriesBaseEvents<T> & {};
    const TrendLineBaseMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartTrendLineInputs = TrendLineBaseInputs & {
        coefficients?: number[];
        fitType?: wijmo.chart.analytics.TrendLineFitType | string;
        order?: number;
        minX?: number;
        maxX?: number;
    };
    type FlexChartTrendLineEvents<T> = TrendLineBaseEvents<T> & {};
    const FlexChartTrendLineMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartTrendLineProps = FlexChartTrendLineInputs & FlexChartTrendLineEvents<wijmo.chart.analytics.TrendLine>;
    type FlexChartTrendLineRef = WjRef<wijmo.chart.analytics.TrendLine>;
    /**
     * React component for the {@link wijmo.chart.analytics.TrendLine} class.
     *
     * The <b>flex-chart-trend-line</b> component should be contained in
     * one of the following components:
     * {@link wijmo.react.chart.FlexChart}
     *  or {@link wijmo.react.chart.finance.FinancialChart}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.analytics.TrendLine} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartTrendLine: WjForwardRefExoticComponent<FlexChartTrendLineProps>;
    type FlexChartMovingAverageInputs = TrendLineBaseInputs & {
        period?: number;
        type?: wijmo.chart.analytics.MovingAverageType | string;
    };
    type FlexChartMovingAverageEvents<T> = TrendLineBaseEvents<T> & {};
    const FlexChartMovingAverageMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartMovingAverageProps = FlexChartMovingAverageInputs & FlexChartMovingAverageEvents<wijmo.chart.analytics.MovingAverage>;
    type FlexChartMovingAverageRef = WjRef<wijmo.chart.analytics.MovingAverage>;
    /**
     * React component for the {@link wijmo.chart.analytics.MovingAverage} class.
     *
     * The <b>flex-chart-moving-average</b> component should be contained in
     * one of the following components:
     * {@link wijmo.react.chart.FlexChart}
     *  or {@link wijmo.react.chart.finance.FinancialChart}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.analytics.MovingAverage} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartMovingAverage: WjForwardRefExoticComponent<FlexChartMovingAverageProps>;
    type FunctionSeriesInputs = TrendLineBaseInputs & {
        max?: number;
        min?: number;
    };
    type FunctionSeriesEvents<T> = TrendLineBaseEvents<T> & {};
    const FunctionSeriesMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartYFunctionSeriesInputs = FunctionSeriesInputs & {
        func: Function;
    };
    type FlexChartYFunctionSeriesEvents<T> = FunctionSeriesEvents<T> & {};
    const FlexChartYFunctionSeriesMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartYFunctionSeriesProps = FlexChartYFunctionSeriesInputs & FlexChartYFunctionSeriesEvents<wijmo.chart.analytics.YFunctionSeries>;
    type FlexChartYFunctionSeriesRef = WjRef<wijmo.chart.analytics.YFunctionSeries>;
    /**
     * React component for the {@link wijmo.chart.analytics.YFunctionSeries} class.
     *
     * The <b>flex-chart-y-function-series</b> component should be contained in
     * one of the following components:
     * {@link wijmo.react.chart.FlexChart}
     *  or {@link wijmo.react.chart.finance.FinancialChart}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.analytics.YFunctionSeries} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartYFunctionSeries: WjForwardRefExoticComponent<FlexChartYFunctionSeriesProps>;
    type FlexChartParametricFunctionSeriesInputs = FunctionSeriesInputs & {
        xFunc?: Function;
        yFunc?: Function;
    };
    type FlexChartParametricFunctionSeriesEvents<T> = FunctionSeriesEvents<T> & {};
    const FlexChartParametricFunctionSeriesMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartParametricFunctionSeriesProps = FlexChartParametricFunctionSeriesInputs & FlexChartParametricFunctionSeriesEvents<wijmo.chart.analytics.ParametricFunctionSeries>;
    type FlexChartParametricFunctionSeriesRef = WjRef<wijmo.chart.analytics.ParametricFunctionSeries>;
    /**
     * React component for the {@link wijmo.chart.analytics.ParametricFunctionSeries} class.
     *
     * The <b>flex-chart-parametric-function-series</b> component should be contained in
     * one of the following components:
     * {@link wijmo.react.chart.FlexChart}
     *  or {@link wijmo.react.chart.finance.FinancialChart}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.analytics.ParametricFunctionSeries} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartParametricFunctionSeries: WjForwardRefExoticComponent<FlexChartParametricFunctionSeriesProps>;
    type FlexChartWaterfallInputs = SeriesBaseInputs & {
        connectorLines?: boolean;
        intermediateTotalLabels?: any;
        intermediateTotalPositions?: number[];
        relativeData?: boolean;
        showIntermediateTotal?: boolean;
        showTotal?: boolean;
        start?: number;
        startLabel?: string;
        styles?: any;
        totalLabel?: string;
        initialized?: any;
    };
    type FlexChartWaterfallEvents<T> = SeriesBaseEvents<T> & {};
    const FlexChartWaterfallMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartWaterfallProps = FlexChartWaterfallInputs & FlexChartWaterfallEvents<wijmo.chart.analytics.Waterfall>;
    type FlexChartWaterfallRef = WjRef<wijmo.chart.analytics.Waterfall>;
    /**
     * React component for the {@link wijmo.chart.analytics.Waterfall} class.
     *
     * The <b>flex-chart-waterfall</b> component should be contained in
     * one of the following components:
     * {@link wijmo.react.chart.FlexChart}
     *  or {@link wijmo.react.chart.finance.FinancialChart}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.analytics.Waterfall} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartWaterfall: WjForwardRefExoticComponent<FlexChartWaterfallProps>;
    type FlexChartBoxWhiskerInputs = SeriesBaseInputs & {
        gapWidth?: number;
        groupWidth?: number;
        meanLineStyle?: any;
        meanMarkerStyle?: any;
        quartileCalculation?: wijmo.chart.analytics.QuartileCalculation | string;
        showInnerPoints?: boolean;
        showMeanLine?: boolean;
        showMeanMarker?: boolean;
        showOutliers?: boolean;
    };
    type FlexChartBoxWhiskerEvents<T> = SeriesBaseEvents<T> & {};
    const FlexChartBoxWhiskerMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartBoxWhiskerProps = FlexChartBoxWhiskerInputs & FlexChartBoxWhiskerEvents<wijmo.chart.analytics.BoxWhisker>;
    type FlexChartBoxWhiskerRef = WjRef<wijmo.chart.analytics.BoxWhisker>;
    /**
     * React component for the {@link wijmo.chart.analytics.BoxWhisker} class.
     *
     * The <b>flex-chart-box-whisker</b> component should be contained in
     * one of the following components:
     * {@link wijmo.react.chart.FlexChart}
     *  or {@link wijmo.react.chart.finance.FinancialChart}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.analytics.BoxWhisker} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartBoxWhisker: WjForwardRefExoticComponent<FlexChartBoxWhiskerProps>;
    type FlexChartErrorBarInputs = FlexChartSeriesInputs & {
        direction?: wijmo.chart.analytics.ErrorBarDirection | string;
        endStyle?: wijmo.chart.analytics.ErrorBarEndStyle | string;
        errorAmount?: wijmo.chart.analytics.ErrorAmount | string;
        errorBarStyle?: any;
        value?: any;
    };
    type FlexChartErrorBarEvents<T> = FlexChartSeriesEvents<T> & {};
    const FlexChartErrorBarMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartErrorBarProps = FlexChartErrorBarInputs & FlexChartErrorBarEvents<wijmo.chart.analytics.ErrorBar>;
    type FlexChartErrorBarRef = WjRef<wijmo.chart.analytics.ErrorBar>;
    /**
     * React component for the {@link wijmo.chart.analytics.ErrorBar} class.
     *
     * The <b>flex-chart-error-bar</b> component should be contained in
     * a {@link wijmo.react.chart.FlexChart} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.analytics.ErrorBar} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartErrorBar: WjForwardRefExoticComponent<FlexChartErrorBarProps>;
    type FlexChartBreakEvenInputs = SeriesBaseInputs & {
        fixedCost?: number;
        salesPrice?: number;
        styles?: wijmo.chart.analytics.IBreakEvenStyles;
        variableCost?: number;
    };
    type FlexChartBreakEvenEvents<T> = SeriesBaseEvents<T> & {};
    const FlexChartBreakEvenMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartBreakEvenProps = FlexChartBreakEvenInputs & FlexChartBreakEvenEvents<wijmo.chart.analytics.BreakEven>;
    type FlexChartBreakEvenRef = WjRef<wijmo.chart.analytics.BreakEven>;
    /**
     * React component for the {@link wijmo.chart.analytics.BreakEven} class.
     *
     * The <b>flex-chart-break-even</b> component should be contained in
     * a {@link wijmo.react.chart.FlexChart} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.analytics.BreakEven} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartBreakEven: WjForwardRefExoticComponent<FlexChartBreakEvenProps>;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type FlexChartAnimationInputs = BaseInputs & {
        animationMode?: wijmo.chart.animation.AnimationMode | string;
        axisAnimation?: boolean;
        duration?: number;
        easing?: wijmo.chart.animation.Easing | string;
    };
    type FlexChartAnimationEvents<T> = {
        ended?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const FlexChartAnimationMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartAnimationProps = FlexChartAnimationInputs & FlexChartAnimationEvents<wijmo.chart.animation.ChartAnimation>;
    type FlexChartAnimationRef = WjRef<wijmo.chart.animation.ChartAnimation>;
    /**
     * React component for the {@link wijmo.chart.animation.ChartAnimation} class.
     *
     * The <b>flex-chart-animation</b> component should be contained in
     * one of the following components:
     * {@link wijmo.react.chart.FlexChart}
     * , {@link wijmo.react.chart.FlexPie}
     * , {@link wijmo.react.chart.finance.FinancialChart}
     *  or {@link wijmo.react.chart.radar.FlexRadar}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.animation.ChartAnimation} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartAnimation: WjForwardRefExoticComponent<FlexChartAnimationProps>;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type FlexChartAnnotationLayerInputs = BaseInputs & {
        children?: any;
        items?: any[];
    };
    type FlexChartAnnotationLayerEvents<T> = {};
    const FlexChartAnnotationLayerMeta: {
        inputs: string[];
        events: any[];
    };
    type FlexChartAnnotationLayerProps = FlexChartAnnotationLayerInputs & FlexChartAnnotationLayerEvents<wijmo.chart.annotation.AnnotationLayer>;
    type FlexChartAnnotationLayerRef = WjRef<wijmo.chart.annotation.AnnotationLayer>;
    /**
     * React component for the {@link wijmo.chart.annotation.AnnotationLayer} class.
     *
     * The <b>flex-chart-annotation-layer</b> component should be contained in
     * one of the following components:
     * {@link wijmo.react.chart.FlexChart}
     *  or {@link wijmo.react.chart.finance.FinancialChart}.
     *
     * The <b>flex-chart-annotation-layer</b> component may contain
     * a {@link wijmo.react.chart.annotation.FlexChartAnnotation} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.annotation.AnnotationLayer} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartAnnotationLayer: WjForwardRefExoticComponent<FlexChartAnnotationLayerProps>;
    type FlexChartAnnotationInputs = BaseInputs & {
        children?: any;
        [key: string]: any;
    };
    type FlexChartAnnotationEvents = {};
    const FlexChartAnnotationMeta: {
        inputs: string[];
        events: any[];
    };
    type FlexChartAnnotationProps = FlexChartAnnotationInputs & FlexChartAnnotationEvents;
    type FlexChartAnnotationRef = WjRef<any>;
    /**
      * React component that represents objects inherited from the
      * {@link wijmo.chart.annotation.AnnotationBase} class.
      *
      * The <b>flex-chart-annotation</b> component should be contained in
      * a {@link wijmo.react.chart.annotation.FlexChartAnnotationLayer} component.
      *
      * The <b>flex-chart-annotation</b> component may contain
      * a {@link wijmo.react.chart.FlexChartDataPoint} child component.
      *
      * The component supports all properties and events of the pure JavaScript {@link } class it represents.
      *
      * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
      * You can use this event to perform further initialization in addition to setting properties in JSX.
      * The signature of the handler function is the same as any other Wijmo event handlers.
      */
    const FlexChartAnnotation: WjForwardRefExoticComponent<FlexChartAnnotationProps>;
    type FlexChartAnnotationBaseInputs = BaseInputs & {
        attachment?: wijmo.chart.annotation.AnnotationAttachment | string;
        isVisible?: boolean;
        name?: string;
        offset?: wijmo.Point;
        point?: wijmo.chart.DataPoint;
        pointIndex?: number;
        position?: wijmo.chart.annotation.AnnotationPosition | string;
        seriesIndex?: number;
        style?: any;
        tooltip?: string;
        children?: any;
    };
    type FlexChartAnnotationBaseEvents<T> = {};
    const FlexChartAnnotationBaseMeta: {
        inputs: string[];
        events: any[];
    };
    type FlexChartAnnotationTextInputs = FlexChartAnnotationBaseInputs & {
        text?: string;
    };
    type FlexChartAnnotationTextEvents<T> = FlexChartAnnotationBaseEvents<T> & {};
    const FlexChartAnnotationTextMeta: {
        inputs: string[];
        events: any[];
    };
    type FlexChartAnnotationTextProps = FlexChartAnnotationTextInputs & FlexChartAnnotationTextEvents<wijmo.chart.annotation.Text>;
    type FlexChartAnnotationTextRef = WjRef<wijmo.chart.annotation.Text>;
    /**
     * React component that represents objects inherited from the
     * {@link wijmo.chart.annotation.Text} class.
     *
     * The <b>flex-chart-annotation-text</b> component should be contained in
     * a {@link wijmo.react.chart.annotation.FlexChartAnnotationLayer} component.
     *
     * The <b>flex-chart-annotation</b> component may contain
     * a {@link wijmo.react.chart.FlexChartDataPoint} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link } class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartAnnotationText: WjForwardRefExoticComponent<FlexChartAnnotationTextProps>;
    type FlexChartAnnotationShapeBaseInputs = FlexChartAnnotationBaseInputs & {
        content?: string;
    };
    type FlexChartAnnotationShapeBaseEvents<T> = FlexChartAnnotationBaseEvents<T> & {};
    const FlexChartAnnotationShapeBaseMeta: {
        inputs: string[];
        events: any[];
    };
    type FlexChartAnnotationEllipseInputs = FlexChartAnnotationShapeBaseInputs & {
        height?: number;
        width?: number;
    };
    type FlexChartAnnotationEllipseEvents<T> = FlexChartAnnotationShapeBaseEvents<T> & {};
    const FlexChartAnnotationEllipseMeta: {
        inputs: string[];
        events: any[];
    };
    type FlexChartAnnotationEllipseProps = FlexChartAnnotationEllipseInputs & FlexChartAnnotationEllipseEvents<wijmo.chart.annotation.Ellipse>;
    type FlexChartAnnotationEllipseRef = WjRef<wijmo.chart.annotation.Ellipse>;
    /**
     * React component that represents objects inherited from the
     * {@link wijmo.chart.annotation.Ellipse} class.
     *
     * The <b>flex-chart-annotation-ellipse</b> component should be contained in
     * a {@link wijmo.react.chart.annotation.FlexChartAnnotationLayer} component.
     *
     * The <b>flex-chart-annotation</b> component may contain
     * a {@link wijmo.react.chart.FlexChartDataPoint} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link } class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartAnnotationEllipse: WjForwardRefExoticComponent<FlexChartAnnotationEllipseProps>;
    type FlexChartAnnotationRectangleInputs = FlexChartAnnotationShapeBaseInputs & {
        height?: number;
        width?: number;
    };
    type FlexChartAnnotationRectangleEvents<T> = FlexChartAnnotationShapeBaseEvents<T> & {};
    const FlexChartAnnotationRectangleMeta: {
        inputs: string[];
        events: any[];
    };
    type FlexChartAnnotationRectangleProps = FlexChartAnnotationRectangleInputs & FlexChartAnnotationRectangleEvents<wijmo.chart.annotation.Rectangle>;
    type FlexChartAnnotationRectangleRef = WjRef<wijmo.chart.annotation.Rectangle>;
    /**
     * React component that represents objects inherited from the
     * {@link wijmo.chart.annotation.Rectangle} class.
     *
     * The <b>flex-chart-annotation-rectangle</b> component should be contained in
     * a {@link wijmo.react.chart.annotation.FlexChartAnnotationLayer} component.
     *
     * The <b>flex-chart-annotation</b> component may contain
     * a {@link wijmo.react.chart.FlexChartDataPoint} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link } class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartAnnotationRectangle: WjForwardRefExoticComponent<FlexChartAnnotationRectangleProps>;
    type FlexChartAnnotationLineInputs = FlexChartAnnotationShapeBaseInputs & {
        end?: Partial<wijmo.chart.DataPoint>;
        start?: Partial<wijmo.chart.DataPoint>;
    };
    type FlexChartAnnotationLineEvents<T> = FlexChartAnnotationShapeBaseEvents<T> & {};
    const FlexChartAnnotationLineMeta: {
        inputs: string[];
        events: any[];
    };
    type FlexChartAnnotationLineProps = FlexChartAnnotationLineInputs & FlexChartAnnotationLineEvents<wijmo.chart.annotation.Line>;
    type FlexChartAnnotationLineRef = WjRef<wijmo.chart.annotation.Line>;
    /**
     * React component that represents objects inherited from the
     * {@link wijmo.chart.annotation.Line} class.
     *
     * The <b>flex-chart-annotation-line</b> component should be contained in
     * a {@link wijmo.react.chart.annotation.FlexChartAnnotationLayer} component.
     *
     * The <b>flex-chart-annotation</b> component may contain
     * a {@link wijmo.react.chart.FlexChartDataPoint} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link } class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartAnnotationLine: WjForwardRefExoticComponent<FlexChartAnnotationLineProps>;
    type FlexChartAnnotationPolygonInputs = FlexChartAnnotationShapeBaseInputs & {
        points?: any[];
    };
    type FlexChartAnnotationPolygonEvents<T> = FlexChartAnnotationShapeBaseEvents<T> & {};
    const FlexChartAnnotationPolygonMeta: {
        inputs: string[];
        events: any[];
    };
    type FlexChartAnnotationPolygonProps = FlexChartAnnotationPolygonInputs & FlexChartAnnotationPolygonEvents<wijmo.chart.annotation.Polygon>;
    type FlexChartAnnotationPolygonRef = WjRef<wijmo.chart.annotation.Polygon>;
    /**
     * React component that represents objects inherited from the
     * {@link wijmo.chart.annotation.Polygon} class.
     *
     * The <b>flex-chart-annotation-ploygon</b> component should be contained in
     * a {@link wijmo.react.chart.annotation.FlexChartAnnotationLayer} component.
     *
     * The <b>flex-chart-annotation</b> component may contain
     * a {@link wijmo.react.chart.FlexChartDataPoint} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link } class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartAnnotationPolygon: WjForwardRefExoticComponent<FlexChartAnnotationPolygonProps>;
    type FlexChartAnnotationCircleInputs = FlexChartAnnotationShapeBaseInputs & {
        radius?: number;
    };
    type FlexChartAnnotationCircleEvents<T> = FlexChartAnnotationShapeBaseEvents<T> & {};
    const FlexChartAnnotationCircleMeta: {
        inputs: string[];
        events: any[];
    };
    type FlexChartAnnotationCircleProps = FlexChartAnnotationCircleInputs & FlexChartAnnotationCircleEvents<wijmo.chart.annotation.Polygon>;
    type FlexChartAnnotationCircleRef = WjRef<wijmo.chart.annotation.Polygon>;
    /**
     * React component that represents objects inherited from the
     * {@link wijmo.chart.annotation.Circle} class.
     *
     * The <b>flex-chart-annotation-circle</b> component should be contained in
     * a {@link wijmo.react.chart.annotation.FlexChartAnnotationLayer} component.
     *
     * The <b>flex-chart-annotation</b> component may contain
     * a {@link wijmo.react.chart.FlexChartDataPoint} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link } class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartAnnotationCircle: WjForwardRefExoticComponent<FlexChartAnnotationCircleProps>;
    type FlexChartAnnotationSquareInputs = FlexChartAnnotationShapeBaseInputs & {
        length?: number;
    };
    type FlexChartAnnotationSquareEvents<T> = FlexChartAnnotationShapeBaseEvents<T> & {};
    const FlexChartAnnotationSquareMeta: {
        inputs: string[];
        events: any[];
    };
    type FlexChartAnnotationSquareProps = FlexChartAnnotationSquareInputs & FlexChartAnnotationSquareEvents<wijmo.chart.annotation.Square>;
    type FlexChartAnnotationSquareRef = WjRef<wijmo.chart.annotation.Square>;
    /**
     * React component that represents objects inherited from the
     * {@link wijmo.chart.annotation.Square} class.
     *
     * The <b>flex-chart-annotation-square</b> component should be contained in
     * a {@link wijmo.react.chart.annotation.FlexChartAnnotationLayer} component.
     *
     * The <b>flex-chart-annotation</b> component may contain
     * a {@link wijmo.react.chart.FlexChartDataPoint} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link } class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartAnnotationSquare: WjForwardRefExoticComponent<FlexChartAnnotationSquareProps>;
    type FlexChartAnnotationImageInputs = FlexChartAnnotationShapeBaseInputs & {
        height?: number;
        width?: number;
        href?: string;
    };
    type FlexChartAnnotationImageEvents<T> = FlexChartAnnotationShapeBaseEvents<T> & {};
    const FlexChartAnnotationImageMeta: {
        inputs: string[];
        events: any[];
    };
    type FlexChartAnnotationImageProps = FlexChartAnnotationImageInputs & FlexChartAnnotationImageEvents<wijmo.chart.annotation.Image>;
    type FlexChartAnnotationImageRef = WjRef<wijmo.chart.annotation.Image>;
    /**
     * React component that represents objects inherited from the
     * {@link wijmo.chart.annotation.Image} class.
     *
     * The <b>flex-chart-annotation-image</b> component should be contained in
     * a {@link wijmo.react.chart.annotation.FlexChartAnnotationLayer} component.
     *
     * The <b>flex-chart-annotation</b> component may contain
     * a {@link wijmo.react.chart.FlexChartDataPoint} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link } class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartAnnotationImage: WjForwardRefExoticComponent<FlexChartAnnotationImageProps>;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type FinancialChartInputs = FlexChartCoreInputs & {
        chartType?: wijmo.chart.finance.FinancialChartType | string;
        options?: any;
        tooltipContent?: any;
        labelContent?: any;
    };
    type FinancialChartEvents<T> = FlexChartCoreEvents<T> & {};
    const FinancialChartMeta: {
        inputs: string[];
        events: string[];
    };
    type FinancialChartProps = FinancialChartInputs & FinancialChartEvents<wijmo.chart.finance.FinancialChart>;
    type FinancialChartRef = WjRef<wijmo.chart.finance.FinancialChart>;
    /**
     * React component for the {@link wijmo.chart.finance.FinancialChart} control.
     *
     * The <b>financial-chart</b> component may contain
     * the following child components:
     * {@link wijmo.react.chart.analytics.FlexChartTrendLine}
     * , {@link wijmo.react.chart.analytics.FlexChartMovingAverage}
     * , {@link wijmo.react.chart.analytics.FlexChartYFunctionSeries}
     * , {@link wijmo.react.chart.analytics.FlexChartParametricFunctionSeries}
     * , {@link wijmo.react.chart.analytics.FlexChartWaterfall}
     * , {@link wijmo.react.chart.analytics.FlexChartBoxWhisker}
     * , {@link wijmo.react.chart.animation.FlexChartAnimation}
     * , {@link wijmo.react.chart.annotation.FlexChartAnnotationLayer}
     * , {@link wijmo.react.chart.finance.analytics.FlexChartFibonacci}
     * , {@link wijmo.react.chart.finance.analytics.FlexChartFibonacciArcs}
     * , {@link wijmo.react.chart.finance.analytics.FlexChartFibonacciFans}
     * , {@link wijmo.react.chart.finance.analytics.FlexChartFibonacciTimeZones}
     * , {@link wijmo.react.chart.finance.analytics.FlexChartAtr}
     * , {@link wijmo.react.chart.finance.analytics.FlexChartCci}
     * , {@link wijmo.react.chart.finance.analytics.FlexChartRsi}
     * , {@link wijmo.react.chart.finance.analytics.FlexChartWilliamsR}
     * , {@link wijmo.react.chart.finance.analytics.FlexChartMacd}
     * , {@link wijmo.react.chart.finance.analytics.FlexChartMacdHistogram}
     * , {@link wijmo.react.chart.finance.analytics.FlexChartStochastic}
     * , {@link wijmo.react.chart.finance.analytics.FlexChartBollingerBands}
     * , {@link wijmo.react.chart.finance.analytics.FlexChartEnvelopes}
     * , {@link wijmo.react.chart.finance.FinancialChartSeries}
     * , {@link wijmo.react.chart.interaction.FlexChartRangeSelector}
     * , {@link wijmo.react.chart.interaction.FlexChartGestures}
     * , {@link wijmo.react.chart.FlexChartAxis}
     * , {@link wijmo.react.chart.FlexChartLegend}
     * , {@link wijmo.react.chart.FlexChartLineMarker}
     * and {@link wijmo.react.chart.FlexChartPlotArea}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.finance.FinancialChart} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FinancialChart: WjForwardRefExoticComponent<FinancialChartProps>;
    type FinancialChartSeriesInputs = SeriesBaseInputs & {
        chartType?: wijmo.chart.finance.FinancialChartType | string;
    };
    type FinancialChartSeriesEvents<T> = SeriesBaseEvents<T> & {};
    const FinancialChartSeriesMeta: {
        inputs: string[];
        events: string[];
    };
    type FinancialChartSeriesProps = FinancialChartSeriesInputs & FinancialChartSeriesEvents<wijmo.chart.finance.FinancialSeries>;
    type FinancialChartSeriesRef = WjRef<wijmo.chart.finance.FinancialSeries>;
    /**
     * React component for the {@link wijmo.chart.finance.FinancialSeries} class.
     *
     * The <b>financial-chart-series</b> component should be contained in
     * a {@link wijmo.react.chart.finance.FinancialChart} component.
     *
     * The <b>financial-chart-series</b> component may contain
     * a {@link wijmo.react.chart.FlexChartAxis} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.finance.FinancialSeries} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FinancialChartSeries: WjForwardRefExoticComponent<FinancialChartSeriesProps>;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type FlexChartFibonacciInputs = SeriesBaseInputs & {
        high?: number;
        labelPosition?: wijmo.chart.LabelPosition | string;
        levels?: number[];
        low?: number;
        maxX?: any;
        minX?: any;
        uptrend?: boolean;
    };
    type FlexChartFibonacciEvents<T> = SeriesBaseEvents<T> & {};
    const FlexChartFibonacciMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartFibonacciProps = FlexChartFibonacciInputs & FlexChartFibonacciEvents<wijmo.chart.finance.analytics.Fibonacci>;
    type FlexChartFibonacciRef = WjRef<wijmo.chart.finance.analytics.Fibonacci>;
    /**
     * React component for the {@link wijmo.chart.finance.analytics.Fibonacci} class.
     *
     * The <b>flex-chart-fibonacci</b> component should be contained in
     * a {@link wijmo.react.chart.finance.FinancialChart} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.finance.analytics.Fibonacci} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartFibonacci: WjForwardRefExoticComponent<FlexChartFibonacciProps>;
    type FlexChartFibonacciArcsInputs = SeriesBaseInputs & {
        end?: Partial<wijmo.chart.DataPoint>;
        labelPosition?: wijmo.chart.LabelPosition | string;
        levels?: number[];
        start?: Partial<wijmo.chart.DataPoint>;
    };
    type FlexChartFibonacciArcsEvents<T> = SeriesBaseEvents<T> & {};
    const FlexChartFibonacciArcsMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartFibonacciArcsProps = FlexChartFibonacciArcsInputs & FlexChartFibonacciArcsEvents<wijmo.chart.finance.analytics.FibonacciArcs>;
    type FlexChartFibonacciArcsRef = WjRef<wijmo.chart.finance.analytics.FibonacciArcs>;
    /**
     * React component for the {@link wijmo.chart.finance.analytics.FibonacciArcs} class.
     *
     * The <b>flex-chart-fibonacci-arcs</b> component should be contained in
     * a {@link wijmo.react.chart.finance.FinancialChart} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.finance.analytics.FibonacciArcs} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartFibonacciArcs: WjForwardRefExoticComponent<FlexChartFibonacciArcsProps>;
    type FlexChartFibonacciFansInputs = SeriesBaseInputs & {
        end?: Partial<wijmo.chart.DataPoint>;
        labelPosition?: wijmo.chart.LabelPosition | string;
        levels?: number[];
        start?: Partial<wijmo.chart.DataPoint>;
    };
    type FlexChartFibonacciFansEvents<T> = SeriesBaseEvents<T> & {};
    const FlexChartFibonacciFansMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartFibonacciFansProps = FlexChartFibonacciFansInputs & FlexChartFibonacciFansEvents<wijmo.chart.finance.analytics.FibonacciFans>;
    type FlexChartFibonacciFansRef = WjRef<wijmo.chart.finance.analytics.FibonacciFans>;
    /**
     * React component for the {@link wijmo.chart.finance.analytics.FibonacciFans} class.
     *
     * The <b>flex-chart-fibonacci-fans</b> component should be contained in
     * a {@link wijmo.react.chart.finance.FinancialChart} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.finance.analytics.FibonacciFans} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartFibonacciFans: WjForwardRefExoticComponent<FlexChartFibonacciFansProps>;
    type FlexChartFibonacciTimeZonesInputs = SeriesBaseInputs & {
        endX?: any;
        labelPosition?: wijmo.chart.LabelPosition | string;
        levels?: number[];
        startX?: any;
    };
    type FlexChartFibonacciTimeZonesEvents<T> = SeriesBaseEvents<T> & {};
    const FlexChartFibonacciTimeZonesMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartFibonacciTimeZonesProps = FlexChartFibonacciTimeZonesInputs & FlexChartFibonacciTimeZonesEvents<wijmo.chart.finance.analytics.FibonacciTimeZones>;
    type FlexChartFibonacciTimeZonesRef = WjRef<wijmo.chart.finance.analytics.FibonacciTimeZones>;
    /**
     * React component for the {@link wijmo.chart.finance.analytics.FibonacciTimeZones} class.
     *
     * The <b>flex-chart-fibonacci-time-zones</b> component should be contained in
     * a {@link wijmo.react.chart.finance.FinancialChart} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.finance.analytics.FibonacciTimeZones} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartFibonacciTimeZones: WjForwardRefExoticComponent<FlexChartFibonacciTimeZonesProps>;
    type OverlayIndicatorBaseInputs = SeriesBaseInputs & {};
    type OverlayIndicatorBaseEvents<T> = SeriesBaseEvents<T> & {};
    const OverlayIndicatorBaseMeta: {
        inputs: string[];
        events: string[];
    };
    type SingleOverlayIndicatorBaseInputs = OverlayIndicatorBaseInputs & {
        period?: any;
    };
    type SingleOverlayIndicatorBaseEvents<T> = OverlayIndicatorBaseEvents<T> & {};
    const SingleOverlayIndicatorBaseMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartAtrInputs = SingleOverlayIndicatorBaseInputs & {};
    type FlexChartAtrEvents<T> = SingleOverlayIndicatorBaseEvents<T> & {};
    const FlexChartAtrMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartAtrProps = FlexChartAtrInputs & FlexChartAtrEvents<wijmo.chart.finance.analytics.ATR>;
    type FlexChartAtrRef = WjRef<wijmo.chart.finance.analytics.ATR>;
    /**
     * React component for the {@link wijmo.chart.finance.analytics.ATR} class.
     *
     * The <b>flex-chart-atr</b> component should be contained in
     * a {@link wijmo.react.chart.finance.FinancialChart} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.finance.analytics.ATR} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartAtr: WjForwardRefExoticComponent<FlexChartAtrProps>;
    type FlexChartCciInputs = SingleOverlayIndicatorBaseInputs & {
        constant?: number;
    };
    type FlexChartCciEvents<T> = SingleOverlayIndicatorBaseEvents<T> & {};
    const FlexChartCciMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartCciProps = FlexChartCciInputs & FlexChartCciEvents<wijmo.chart.finance.analytics.CCI>;
    type FlexChartCciRef = WjRef<wijmo.chart.finance.analytics.CCI>;
    /**
     * React component for the {@link wijmo.chart.finance.analytics.CCI} class.
     *
     * The <b>flex-chart-cci</b> component should be contained in
     * a {@link wijmo.react.chart.finance.FinancialChart} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.finance.analytics.CCI} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartCci: WjForwardRefExoticComponent<FlexChartCciProps>;
    type FlexChartRsiInputs = SingleOverlayIndicatorBaseInputs & {};
    type FlexChartRsiEvents<T> = SingleOverlayIndicatorBaseEvents<T> & {};
    const FlexChartRsiMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartRsiProps = FlexChartRsiInputs & FlexChartRsiEvents<wijmo.chart.finance.analytics.RSI>;
    type FlexChartRsiRef = WjRef<wijmo.chart.finance.analytics.RSI>;
    /**
     * React component for the {@link wijmo.chart.finance.analytics.RSI} class.
     *
     * The <b>flex-chart-rsi</b> component should be contained in
     * a {@link wijmo.react.chart.finance.FinancialChart} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.finance.analytics.RSI} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartRsi: WjForwardRefExoticComponent<FlexChartRsiProps>;
    type FlexChartWilliamsRInputs = SingleOverlayIndicatorBaseInputs & {};
    type FlexChartWilliamsREvents<T> = SingleOverlayIndicatorBaseEvents<T> & {};
    const FlexChartWilliamsRMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartWilliamsRProps = FlexChartWilliamsRInputs & FlexChartWilliamsREvents<wijmo.chart.finance.analytics.WilliamsR>;
    type FlexChartWilliamsRRef = WjRef<wijmo.chart.finance.analytics.WilliamsR>;
    /**
     * React component for the {@link wijmo.chart.finance.analytics.WilliamsR} class.
     *
     * The <b>flex-chart-williams-r</b> component should be contained in
     * a {@link wijmo.react.chart.finance.FinancialChart} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.finance.analytics.WilliamsR} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartWilliamsR: WjForwardRefExoticComponent<FlexChartWilliamsRProps>;
    type MacdBaseInputs = OverlayIndicatorBaseInputs & {
        fastPeriod?: number;
        slowPeriod?: number;
        smoothingPeriod?: number;
    };
    type MacdBaseEvents<T> = OverlayIndicatorBaseEvents<T> & {};
    const MacdBaseMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartMacdInputs = MacdBaseInputs & {
        styles?: any;
    };
    type FlexChartMacdEvents<T> = MacdBaseEvents<T> & {};
    const FlexChartMacdMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartMacdProps = FlexChartMacdInputs & FlexChartMacdEvents<wijmo.chart.finance.analytics.Macd>;
    type FlexChartMacdRef = WjRef<wijmo.chart.finance.analytics.Macd>;
    /**
     * React component for the {@link wijmo.chart.finance.analytics.Macd} class.
     *
     * The <b>flex-chart-macd</b> component should be contained in
     * a {@link wijmo.react.chart.finance.FinancialChart} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.finance.analytics.Macd} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartMacd: WjForwardRefExoticComponent<FlexChartMacdProps>;
    type FlexChartMacdHistogramInputs = MacdBaseInputs & {};
    type FlexChartMacdHistogramEvents<T> = MacdBaseEvents<T> & {};
    const FlexChartMacdHistogramMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartMacdHistogramProps = FlexChartMacdHistogramInputs & FlexChartMacdHistogramEvents<wijmo.chart.finance.analytics.MacdHistogram>;
    type FlexChartMacdHistogramRef = WjRef<wijmo.chart.finance.analytics.MacdHistogram>;
    /**
     * React component for the {@link wijmo.chart.finance.analytics.MacdHistogram} class.
     *
     * The <b>flex-chart-macd-histogram</b> component should be contained in
     * a {@link wijmo.react.chart.finance.FinancialChart} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.finance.analytics.MacdHistogram} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartMacdHistogram: WjForwardRefExoticComponent<FlexChartMacdHistogramProps>;
    type FlexChartStochasticInputs = OverlayIndicatorBaseInputs & {
        dPeriod?: number;
        kPeriod?: number;
        smoothingPeriod?: number;
        styles?: any;
    };
    type FlexChartStochasticEvents<T> = OverlayIndicatorBaseEvents<T> & {};
    const FlexChartStochasticMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartStochasticProps = FlexChartStochasticInputs & FlexChartStochasticEvents<wijmo.chart.finance.analytics.Stochastic>;
    type FlexChartStochasticRef = WjRef<wijmo.chart.finance.analytics.Stochastic>;
    /**
     * React component for the {@link wijmo.chart.finance.analytics.Stochastic} class.
     *
     * The <b>flex-chart-stochastic</b> component should be contained in
     * a {@link wijmo.react.chart.finance.FinancialChart} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.finance.analytics.Stochastic} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartStochastic: WjForwardRefExoticComponent<FlexChartStochasticProps>;
    type FlexChartBollingerBandsInputs = OverlayIndicatorBaseInputs & {
        multiplier?: number;
        period?: any;
    };
    type FlexChartBollingerBandsEvents<T> = OverlayIndicatorBaseEvents<T> & {};
    const FlexChartBollingerBandsMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartBollingerBandsProps = FlexChartBollingerBandsInputs & FlexChartBollingerBandsEvents<wijmo.chart.finance.analytics.BollingerBands>;
    type FlexChartBollingerBandsRef = WjRef<wijmo.chart.finance.analytics.BollingerBands>;
    /**
     * React component for the {@link wijmo.chart.finance.analytics.BollingerBands} class.
     *
     * The <b>flex-chart-bollinger-bands</b> component should be contained in
     * a {@link wijmo.react.chart.finance.FinancialChart} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.finance.analytics.BollingerBands} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartBollingerBands: WjForwardRefExoticComponent<FlexChartBollingerBandsProps>;
    type FlexChartEnvelopesInputs = OverlayIndicatorBaseInputs & {
        period?: any;
        size?: number;
        type?: wijmo.chart.finance.analytics.MovingAverageType | string;
    };
    type FlexChartEnvelopesEvents<T> = OverlayIndicatorBaseEvents<T> & {};
    const FlexChartEnvelopesMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartEnvelopesProps = FlexChartEnvelopesInputs & FlexChartEnvelopesEvents<wijmo.chart.finance.analytics.Envelopes>;
    type FlexChartEnvelopesRef = WjRef<wijmo.chart.finance.analytics.Envelopes>;
    /**
     * React component for the {@link wijmo.chart.finance.analytics.Envelopes} class.
     *
     * The <b>flex-chart-envelopes</b> component should be contained in
     * a {@link wijmo.react.chart.finance.FinancialChart} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.finance.analytics.Envelopes} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartEnvelopes: WjForwardRefExoticComponent<FlexChartEnvelopesProps>;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type SunburstInputs = Overwrite<FlexPieInputs, {
        bindingName?: any;
        childItemsPath?: any;
        tooltipContent?: any;
        labelContent?: any;
    }>;
    type SunburstEvents<T> = FlexPieEvents<T> & {};
    const SunburstMeta: {
        inputs: string[];
        events: string[];
    };
    type SunburstProps = SunburstInputs & SunburstEvents<wijmo.chart.hierarchical.Sunburst>;
    type SunburstRef = WjRef<wijmo.chart.hierarchical.Sunburst>;
    /**
     * React component for the {@link wijmo.chart.hierarchical.Sunburst} control.
     *
     * The <b>sunburst</b> component may contain
     * a {@link wijmo.react.chart.FlexChartLegend} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.hierarchical.Sunburst} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const Sunburst: WjForwardRefExoticComponent<SunburstProps>;
    type TreeMapInputs = Overwrite<FlexChartBaseInputs, {
        binding?: string;
        bindingName?: any;
        childItemsPath?: any;
        dataLabel?: Partial<wijmo.chart.DataLabel>;
        maxDepth?: number;
        palette?: string[];
        selectionMode?: wijmo.chart.SelectionMode | string;
        type?: wijmo.chart.hierarchical.TreeMapType | string;
        tooltip?: Partial<wijmo.chart.ChartTooltip>;
    }>;
    type TreeMapEvents<T> = FlexChartBaseEvents<T> & {};
    const TreeMapMeta: {
        inputs: string[];
        events: string[];
    };
    type TreeMapProps = TreeMapInputs & TreeMapEvents<wijmo.chart.hierarchical.TreeMap>;
    type TreeMapRef = WjRef<wijmo.chart.hierarchical.TreeMap>;
    /**
     * React component for the {@link wijmo.chart.hierarchical.TreeMap} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.hierarchical.TreeMap} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const TreeMap: WjForwardRefExoticComponent<TreeMapProps>;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type FlexChartRangeSelectorInputs = BaseInputs & {
        isVisible?: boolean;
        max?: number;
        maxScale?: number;
        min?: number;
        minScale?: number;
        orientation?: wijmo.chart.interaction.Orientation | string;
        seamless?: boolean;
    };
    type FlexChartRangeSelectorEvents<T> = {
        rangeChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const FlexChartRangeSelectorMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexChartRangeSelectorProps = FlexChartRangeSelectorInputs & FlexChartRangeSelectorEvents<wijmo.chart.interaction.RangeSelector>;
    type FlexChartRangeSelectorRef = WjRef<wijmo.chart.interaction.RangeSelector>;
    /**
     * React component for the {@link wijmo.chart.interaction.RangeSelector} class.
     *
     * The <b>flex-chart-range-selector</b> component should be contained in
     * one of the following components:
     * {@link wijmo.react.chart.FlexChart}
     *  or {@link wijmo.react.chart.finance.FinancialChart}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.interaction.RangeSelector} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartRangeSelector: WjForwardRefExoticComponent<FlexChartRangeSelectorProps>;
    type FlexChartGesturesInputs = BaseInputs & {
        enable?: boolean;
        interactiveAxes?: wijmo.chart.interaction.InteractiveAxes | string;
        mouseAction?: wijmo.chart.interaction.MouseAction | string;
        posX?: number;
        posY?: number;
        scaleX?: number;
        scaleY?: number;
        initialized?: any;
    };
    type FlexChartGesturesEvents<T> = {};
    const FlexChartGesturesMeta: {
        inputs: string[];
        events: any[];
    };
    type FlexChartGesturesProps = FlexChartGesturesInputs & FlexChartGesturesEvents<wijmo.chart.interaction.ChartGestures>;
    type FlexChartGesturesRef = WjRef<wijmo.chart.interaction.ChartGestures>;
    /**
     * React component for the {@link wijmo.chart.interaction.ChartGestures} class.
     *
     * The <b>flex-chart-gestures</b> component should be contained in
     * one of the following components:
     * {@link wijmo.react.chart.FlexChart}
     *  or {@link wijmo.react.chart.finance.FinancialChart}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.interaction.ChartGestures} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexChartGestures: WjForwardRefExoticComponent<FlexChartGesturesProps>;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type FlexMapInputs = FlexChartBaseInputs & {
        center?: Partial<wijmo.Point>;
        zoom?: number;
        tooltipContent?: any;
        layers?: any[];
        tooltip?: any;
    };
    type FlexMapEvents<T> = FlexChartBaseEvents<T> & {};
    const FlexMapMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexMapProps = FlexMapInputs & FlexMapEvents<wijmo.chart.map.FlexMap>;
    type FlexMapRef = WjRef<wijmo.chart.map.FlexMap>;
    /**
     * React component for the {@link wijmo.chart.map.FlexMap} control.
     *
     * The <b>flex-map</b> component may contain
     * the following child components:
     * {@link wijmo.react.chart.FlexChartLegend}
     * , {@link wijmo.react.chart.map.ScatterMapLayer}
     * , {@link wijmo.react.chart.map.GeoMapLayer}
     * and {@link wijmo.react.chart.map.GeoGridLayer}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.map.FlexMap} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexMap: WjForwardRefExoticComponent<FlexMapProps>;
    type MapLayerBaseInputs = BaseInputs & {
        colorScale?: Partial<wijmo.chart.map.ColorScale>;
        itemsSource?: any;
        style?: any;
        url?: string;
        children?: any;
    };
    type MapLayerBaseEvents<T> = {
        itemsSourceChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const MapLayerBaseMeta: {
        inputs: string[];
        events: string[];
    };
    type ScatterMapLayerInputs = MapLayerBaseInputs & {
        binding?: string;
        itemsSource?: any;
        symbolMaxSize?: number;
        symbolMinSize?: number;
        symbolSize?: number;
        url?: string;
    };
    type ScatterMapLayerEvents<T> = MapLayerBaseEvents<T> & {};
    const ScatterMapLayerMeta: {
        inputs: string[];
        events: string[];
    };
    type ScatterMapLayerProps = ScatterMapLayerInputs & ScatterMapLayerEvents<wijmo.chart.map.ScatterMapLayer>;
    type ScatterMapLayerRef = WjRef<wijmo.chart.map.ScatterMapLayer>;
    /**
     * React component for the {@link wijmo.chart.map.ScatterMapLayer} class.
     *
     * The <b>scatter-map-layer</b> component should be contained in
     * a {@link wijmo.react.chart.map.FlexMap} component.
     *
     * The <b>scatter-map-layer</b> component may contain
     * a {@link wijmo.react.chart.map.ColorScale} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.map.ScatterMapLayer} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const ScatterMapLayer: WjForwardRefExoticComponent<ScatterMapLayerProps>;
    type GeoMapLayerInputs = MapLayerBaseInputs & {
        itemFormatter?: any;
        symbolSize?: number;
    };
    type GeoMapLayerEvents<T> = MapLayerBaseEvents<T> & {};
    const GeoMapLayerMeta: {
        inputs: string[];
        events: string[];
    };
    type GeoMapLayerProps = GeoMapLayerInputs & GeoMapLayerEvents<wijmo.chart.map.GeoMapLayer>;
    type GeoMapLayerRef = WjRef<wijmo.chart.map.GeoMapLayer>;
    /**
     * React component for the {@link wijmo.chart.map.GeoMapLayer} class.
     *
     * The <b>geo-map-layer</b> component should be contained in
     * a {@link wijmo.react.chart.map.FlexMap} component.
     *
     * The <b>geo-map-layer</b> component may contain
     * a {@link wijmo.react.chart.map.ColorScale} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.map.GeoMapLayer} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const GeoMapLayer: WjForwardRefExoticComponent<GeoMapLayerProps>;
    type GeoGridLayerInputs = MapLayerBaseInputs & {};
    type GeoGridLayerEvents<T> = MapLayerBaseEvents<T> & {};
    const GeoGridLayerMeta: {
        inputs: string[];
        events: string[];
    };
    type GeoGridLayerProps = GeoGridLayerInputs & GeoGridLayerEvents<wijmo.chart.map.GeoGridLayer>;
    type GeoGridLayerRef = WjRef<wijmo.chart.map.GeoGridLayer>;
    /**
     * React component for the {@link wijmo.chart.map.GeoGridLayer} class.
     *
     * The <b>geo-grid-layer</b> component should be contained in
     * a {@link wijmo.react.chart.map.FlexMap} component.
     *
     * The <b>geo-grid-layer</b> component may contain
     * a {@link wijmo.react.chart.map.ColorScale} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.map.GeoGridLayer} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const GeoGridLayer: WjForwardRefExoticComponent<GeoGridLayerProps>;
    type ColorScaleInputs = BaseInputs & {
        binding?: string | Function;
        colorUnknown?: string;
        colors?: string[];
        format?: string;
        scale?: any;
    };
    type ColorScaleEvents<T> = {
        itemsSourceChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const ColorScaleMeta: {
        inputs: string[];
        events: any[];
    };
    type ColorScaleProps = ColorScaleInputs & ColorScaleEvents<wijmo.chart.map.ColorScale>;
    type ColorScaleRef = WjRef<wijmo.chart.map.ColorScale>;
    /**
     * React component for the {@link wijmo.chart.map.ColorScale} class.
     *
     * The <b>color-scale</b> component should be contained in
     * one of the following components:
     * {@link wijmo.react.chart.map.ScatterMapLayer}
     * , {@link wijmo.react.chart.map.GeoMapLayer}
     *  or {@link wijmo.react.chart.map.GeoGridLayer}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.map.ColorScale} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const ColorScale: WjForwardRefExoticComponent<ColorScaleProps>;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type FlexRadarInputs = FlexChartCoreInputs & {
        chartType?: wijmo.chart.radar.RadarChartType | string;
        reversed?: boolean;
        stacking?: wijmo.chart.Stacking | string;
        startAngle?: number;
        totalAngle?: number;
        tooltipContent?: any;
    };
    type FlexRadarEvents<T> = FlexChartCoreEvents<T> & {};
    const FlexRadarMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexRadarProps = FlexRadarInputs & FlexRadarEvents<wijmo.chart.radar.FlexRadar>;
    type FlexRadarRef = WjRef<wijmo.chart.radar.FlexRadar>;
    /**
     * React component for the {@link wijmo.chart.radar.FlexRadar} control.
     *
     * The <b>flex-radar</b> component may contain
     * the following child components:
     * {@link wijmo.react.chart.animation.FlexChartAnimation}
     * , {@link wijmo.react.chart.radar.FlexRadarAxis}
     * , {@link wijmo.react.chart.radar.FlexRadarSeries}
     * and {@link wijmo.react.chart.FlexChartLegend}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.radar.FlexRadar} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexRadar: WjForwardRefExoticComponent<FlexRadarProps>;
    type FlexRadarAxisInputs = FlexChartAxisInputs & {};
    type FlexRadarAxisEvents<T> = FlexChartAxisEvents<T> & {};
    const FlexRadarAxisMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexRadarAxisProps = FlexRadarAxisInputs & FlexRadarAxisEvents<wijmo.chart.radar.FlexRadarAxis>;
    type FlexRadarAxisRef = WjRef<wijmo.chart.radar.FlexRadarAxis>;
    /**
     * React component for the {@link wijmo.chart.radar.FlexRadarAxis} class.
     *
     * The <b>flex-radar-axis</b> component should be contained in
     * one of the following components:
     * {@link wijmo.react.chart.radar.FlexRadar}
     *  or {@link wijmo.react.chart.radar.FlexRadarSeries}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.radar.FlexRadarAxis} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexRadarAxis: WjForwardRefExoticComponent<FlexRadarAxisProps>;
    type FlexRadarSeriesInputs = SeriesBaseInputs & {
        chartType?: wijmo.chart.radar.RadarChartType | string;
    };
    type FlexRadarSeriesEvents<T> = SeriesBaseEvents<T> & {};
    const FlexRadarSeriesMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexRadarSeriesProps = FlexRadarSeriesInputs & FlexRadarSeriesEvents<wijmo.chart.radar.FlexRadarSeries>;
    type FlexRadarSeriesRef = WjRef<wijmo.chart.radar.FlexRadarSeries>;
    /**
     * React component for the {@link wijmo.chart.radar.FlexRadarSeries} class.
     *
     * The <b>flex-radar-series</b> component should be contained in
     * a {@link wijmo.react.chart.radar.FlexRadar} component.
     *
     * The <b>flex-radar-series</b> component may contain
     * a {@link wijmo.react.chart.radar.FlexRadarAxis} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.chart.radar.FlexRadarSeries} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexRadarSeries: WjForwardRefExoticComponent<FlexRadarSeriesProps>;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type GaugeBaseInputs = ControlBaseInputs & {
        face?: Partial<wijmo.gauge.Range>;
        format?: string;
        getText?: wijmo.gauge.IGetGaugeText;
        handleWheel?: boolean;
        hasShadow?: boolean;
        isAnimated?: boolean;
        isReadOnly?: boolean;
        max?: number;
        min?: number;
        origin?: number;
        pointer?: Partial<wijmo.gauge.Range>;
        ranges?: any[];
        showRanges?: boolean;
        showText?: wijmo.gauge.ShowText | string;
        showTickText?: boolean;
        showTicks?: boolean;
        stackRanges?: boolean;
        step?: number;
        thickness?: number;
        thumbSize?: number;
        tickSpacing?: number;
        value?: number;
    };
    type GaugeBaseEvents<T> = ControlBaseEvents<T> & {
        valueChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const GaugeBaseMeta: {
        inputs: string[];
        events: string[];
    };
    type LinearGaugeInputs = GaugeBaseInputs & {
        direction?: wijmo.gauge.GaugeDirection | string;
        faceBounds?: wijmo.Rect;
    };
    type LinearGaugeEvents<T> = GaugeBaseEvents<T> & {};
    const LinearGaugeMeta: {
        inputs: string[];
        events: string[];
    };
    type LinearGaugeProps = LinearGaugeInputs & LinearGaugeEvents<wijmo.gauge.LinearGauge>;
    type LinearGaugeRef = WjRef<wijmo.gauge.LinearGauge>;
    /**
     * React component for the {@link wijmo.gauge.LinearGauge} control.
     *
     * The <b>linear-gauge</b> component may contain
     * a {@link wijmo.react.gauge.Range} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.gauge.LinearGauge} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     *
     * The example below shows how to instantiate and initialize a
     * {@link wijmo.gauge.LinearGauge} control in JSX:
     *
     * <pre>&lt;Wj.LinearGauge
     *   min={ 0 } max={ 1000 } step={ 50 } isReadOnly={ false }
     *   value={ this.state.view.currentItem.sales }
     *   valueChanged={ this.salesChanged }
     *   format="c0" thumbSize={ 20 } showRanges={ false }
     *   face={&#8203;{ thickness:0.5 }}
     *   pointer={&#8203;{ thickness:0.5 }}
     *   ranges={[
     *       { min: 0, max: 333, color: 'red' },
     *       { min: 333, max: 666, color: 'gold' },
     *       { min: 666, max: 1000, color: 'green' }
     *   ]} /&gt;</pre>
     *
     * The code <b>min</b>, <b>max</b>, <b>step</b>, and <b>isReadOnly</b> properties
     * to define the range of the gauge and to allow users to edit its value.
     * Next, it sets the <b>value</b> and <b>valueChanged</b> properties to create
     * a two-way binding for the gauge's value.
     *
     * Then it sets the <b>format</b>, <b>thumbSize</b>, and <b>showRanges</b>
     * properties to define the appearance of the gauge. Finally, the markup sets
     * the thickness of the <b>face</b> and <b>pointer</b> ranges, and extra ranges
     * that will control the color of the <b>value</b> range depending on the gauge's
     * current value.
     */
    const LinearGauge: WjForwardRefExoticComponent<LinearGaugeProps>;
    type BulletGraphInputs = LinearGaugeInputs & {
        bad?: number;
        good?: number;
        target?: number;
    };
    type BulletGraphEvents<T> = LinearGaugeEvents<T> & {};
    const BulletGraphMeta: {
        inputs: string[];
        events: string[];
    };
    type BulletGraphProps = BulletGraphInputs & BulletGraphEvents<wijmo.gauge.BulletGraph>;
    type BulletGraphRef = WjRef<wijmo.gauge.BulletGraph>;
    /**
     * React component for the {@link wijmo.gauge.BulletGraph} control.
     *
     * The <b>bullet-graph</b> component may contain
     * a {@link wijmo.react.gauge.Range} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.gauge.BulletGraph} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     *
     * The example below shows how to instantiate and initialize a
     * {@link wijmo.gauge.BulletGraph} control in JSX:
     *
     * <pre>&lt;Wj.BulletGraph
     *   min={ 0 } max={ 1000 } step={ 50 } isReadOnly={ false }
     *   value={ this.state.view.currentItem.sales }
     *   valueChanged={ this.salesChanged }
     *   format="c0" thumbSize={ 20 } showRanges={ false }
     *   face={&#8203;{ thickness:0.5 }}
     *   pointer={&#8203;{ thickness:0.5 }}
     *   ranges={[
     *       { min: 0, max: 333, color: 'red' },
     *       { min: 333, max: 666, color: 'gold' },
     *       { min: 666, max: 1000, color: 'green' }
     *   ]} /&gt;</pre>
     *
     * The code <b>min</b>, <b>max</b>, <b>step</b>, and <b>isReadOnly</b> properties
     * to define the range of the gauge and to allow users to edit its value.
     * Next, it sets the <b>value</b> and <b>valueChanged</b> properties to create
     * a two-way binding for the gauge's value.
     *
     * Then it sets the <b>format</b>, <b>thumbSize</b>, and <b>showRanges</b>
     * properties to define the appearance of the gauge. Finally, the markup sets
     * the thickness of the <b>face</b> and <b>pointer</b> ranges, and extra ranges
     * that will control the color of the <b>value</b> range depending on the gauge's
     * current value.
     */
    const BulletGraph: WjForwardRefExoticComponent<BulletGraphProps>;
    type RadialGaugeInputs = GaugeBaseInputs & {
        autoScale?: boolean;
        faceBounds?: wijmo.Rect;
        needleElement?: any;
        needleLength?: wijmo.gauge.NeedleLength | string;
        needleShape?: wijmo.gauge.NeedleShape | string;
        startAngle?: number;
        sweepAngle?: number;
    };
    type RadialGaugeEvents<T> = GaugeBaseEvents<T> & {};
    const RadialGaugeMeta: {
        inputs: string[];
        events: string[];
    };
    type RadialGaugeProps = RadialGaugeInputs & RadialGaugeEvents<wijmo.gauge.RadialGauge>;
    type RadialGaugeRef = WjRef<wijmo.gauge.RadialGauge>;
    /**
     * React component for the {@link wijmo.gauge.RadialGauge} control.
     *
     * The <b>radial-gauge</b> component may contain
     * a {@link wijmo.react.gauge.Range} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.gauge.RadialGauge} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     *
     * The example below shows how to instantiate and initialize a
     * {@link wijmo.gauge.RadialGauge} control in JSX:
     *
     * <pre>&lt;Wj.RadialGauge
     *   min={ 0 } max={ 1000 } step={ 50 } isReadOnly={ false }
     *   value={ this.state.view.currentItem.sales }
     *   valueChanged={ this.salesChanged }
     *   format="c0" thumbSize={ 20 } showRanges={ false }
     *   face={&#8203;{ thickness:0.5 }}
     *   pointer={&#8203;{ thickness:0.5 }}
     *   ranges={[
     *       { min: 0, max: 333, color: 'red' },
     *       { min: 333, max: 666, color: 'gold' },
     *       { min: 666, max: 1000, color: 'green' }
     *   ]} /&gt;</pre>
     *
     * The code <b>min</b>, <b>max</b>, <b>step</b>, and <b>isReadOnly</b> properties
     * to define the range of the gauge and to allow users to edit its value.
     * Next, it sets the <b>value</b> and <b>valueChanged</b> properties to create
     * a two-way binding for the gauge's value.
     *
     * Then it sets the <b>format</b>, <b>thumbSize</b>, and <b>showRanges</b>
     * properties to define the appearance of the gauge. Finally, the markup sets
     * the thickness of the <b>face</b> and <b>pointer</b> ranges, and extra ranges
     * that will control the color of the <b>value</b> range depending on the gauge's
     * current value.
     */
    const RadialGauge: WjForwardRefExoticComponent<RadialGaugeProps>;
    type RangeInputs = BaseInputs & {
        color?: string;
        max?: number;
        min?: number;
        name?: string;
        thickness?: number;
        wjProperty?: string;
    };
    type RangeEvents<T> = {
        propertyChanged?: wijmo.IEventHandler<T, wijmo.PropertyChangedEventArgs>;
    };
    const RangeMeta: {
        inputs: string[];
        events: string[];
    };
    type RangeProps = RangeInputs & RangeEvents<wijmo.gauge.Range>;
    type RangeRef = WjRef<wijmo.gauge.Range>;
    /**
     * React component for the {@link wijmo.gauge.Range} class.
     *
     * The <b>range</b> component should be contained in
     * one of the following components:
     * {@link wijmo.react.gauge.LinearGauge}
     * , {@link wijmo.react.gauge.BulletGraph}
     *  or {@link wijmo.react.gauge.RadialGauge}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.gauge.Range} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const Range: WjForwardRefExoticComponent<RangeProps>;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type ViewerBaseInputs = ControlBaseInputs & {
        filePath?: string;
        fullScreen?: boolean;
        mouseMode?: wijmo.viewer.MouseMode | string;
        requestHeaders?: any;
        serviceUrl?: string;
        thresholdWidth?: number;
        viewMode?: wijmo.viewer.ViewMode | string;
        zoomFactor?: number;
        zoomMode?: wijmo.viewer.ZoomMode | string;
    };
    type ViewerBaseEvents<T> = ControlBaseEvents<T> & {
        beforeSendRequest?: wijmo.IEventHandler<T, wijmo.viewer.RequestEventArgs>;
        fullScreenChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        mouseModeChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        pageIndexChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        pageLoaded?: wijmo.IEventHandler<T, wijmo.viewer.PageLoadedEventArgs>;
        queryLoadingData?: wijmo.IEventHandler<T, wijmo.viewer.QueryLoadingDataEventArgs>;
        viewModeChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        zoomFactorChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        zoomModeChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const ViewerBaseMeta: {
        inputs: string[];
        events: string[];
    };
    type ReportViewerInputs = ViewerBaseInputs & {
        paginated?: boolean;
        parameters?: any;
        reportName?: string;
    };
    type ReportViewerEvents<T> = ViewerBaseEvents<T> & {};
    const ReportViewerMeta: {
        inputs: string[];
        events: string[];
    };
    type ReportViewerProps = ReportViewerInputs & ReportViewerEvents<wijmo.viewer.ReportViewer>;
    type ReportViewerRef = WjRef<wijmo.viewer.ReportViewer>;
    /**
     * React component for the {@link wijmo.viewer.ReportViewer} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.viewer.ReportViewer} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const ReportViewer: WjForwardRefExoticComponent<ReportViewerProps>;
    type PdfViewerInputs = ViewerBaseInputs & {};
    type PdfViewerEvents<T> = ViewerBaseEvents<T> & {};
    const PdfViewerMeta: {
        inputs: string[];
        events: string[];
    };
    type PdfViewerProps = PdfViewerInputs & PdfViewerEvents<wijmo.viewer.PdfViewer>;
    type PdfViewerRef = WjRef<wijmo.viewer.PdfViewer>;
    /**
     * React component for the {@link wijmo.viewer.PdfViewer} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.viewer.PdfViewer} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const PdfViewer: WjForwardRefExoticComponent<PdfViewerProps>;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type ListBoxInputs = ControlBaseInputs & {
        caseSensitiveSearch?: boolean;
        checkedItems?: any[];
        checkedMemberPath?: string;
        displayMemberPath?: string;
        isContentHtml?: boolean;
        itemFormatter?: wijmo.input.IItemFormatter;
        itemRole?: string;
        itemsSource?: wijmo.collections.ICollectionView | any[];
        maxHeight?: number;
        selectedIndex?: number;
        selectedItem?: any;
        selectedValue?: any;
        selectedValuePath?: string;
        showGroups?: boolean;
        ariaLabelledBy?: string;
        virtualizationThreshold?: number;
        wjItemTemplate?: ItemTemplateRender;
    };
    type ListBoxEvents<T> = ControlBaseEvents<T> & {
        checkedItemsChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        formatItem?: wijmo.IEventHandler<T, wijmo.input.FormatItemEventArgs>;
        itemChecked?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        itemsChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        loadedItems?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        loadingItems?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        selectedIndexChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const ListBoxMeta: {
        inputs: string[];
        events: string[];
    };
    type ListBoxProps = ListBoxInputs & ListBoxEvents<wijmo.input.ListBox>;
    type ListBoxRef = WjRef<wijmo.input.ListBox>;
    /**
     * React component for the {@link wijmo.input.ListBox} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.input.ListBox} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     *
     * The component includes a <b>wjItemTemplate</b> property which is used to define list item template.
     * The template is a function with single argument. The argument is a plain object with keys of
     * <b>control</b> (list control, owner of the list item),
     * <b>item</b> (item data for the list item) and
     * <b>itemIndex</b> (zero-based index of the list item).
     */
    const ListBox: WjForwardRefExoticComponent<ListBoxProps>;
    type MultiSelectListBoxInputs = ControlBaseInputs & {
        caseSensitiveSearch?: boolean;
        checkOnFilter?: boolean;
        checkedItems?: any[];
        checkedMemberPath?: string;
        delay?: number;
        displayMemberPath?: string;
        filterInputPlaceholder?: string;
        isContentHtml?: boolean;
        itemsSource?: wijmo.collections.ICollectionView | any[];
        selectAllLabel?: string;
        selectedIndex?: number;
        showFilterInput?: boolean;
        showGroups?: boolean;
        showSelectAllCheckbox?: boolean;
        virtualizationThreshold?: number;
        wjItemTemplate?: ItemTemplateRender;
    };
    type MultiSelectListBoxEvents<T> = ControlBaseEvents<T> & {
        checkedItemsChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        selectedIndexChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const MultiSelectListBoxMeta: {
        inputs: string[];
        events: string[];
    };
    type MultiSelectListBoxProps = MultiSelectListBoxInputs & MultiSelectListBoxEvents<wijmo.input.MultiSelectListBox>;
    type MultiSelectListBoxRef = WjRef<wijmo.input.MultiSelectListBox>;
    /**
     * React component for the {@link wijmo.input.MultiSelectListBox} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.input.MultiSelectListBox} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const MultiSelectListBox: WjForwardRefExoticComponent<MultiSelectListBoxProps>;
    type DropDownInputs = ControlBaseInputs & {
        autoExpandSelection?: boolean;
        clickAction?: wijmo.input.ClickAction | string;
        dropDownCssClass?: string;
        inputType?: string;
        isAnimated?: boolean;
        isDroppedDown?: boolean;
        isReadOnly?: boolean;
        isRequired?: boolean;
        placeholder?: string;
        showDropDownButton?: boolean;
        text?: string | null;
    };
    type DropDownEvents<T> = ControlBaseEvents<T> & {
        isDroppedDownChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        isDroppedDownChanging?: wijmo.IEventHandler<T, wijmo.CancelEventArgs>;
        textChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const DropDownMeta: {
        inputs: string[];
        events: string[];
    };
    type ComboBoxInputs = DropDownInputs & {
        caseSensitiveSearch?: boolean;
        displayMemberPath?: string;
        handleWheel?: boolean;
        headerPath?: string | null;
        isContentHtml?: boolean;
        isEditable?: boolean;
        itemFormatter?: wijmo.input.IItemFormatter;
        itemsSource?: any[] | wijmo.collections.ICollectionView;
        maxDropDownHeight?: number;
        maxDropDownWidth?: number;
        selectedIndex?: number;
        selectedItem?: any;
        selectedValue?: any;
        selectedValuePath?: string;
        showGroups?: boolean;
        trimText?: boolean;
        virtualizationThreshold?: number;
        wjItemTemplate?: ItemTemplateRender;
        ariaLabelledBy?: string;
        keyActionDownArrow?: wijmo.input.KeyAction | number;
        keyActionUpArrow?: wijmo.input.KeyAction | number;
        keyActionPrintCharacters?: wijmo.input.KeyAction | number;
        keyActionTab?: wijmo.input.TabKeyAction | number;
    };
    type ComboBoxEvents<T> = DropDownEvents<T> & {
        formatItem?: wijmo.IEventHandler<T, wijmo.input.FormatItemEventArgs>;
        itemsSourceChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        selectedIndexChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const ComboBoxMeta: {
        inputs: string[];
        events: string[];
    };
    type ComboBoxProps = ComboBoxInputs & ComboBoxEvents<wijmo.input.ComboBox>;
    type ComboBoxRef = WjRef<wijmo.input.ComboBox>;
    /**
     * React component for the {@link wijmo.input.ComboBox} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.input.ComboBox} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     *
     * The component includes a <b>wjItemTemplate</b> property which is used to define list item template.
     * The template is a function with single argument. The argument is a plain object with keys of
     * <b>control</b> (list control, owner of the list item),
     * <b>item</b> (item data for the list item) and
     * <b>itemIndex</b> (zero-based index of the list item).
     */
    const ComboBox: WjForwardRefExoticComponent<ComboBoxProps>;
    type AutoCompleteInputs = ComboBoxInputs & {
        beginsWithSearch?: boolean;
        cssMatch?: string;
        delay?: number;
        itemsSourceFunction?: wijmo.input.IGetItems;
        maxItems?: number;
        minLength?: number;
        searchMemberPath?: string;
    };
    type AutoCompleteEvents<T> = ComboBoxEvents<T> & {};
    const AutoCompleteMeta: {
        inputs: string[];
        events: string[];
    };
    type AutoCompleteProps = AutoCompleteInputs & AutoCompleteEvents<wijmo.input.AutoComplete>;
    type AutoCompleteRef = WjRef<wijmo.input.AutoComplete>;
    /**
     * React component for the {@link wijmo.input.AutoComplete} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.input.AutoComplete} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const AutoComplete: WjForwardRefExoticComponent<AutoCompleteProps>;
    type CalendarInputs = ControlBaseInputs & {
        displayMonth?: Date;
        firstDayOfWeek?: number | null;
        formatDayHeaders?: string;
        formatDays?: string;
        formatMonths?: string;
        formatYear?: string;
        formatYearMonth?: string;
        handleWheel?: boolean;
        isReadOnly?: boolean;
        itemFormatter?: wijmo.input.IDateFormatter | null;
        itemValidator?: wijmo.input.IDateValidator | null;
        max?: Date | null;
        min?: Date | null;
        monthCount?: number;
        monthView?: boolean;
        rangeEnd?: Date;
        rangeMax?: number;
        rangeMin?: number;
        repeatButtons?: boolean;
        selectionMode?: wijmo.input.DateSelectionMode;
        showHeader?: boolean;
        showMonthPicker?: boolean | wijmo.input.ShowMonthPicker;
        showYearPicker?: boolean;
        value?: Date;
        weeksAfter?: number;
        weeksBefore?: number;
    };
    type CalendarEvents<T> = ControlBaseEvents<T> & {
        displayMonthChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        formatItem?: wijmo.IEventHandler<T, wijmo.input.FormatItemEventArgs>;
        rangeChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        rangeEndChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        valueChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const CalendarMeta: {
        inputs: string[];
        events: string[];
    };
    type CalendarProps = CalendarInputs & CalendarEvents<wijmo.input.Calendar>;
    type CalendarRef = WjRef<wijmo.input.Calendar>;
    /**
     * React component for the {@link wijmo.input.Calendar} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.input.Calendar} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const Calendar: WjForwardRefExoticComponent<CalendarProps>;
    type ColorPickerInputs = ControlBaseInputs & {
        palette?: string[];
        showAlphaChannel?: boolean;
        showColorString?: boolean;
        value?: string;
    };
    type ColorPickerEvents<T> = ControlBaseEvents<T> & {
        valueChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const ColorPickerMeta: {
        inputs: string[];
        events: string[];
    };
    type ColorPickerProps = ColorPickerInputs & ColorPickerEvents<wijmo.input.ColorPicker>;
    type ColorPickerRef = WjRef<wijmo.input.ColorPicker>;
    /**
     * React component for the {@link wijmo.input.ColorPicker} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.input.ColorPicker} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const ColorPicker: WjForwardRefExoticComponent<ColorPickerProps>;
    type InputMaskInputs = ControlBaseInputs & {
        inputType?: string;
        isReadOnly?: boolean;
        isRequired?: boolean;
        mask?: string;
        overwriteMode?: boolean;
        placeholder?: string;
        promptChar?: string;
        rawValue?: string;
        value?: string;
    };
    type InputMaskEvents<T> = ControlBaseEvents<T> & {
        valueChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const InputMaskMeta: {
        inputs: string[];
        events: string[];
    };
    type InputMaskProps = InputMaskInputs & InputMaskEvents<wijmo.input.InputMask>;
    type InputMaskRef = WjRef<wijmo.input.InputMask>;
    /**
     * React component for the {@link wijmo.input.InputMask} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.input.InputMask} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const InputMask: WjForwardRefExoticComponent<InputMaskProps>;
    type InputColorInputs = DropDownInputs & {
        palette?: string[];
        showAlphaChannel?: boolean;
        showColorString?: boolean;
        text?: string;
        value?: string;
    };
    type InputColorEvents<T> = DropDownEvents<T> & {
        valueChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const InputColorMeta: {
        inputs: string[];
        events: string[];
    };
    type InputColorProps = InputColorInputs & InputColorEvents<wijmo.input.InputColor>;
    type InputColorRef = WjRef<wijmo.input.InputColor>;
    /**
     * React component for the {@link wijmo.input.InputColor} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.input.InputColor} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const InputColor: WjForwardRefExoticComponent<InputColorProps>;
    type MultiSelectInputs = ComboBoxInputs & {
        caseSensitiveSearch?: boolean;
        checkOnFilter?: boolean;
        checkedItems?: any[];
        checkedMemberPath?: string;
        delay?: number;
        filterInputPlaceholder?: string | null;
        headerFormat?: string | null;
        headerFormatter?: wijmo.input.IHeaderFormatter | null;
        maxHeaderItems?: number;
        selectAllLabel?: string | null;
        showFilterInput?: boolean;
        showSelectAllCheckbox?: boolean;
    };
    type MultiSelectEvents<T> = ComboBoxEvents<T> & {
        checkedItemsChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const MultiSelectMeta: {
        inputs: string[];
        events: string[];
    };
    type MultiSelectProps = MultiSelectInputs & MultiSelectEvents<wijmo.input.MultiSelect>;
    type MultiSelectRef = WjRef<wijmo.input.MultiSelect>;
    /**
     * React component for the {@link wijmo.input.MultiSelect} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.input.MultiSelect} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     *
     * The component includes a <b>wjItemTemplate</b> property which is used to define list item template.
     * The template is a function with single argument. The argument is a plain object with keys of
     * <b>control</b> (list control, owner of the list item),
     * <b>item</b> (item data for the list item) and
     * <b>itemIndex</b> (zero-based index of the list item).
     */
    const MultiSelect: WjForwardRefExoticComponent<MultiSelectProps>;
    type MultiAutoCompleteInputs = AutoCompleteInputs & {
        maxSelectedItems?: number;
        selectedItems?: any[];
        selectedMemberPath?: string;
        showDropDownButton?: boolean;
    };
    type MultiAutoCompleteEvents<T> = AutoCompleteEvents<T> & {
        selectedItemsChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const MultiAutoCompleteMeta: {
        inputs: string[];
        events: string[];
    };
    type MultiAutoCompleteProps = MultiAutoCompleteInputs & MultiAutoCompleteEvents<wijmo.input.MultiAutoComplete>;
    type MultiAutoCompleteRef = WjRef<wijmo.input.MultiAutoComplete>;
    /**
     * React component for the {@link wijmo.input.MultiAutoComplete} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.input.MultiAutoComplete} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const MultiAutoComplete: WjForwardRefExoticComponent<MultiAutoCompleteProps>;
    type InputNumberInputs = ControlBaseInputs & {
        format?: string;
        handleWheel?: boolean;
        inputType?: string;
        isReadOnly?: boolean;
        isRequired?: boolean;
        max?: number | null;
        min?: number | null;
        placeholder?: string;
        repeatButtons?: boolean;
        showSpinner?: boolean;
        step?: number | null;
        text?: string;
        value?: number | null;
        ariaLabelledBy?: string;
    };
    type InputNumberEvents<T> = ControlBaseEvents<T> & {
        textChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        valueChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const InputNumberMeta: {
        inputs: string[];
        events: string[];
    };
    type InputNumberProps = InputNumberInputs & InputNumberEvents<wijmo.input.InputNumber>;
    type InputNumberRef = WjRef<wijmo.input.InputNumber>;
    /**
     * React component for the {@link wijmo.input.InputNumber} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.input.InputNumber} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const InputNumber: WjForwardRefExoticComponent<InputNumberProps>;
    type InputDateInputs = DropDownInputs & {
        alwaysShowCalendar?: boolean;
        closeOnSelection?: boolean;
        format?: string;
        handleWheel?: boolean;
        inputType?: string;
        itemFormatter?: wijmo.input.IDateFormatter;
        itemValidator?: wijmo.input.IDateValidator;
        mask?: string;
        max?: Date | null;
        min?: Date | null;
        monthCount?: number;
        predefinedRanges?: any;
        rangeEnd?: Date;
        rangeMax?: number;
        rangeMin?: number;
        repeatButtons?: boolean;
        selectionMode?: wijmo.input.DateSelectionMode | string;
        separator?: string;
        showHeader?: boolean;
        showMonthPicker?: boolean | wijmo.input.ShowMonthPicker | string;
        showYearPicker?: boolean;
        text?: string;
        value?: Date | null;
        weeksAfter?: number;
        weeksBefore?: number;
        keepInvalidText?: boolean;
        preserveCalendarNavigation?: boolean;
    };
    type InputDateEvents<T> = DropDownEvents<T> & {
        rangeChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        rangeEndChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        valueChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const InputDateMeta: {
        inputs: string[];
        events: string[];
    };
    type InputDateProps = InputDateInputs & InputDateEvents<wijmo.input.InputDate>;
    type InputDateRef = WjRef<wijmo.input.InputDate>;
    /**
     * React component for the {@link wijmo.input.InputDate} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.input.InputDate} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const InputDate: WjForwardRefExoticComponent<InputDateProps>;
    type InputTimeInputs = ComboBoxInputs & {
        format?: string;
        inputType?: string;
        mask?: string;
        max?: Date | string | null;
        min?: Date | string | null;
        step?: number | null;
        text?: string;
        value?: Date | null;
    };
    type InputTimeEvents<T> = ComboBoxEvents<T> & {
        valueChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const InputTimeMeta: {
        inputs: string[];
        events: string[];
    };
    type InputTimeProps = InputTimeInputs & InputTimeEvents<wijmo.input.InputTime>;
    type InputTimeRef = WjRef<wijmo.input.InputTime>;
    /**
     * React component for the {@link wijmo.input.InputTime} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.input.InputTime} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const InputTime: WjForwardRefExoticComponent<InputTimeProps>;
    type InputDateTimeInputs = InputDateInputs & {
        timeFormat?: string;
        timeMax?: Date;
        timeMin?: Date;
        timeStep?: number | null;
    };
    type InputDateTimeEvents<T> = InputDateEvents<T> & {};
    const InputDateTimeMeta: {
        inputs: string[];
        events: string[];
    };
    type InputDateTimeProps = InputDateTimeInputs & InputDateTimeEvents<wijmo.input.InputDateTime>;
    type InputDateTimeRef = WjRef<wijmo.input.InputDateTime>;
    /**
     * React component for the {@link wijmo.input.InputDateTime} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.input.InputDateTime} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const InputDateTime: WjForwardRefExoticComponent<InputDateTimeProps>;
    type InputDateRangeInputs = InputDateInputs & {};
    type InputDateRangeEvents<T> = InputDateEvents<T> & {};
    const InputDateRangeMeta: {
        inputs: string[];
        events: string[];
    };
    type InputDateRangeProps = InputDateRangeInputs & InputDateRangeEvents<wijmo.input.InputDateRange>;
    type InputDateRangeRef = WjRef<wijmo.input.InputDateRange>;
    /**
     * React component for the {@link wijmo.input.InputDateRange} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.input.InputDateRange} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const InputDateRange: WjForwardRefExoticComponent<InputDateRangeProps>;
    type MenuInputs = ComboBoxInputs & {
        closeOnLeave?: boolean;
        command?: wijmo.input.ICommand | null;
        commandParameterPath?: string;
        commandPath?: string;
        header?: string;
        isButton?: boolean;
        openOnHover?: boolean;
        owner?: HTMLElement;
        subItemsPath?: string;
        contextMenuOf?: any;
        ariaLabel?: string;
        autoSelectOnFocus?: boolean;
        value?: any;
    };
    type MenuEvents<T> = ComboBoxEvents<T> & {
        itemClicked?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const MenuMeta: {
        inputs: string[];
        events: string[];
    };
    type MenuProps = MenuInputs & MenuEvents<wijmo.input.Menu>;
    type MenuRef = WjRef<wijmo.input.Menu>;
    /**
     * React component for the {@link wijmo.input.Menu} control.
     *
     * The <b>menu</b> component may contain
     * the following child components:
     * {@link wijmo.react.input.MenuItem}
     * and {@link wijmo.react.input.MenuSeparator}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.input.Menu} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     *
     * The component includes a <b>wjItemTemplate</b> property which is used to define list item template.
     * The template is a function with single argument. The argument is a plain object with keys of
     * <b>control</b> (list control, owner of the list item),
     * <b>item</b> (item data for the list item) and
     * <b>itemIndex</b> (zero-based index of the list item).
     *
     * The component includes a <b>contextMenuOf</b> property which is used to assign context menu to elements or controls.
     * Value of the property can be id attribute of HTMLElement, reference or array of HTMLElement/ReactComponent.
     */
    const Menu: WjForwardRefExoticComponent<MenuProps>;
    type MenuItemInputs = BaseInputs & {
        cmd?: any;
        cmdParam?: any;
        value?: any;
        children?: any;
    };
    type MenuItemEvents<T> = {};
    const MenuItemMeta: {
        inputs: string[];
        events: any[];
    };
    class _MenuItem {
        _parent: wijmo.input.Menu;
        children: any;
        value: any;
        cmd: any;
        cmdParam: any;
        header: any;
        itemRoot: HTMLElement;
        constructor(parent: any, options: any);
        private _init;
        updateItem(hostEl: any): void;
    }
    type MenuItemProps = MenuItemInputs & MenuItemEvents<_MenuItem>;
    type MenuItemRef = WjRef<_MenuItem>;
    /**
     * React component that represents an item in a {@link wijmo.react.input.Menu} control.
     *
     * The <b>menu-item</b> component should be contained in
     * a {@link wijmo.react.input.Menu} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link } class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const MenuItem: WjForwardRefExoticComponent<MenuItemProps>;
    type MenuSeparatorProps = any;
    type MenuSeparatorRef = WjRef<_MenuSeparator>;
    /**
     * React component that represents an item separator in a {@link wijmo.react.input.Menu} control.
     *
     * The <b>menu-separator</b> component should be contained in
     * a {@link wijmo.react.input.Menu} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link } class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const MenuSeparator: WjForwardRefExoticComponent<MenuSeparatorProps>;
    class _MenuSeparator {
        constructor(parent: any, options: any);
        updateItem(hostEl: any): void;
    }
    type PopupInputs = ControlBaseInputs & {
        content?: HTMLElement;
        dialogResult?: any;
        dialogResultEnter?: any;
        dialogResultSubmit?: string;
        fadeIn?: boolean;
        fadeOut?: boolean;
        hideTrigger?: wijmo.input.PopupTrigger | string;
        isDraggable?: boolean;
        isResizable?: boolean;
        isVisible?: boolean;
        modal?: boolean;
        owner?: HTMLElement | null;
        position?: wijmo.PopupPosition | string;
        removeOnHide?: boolean;
        showTrigger?: wijmo.input.PopupTrigger | string;
        ariaLabelledBy?: string;
    };
    type PopupEvents<T> = ControlBaseEvents<T> & {
        dragged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        dragging?: wijmo.IEventHandler<T, wijmo.CancelEventArgs>;
        hidden?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        hiding?: wijmo.IEventHandler<T, wijmo.CancelEventArgs>;
        positionChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        positionChanging?: wijmo.IEventHandler<T, wijmo.input.PopupBoundsChangingEventArgs>;
        resized?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        resizing?: wijmo.IEventHandler<T, wijmo.CancelEventArgs>;
        showing?: wijmo.IEventHandler<T, wijmo.CancelEventArgs>;
        shown?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        sizeChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        sizeChanging?: wijmo.IEventHandler<T, wijmo.input.PopupBoundsChangingEventArgs>;
    };
    const PopupMeta: {
        inputs: string[];
        events: string[];
    };
    type PopupProps = PopupInputs & PopupEvents<wijmo.input.Popup>;
    type PopupRef = WjRef<wijmo.input.Popup>;
    /**
     * React component for the {@link wijmo.input.Popup} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.input.Popup} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const Popup: WjForwardRefExoticComponent<PopupProps>;
    type CollectionViewNavigatorInputs = ControlBaseInputs & {
        ariaLabel?: string;
        byPage?: boolean;
        cv?: wijmo.collections.CollectionView;
        headerFormat?: string;
        repeatButtons?: boolean;
    };
    type CollectionViewNavigatorEvents<T> = ControlBaseEvents<T> & {};
    const CollectionViewNavigatorMeta: {
        inputs: string[];
        events: string[];
    };
    type CollectionViewNavigatorProps = CollectionViewNavigatorInputs & CollectionViewNavigatorEvents<wijmo.input.CollectionViewNavigator>;
    type CollectionViewNavigatorRef = WjRef<wijmo.input.CollectionViewNavigator>;
    /**
     * React component for the {@link wijmo.input.CollectionViewNavigator} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.input.CollectionViewNavigator} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const CollectionViewNavigator: WjForwardRefExoticComponent<CollectionViewNavigatorProps>;
    /**
     * TBD
     */
    interface ItemTemplateContext {
        control: wijmo.Control;
        item: any;
        itemIndex: number;
    }
    /**
     * TBD
     */
    type ItemTemplateRender = (context: ItemTemplateContext) => any;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type TreeViewInputs = ControlBaseInputs & {
        allowDragging?: boolean;
        autoCollapse?: boolean;
        checkOnClick?: boolean;
        checkedMemberPath?: string | string[];
        childItemsPath?: string | string[];
        collapseOnClick?: boolean;
        collapseWhenDisabled?: boolean;
        displayMemberPath?: string | string[];
        expandOnClick?: boolean;
        expandOnLoad?: boolean;
        imageMemberPath?: string | string[];
        isAnimated?: boolean;
        isContentHtml?: boolean;
        isReadOnly?: boolean;
        itemsSource?: any[];
        lazyLoadFunction?: wijmo.nav.ILazyLoad;
        selectedItem?: any;
        selectedNode?: wijmo.nav.TreeNode;
        showCheckboxes?: boolean;
        totalItemCount?: number;
        preserveSelectedNode?: boolean;
        allowMultiSelect?: boolean;
    };
    type TreeViewEvents<T> = ControlBaseEvents<T> & {
        checkedItemsChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        dragEnd?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        dragOver?: wijmo.IEventHandler<T, wijmo.nav.TreeNodeDragDropEventArgs>;
        dragStart?: wijmo.IEventHandler<T, wijmo.nav.TreeNodeEventArgs>;
        drop?: wijmo.IEventHandler<T, wijmo.nav.TreeNodeDragDropEventArgs>;
        formatItem?: wijmo.IEventHandler<T, wijmo.nav.FormatNodeEventArgs>;
        isCheckedChanged?: wijmo.IEventHandler<T, wijmo.nav.TreeNodeEventArgs>;
        isCheckedChanging?: wijmo.IEventHandler<T, wijmo.nav.TreeNodeEventArgs>;
        isCollapsedChanged?: wijmo.IEventHandler<T, wijmo.nav.TreeNodeEventArgs>;
        isCollapsedChanging?: wijmo.IEventHandler<T, wijmo.nav.TreeNodeEventArgs>;
        itemClicked?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        itemsSourceChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        loadedItems?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        loadingItems?: wijmo.IEventHandler<T, wijmo.CancelEventArgs>;
        nodeEditEnded?: wijmo.IEventHandler<T, wijmo.nav.TreeNodeEventArgs>;
        nodeEditEnding?: wijmo.IEventHandler<T, wijmo.nav.TreeNodeEventArgs>;
        nodeEditStarted?: wijmo.IEventHandler<T, wijmo.nav.TreeNodeEventArgs>;
        nodeEditStarting?: wijmo.IEventHandler<T, wijmo.nav.TreeNodeEventArgs>;
        selectedItemChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const TreeViewMeta: {
        inputs: string[];
        events: string[];
    };
    type TreeViewProps = TreeViewInputs & TreeViewEvents<wijmo.nav.TreeView>;
    type TreeViewRef = WjRef<wijmo.nav.TreeView>;
    /**
     * React component for the {@link wijmo.nav.TreeView} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.nav.TreeView} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const TreeView: WjForwardRefExoticComponent<TreeViewProps>;
    type TabPanelInputs = ControlBaseInputs & {
        autoSwitch?: boolean;
        isAnimated?: boolean;
        selectedIndex?: number;
        selectedTab?: wijmo.nav.Tab;
    };
    type TabPanelEvents<T> = ControlBaseEvents<T> & {
        selectedIndexChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const TabPanelMeta: {
        inputs: string[];
        events: string[];
    };
    type TabPanelProps = TabPanelInputs & TabPanelEvents<wijmo.nav.TabPanel>;
    type TabPanelRef = WjRef<wijmo.nav.TabPanel>;
    /**
     * React component for the {@link wijmo.nav.TabPanel} control.
     *
     * The <b>tab-panel</b> component may contain
     * a {@link wijmo.react.nav.Tab} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.nav.TabPanel} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const TabPanel: WjForwardRefExoticComponent<TabPanelProps>;
    type TabInputs = BaseInputs & {
        isDisabled?: boolean;
        isVisible?: boolean;
        children?: any;
    };
    type TabEvents<T> = {};
    const TabMeta: {
        inputs: string[];
        events: any[];
    };
    type TabProps = TabInputs & TabEvents<wijmo.nav.Tab>;
    type TabRef = WjRef<wijmo.nav.Tab>;
    /**
     * React component for the {@link wijmo.nav.Tab} class.
     *
     * The <b>tab</b> component should be contained in
     * a {@link wijmo.react.nav.TabPanel} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.nav.Tab} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const Tab: WjForwardRefExoticComponent<TabProps>;
    type AccordionInputs = ControlBaseInputs & {
        allowCollapseAll?: boolean;
        allowExpandMany?: boolean;
        autoSwitch?: boolean;
        isAnimated?: boolean;
        selectedIndex?: number;
        selectedPane?: wijmo.nav.AccordionPane;
        showIcons?: boolean;
    };
    type AccordionEvents<T> = ControlBaseEvents<T> & {
        selectedIndexChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const AccordionMeta: {
        inputs: string[];
        events: string[];
    };
    type AccordionProps = AccordionInputs & AccordionEvents<wijmo.nav.Accordion>;
    type AccordionRef = WjRef<wijmo.nav.Accordion>;
    /**
     * React component for the {@link wijmo.nav.Accordion} control.
     *
     * The <b>accordion</b> component may contain
     * a {@link wijmo.react.nav.AccordionPane} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.nav.Accordion} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const Accordion: WjForwardRefExoticComponent<AccordionProps>;
    type AccordionPaneInputs = BaseInputs & {
        isCollapsed?: boolean;
        isDisabled?: boolean;
        isVisible?: boolean;
        children?: any;
    };
    type AccordionPaneEvents<T> = {};
    const AccordionPaneMeta: {
        inputs: string[];
        events: any[];
    };
    type AccordionPaneProps = AccordionPaneInputs & AccordionPaneEvents<wijmo.nav.AccordionPane>;
    type AccordionPaneRef = WjRef<wijmo.nav.AccordionPane>;
    /**
     * React component for the {@link wijmo.nav.AccordionPane} class.
     *
     * The <b>accordion-pane</b> component should be contained in
     * a {@link wijmo.react.nav.Accordion} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.nav.AccordionPane} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const AccordionPane: WjForwardRefExoticComponent<AccordionPaneProps>;
}
declare module wijmo.react {
}
declare module wijmo.react {
    /**
     * Represents a cell template types enumeration.
     */
    export import CellTemplateType = GridCellTemplateType;
    type FlexGridInputs = ControlBaseInputs & {
        allowAddNew?: boolean;
        allowDelete?: boolean;
        allowDragging?: wijmo.grid.AllowDragging | string | boolean;
        allowMerging?: wijmo.grid.AllowMerging | string;
        allowPinning?: wijmo.grid.AllowPinning | string | boolean;
        allowResizing?: wijmo.grid.AllowResizing | string;
        allowSorting?: wijmo.grid.AllowSorting | string | boolean;
        alternatingRowStep?: number;
        anchorCursor?: boolean;
        ariaLabel?: string;
        autoClipboard?: boolean;
        autoGenerateColumns?: boolean;
        autoRowHeights?: boolean;
        autoScroll?: boolean;
        autoSearch?: boolean;
        autoSizeMode?: wijmo.grid.AutoSizeMode | string;
        bigCheckboxes?: boolean;
        caseSensitiveSearch?: boolean;
        cellFactory?: wijmo.grid.CellFactory;
        childItemsPath?: string | string[] | null;
        cloneFrozenCells?: boolean | null;
        columns?: any[];
        columnGroups?: any[];
        columnLayout?: string;
        commitEmptyEdits?: boolean;
        copyHeaders?: wijmo.grid.HeadersVisibility | string;
        deferResizing?: boolean;
        editColumnIndex?: number | null;
        errorTip?: wijmo.Tooltip | null;
        expandSelectionOnCopyPaste?: boolean;
        frozenCells?: wijmo.grid.IGridFreezeOptions;
        frozenColumns?: number;
        frozenRows?: number;
        groupHeaderFormat?: string | null;
        groupSummaryPosition?: wijmo.grid.GroupSummaryPosition | string;
        headersFocusability?: wijmo.grid.HeadersFocusability | string;
        headersVisibility?: wijmo.grid.HeadersVisibility | string;
        imeEnabled?: boolean;
        isReadOnly?: boolean;
        itemFormatter?: wijmo.grid.IItemFormatter;
        itemValidator?: wijmo.grid.IItemValidator;
        itemsSource?: any[] | wijmo.collections.ICollectionView;
        keyActionEnter?: wijmo.grid.KeyAction | string;
        keyActionTab?: wijmo.grid.KeyAction | string;
        lazyRender?: boolean;
        maxContent?: boolean;
        mergeManager?: wijmo.grid.MergeManager;
        newRowAtTop?: boolean;
        pasteEmptyCells?: boolean;
        preserveOutlineState?: boolean;
        preserveSelectedState?: boolean;
        preserveWhiteSpace?: boolean;
        quickAutoSize?: boolean | null;
        refreshOnEdit?: boolean;
        rowHeaderPath?: string;
        scrollPosition?: wijmo.Point;
        scrollSize?: wijmo.Size;
        selectedItems?: any[];
        selectedRanges?: wijmo.grid.CellRange[];
        selectedRows?: wijmo.grid.Row[];
        selection?: wijmo.grid.CellRange;
        selectionMode?: wijmo.grid.SelectionMode | string;
        showDropDown?: boolean;
        showErrors?: boolean;
        showGroups?: boolean;
        showMarquee?: boolean;
        showPlaceholders?: boolean;
        showSelectedHeaders?: wijmo.grid.HeadersVisibility | string;
        showSort?: boolean;
        skipMerged?: boolean;
        sortOrder?: wijmo.grid.SortOrder | string;
        sortRowIndex?: number | null;
        stickyHeaders?: boolean;
        treeIndent?: number;
        validateEdits?: boolean;
        virtualizationThreshold?: number | number[];
        noDataOverlayContent?: string;
    };
    type FlexGridEvents<T> = ControlBaseEvents<T> & {
        autoSizedColumn?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        autoSizedRow?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        autoSizingColumn?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        autoSizingRow?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        beginningEdit?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        cellEditEnded?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        cellEditEnding?: wijmo.IEventHandler<T, wijmo.grid.CellEditEndingEventArgs>;
        columnGroupCollapsedChanged?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        columnGroupCollapsedChanging?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        copied?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        copying?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        deletedRow?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        deletingRow?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        draggedColumn?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        draggedRow?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        draggingColumn?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        draggingColumnOver?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        draggingRow?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        draggingRowOver?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        formatItem?: wijmo.IEventHandler<T, wijmo.grid.FormatItemEventArgs>;
        groupCollapsedChanged?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        groupCollapsedChanging?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        itemsSourceChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        itemsSourceChanging?: wijmo.IEventHandler<T, wijmo.CancelEventArgs>;
        loadedRows?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        loadingRows?: wijmo.IEventHandler<T, wijmo.CancelEventArgs>;
        pasted?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        pastedCell?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        pasting?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        pastingCell?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        pinnedColumn?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        pinningColumn?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        prepareCellForEdit?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        resizedColumn?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        resizedRow?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        resizingColumn?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        resizingRow?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        rowAdded?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        rowEditEnded?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        rowEditEnding?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        rowEditStarted?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        rowEditStarting?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        scrollPositionChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        selectionChanged?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        selectionChanging?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        sortedColumn?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        sortingColumn?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        starSizedColumns?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        updatedLayout?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        updatedView?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        updatingLayout?: wijmo.IEventHandler<T, wijmo.CancelEventArgs>;
        updatingView?: wijmo.IEventHandler<T, wijmo.CancelEventArgs>;
    };
    const FlexGridMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexGridProps = FlexGridInputs & FlexGridEvents<wijmo.grid.FlexGrid>;
    type FlexGridRef = WjRef<wijmo.grid.FlexGrid>;
    /**
     * React component for the {@link wijmo.grid.FlexGrid} control.
     *
     * The <b>flex-grid</b> component may contain
     * the following child components:
     * {@link wijmo.react.grid.detail.FlexGridDetail}
     * , {@link wijmo.react.grid.filter.FlexGridFilter}
     * , {@link wijmo.react.grid.immutable.ImmutabilityProvider}
     * , {@link wijmo.react.grid.FlexGridColumn}
     * , {@link wijmo.react.grid.FlexGridColumnGroup}
     * and {@link wijmo.react.grid.FlexGridCellTemplate}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.grid.FlexGrid} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     *
     * The example below shows how to instantiate and initialize a
     * {@link wijmo.grid.FlexGrid} control in JSX:
     *
     * <pre>&lt;Wj.FlexGrid
     *   autoGenerateColumns={ false }
     *   columns={[
     *     { binding: 'name', header: 'Name' },
     *     { binding: 'sales', header: 'Sales', format: 'c0' },
     *     { binding: 'expenses', header: 'Expenses', format: 'c0' },
     *     { binding: 'active', header: 'Active' },
     *     { binding: 'date', header: 'Date' }
     *   ]}
     *   itemsSource={ this.state.data } /&gt;</pre>
     *
     * The code sets the <b>autoGenerateColumns</b> property to false, then
     * sets the <b>columns</b> property, and finally sets the <b>itemsSource</b>
     * property. This order is important, it prevents the grid from automatically
     * generating the columns.
     */
    const FlexGrid: WjForwardRefExoticComponent<FlexGridProps>;
    type RowColInputs = BaseInputs & {
        align?: string | null;
        allowDragging?: boolean;
        allowMerging?: boolean;
        allowResizing?: boolean;
        binding?: string | null;
        cssClass?: string | null;
        cssClassAll?: string | null;
        dataMap?: wijmo.grid.DataMap | string[] | null;
        dataMapEditor?: wijmo.grid.DataMapEditor | string;
        dataType?: wijmo.DataType | string | null;
        dropDownCssClass?: string | null;
        format?: string | null;
        inputType?: string | null;
        isContentHtml?: boolean;
        isReadOnly?: boolean;
        isRequired?: boolean | null;
        isSelected?: boolean;
        isVisible?: boolean;
        mask?: string | null;
        maxLength?: number | null;
        multiLine?: boolean;
        size?: number | null;
        sortMemberPath?: string | null;
        visible?: boolean;
        wordWrap?: boolean;
        placeholder?: string | null;
    };
    type RowColEvents<T> = {
        gridChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const RowColMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexGridColumnInputs = RowColInputs & {
        aggregate?: wijmo.Aggregate | string;
        allowSorting?: boolean;
        cellTemplate?: string | wijmo.grid.ICellTemplateFunction | null;
        describedById?: string | null;
        editor?: wijmo.Control | null;
        header?: string | null;
        maxWidth?: number | null;
        minWidth?: number | null;
        name?: string | null;
        quickAutoSize?: boolean | null;
        sortOrder?: wijmo.grid.SortOrder | string | null;
        width?: any | null;
        children?: any;
    };
    type FlexGridColumnEvents<T> = RowColEvents<T> & {};
    const FlexGridColumnMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexGridColumnProps = FlexGridColumnInputs & FlexGridColumnEvents<wijmo.grid.Column>;
    type FlexGridColumnRef = WjRef<wijmo.grid.Column>;
    /**
     * React component for the {@link wijmo.grid.Column} class.
     *
     * The <b>flex-grid-column</b> component should be contained in
     * a {@link wijmo.react.grid.FlexGrid} component.
     *
     * The <b>flex-grid-column</b> component may contain
     * a {@link wijmo.react.grid.FlexGridCellTemplate} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.grid.Column} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexGridColumn: WjForwardRefExoticComponent<FlexGridColumnProps>;
    type FlexGridColumnGroupInputs = FlexGridColumnInputs & {
        collapseTo?: string | string[];
        columns?: wijmo.grid.ColumnGroupCollection;
        height?: number;
        isCollapsed?: boolean;
    };
    type FlexGridColumnGroupEvents<T> = FlexGridColumnEvents<T> & {};
    const FlexGridColumnGroupMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexGridColumnGroupProps = FlexGridColumnGroupInputs & FlexGridColumnGroupEvents<wijmo.grid.ColumnGroup>;
    type FlexGridColumnGroupRef = WjRef<wijmo.grid.ColumnGroup>;
    /**
     * React component for the {@link wijmo.grid.ColumnGroup} class.
     *
     * The <b>flex-grid-column-group</b> component should be contained in
     * one of the following components:
     * {@link wijmo.react.grid.FlexGrid}
     *  or {@link wijmo.react.grid.FlexGridColumnGroup}.
     *
     * The <b>flex-grid-column-group</b> component may contain
     * the following child components:
     * {@link wijmo.react.grid.FlexGridColumnGroup}
     * and {@link wijmo.react.grid.FlexGridCellTemplate}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.grid.ColumnGroup} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexGridColumnGroup: WjForwardRefExoticComponent<FlexGridColumnGroupProps>;
    type FlexGridCellTemplateInputs = BaseInputs & {
        cellType?: CellTemplateType | string;
        template?: CellTemplateRender;
        autoSizeRows?: boolean;
    };
    type FlexGridCellTemplateEvents<T> = {};
    const FlexGridCellTemplateMeta: {
        inputs: string[];
        events: any[];
    };
    type FlexGridCellTemplateProps = FlexGridCellTemplateInputs & FlexGridCellTemplateEvents<ReactFlexGridCellTemplate>;
    type FlexGridCellTemplateRef = WjRef<ReactFlexGridCellTemplate>;
    /**
     * React component for the {@link FlexGrid} cell templates.
     *
     * The <b>FlexGridCellTemplate</b> component defines a template for a certain
     * cell type in {@link FlexGrid}. The template element must contain a <b>cellType</b> property that
     * specifies the {@link wijmo.react.grid.CellTemplateType}. Depending on the template's cell type,
     * the <b>FlexGridCellTemplate</b> element must be a child
     * of either {@link wijmo.react.grid.FlexGrid}
     * or {@link wijmo.react.grid.FlexGridColumn} components.
     *
     * Column-specific cell templates must be contained in <b>FlexGridColumn</b>
     * components, and cells that are not column-specific (like row header or top left cells)
     * must be contained in the <b>FlexGrid</b> component.
     *
     * The content of cells is defined using the <b>template</b> <i>render prop</i>, which receives
     * a render function that should return a virtual element tree representing the cell content.
     * The function has the <b>context</b> parameter where the data context of each certain cell is
     * passed. This is an object with the <b>col</b>, <b>row</b>, and <b>item</b> properties,
     * which refer to the {@link Column}, {@link Row}, and <b>Row.dataItem</b> objects pertaining to the cell.
     *
     * For cell types like <b>Group</b> and <b>CellEdit</b>, an additional <b>value</b>
     * context property containing an unformatted cell value is provided.
     *
     * For example, here is a
     * {@link FlexGrid} control with templates for row header cells and, regular
     * and column header cells of the Country column:
     *
     * ```html
     * <!-- component.html -->
     * <wjGrid.FlexGrid itemsSource={this.state.data}>
     *   <wjGrid.FlexGridCellTemplate
     *       cellType="RowHeader"
     *       template={ (context) => context.row.index + 1 } />
     *   <wjGrid.FlexGridCellTemplate
     *       cellType="RowHeaderEdit"
     *       template={ (context) => '...' } />
     *
     *   <wjGrid.FlexGridColumn header="Country" binding="country">
     *     <wjGrid.FlexGridCellTemplate
     *           cellType="ColumnHeader"
     *           template={ (context) => {
     *               return <React.Fragment>
     *                   <img src="resources/globe.png" />
     *                   {context.col.header}
     *               </React.Fragment>
     *               }
     *           }
     *      />
     *     <wjGrid.FlexGridCellTemplate
     *           cellType="Cell"
     *           template={ (context) => {
     *               return <React.Fragment>
     *                  <img src={`resources/${context.item.country}.png`} />
     *                  {context.item.country}
     *               </React.Fragment>
     *           } }
     *       />
     *   </wjGrid.FlexGridColumn>
     *   <wjGrid.FlexGridColumn header="Sales" binding="sales"></wjGrid.FlexGridColumn>
     * </wjGrid.FlexGrid>
     * ```
     *
     * The <b>FlexGridCellTemplate</b> directive supports the following properties:
     *
     * <dl class="dl-horizontal">
     *   <dt>cellType</dt>
     *   <dd>
     *     The <b>CellTemplateType</b> value defining the type of cell to which the template is applied.
     *   </dd>
     *   <dt>autoSizeRows</dt>
     *   <dd>
     *     Indicates whether the cell template will increase grid's default row height
     *     to accomodate cells content. Defaults to true.
     *   </dd>
     *   <dt>cellOverflow</dt>
     *   <dd>
     *     Defines the <b>style.overflow</b> property value for cells.
     *   </dd>
     *   <dt>forceFullEdit</dt>
     *   <dd>
     *     For cell edit templates, indicates whether cell editing forcibly starts in full edit mode,
     *     regardless of how the editing was initiated. In full edit mode pressing cursor keys don't finish editing.
     *     Defaults to true.
     *   </dd>
     * </dl>
     *
     * The <b>cellType</b> attribute takes any of the following enumerated values:
     *
     * <b>Cell</b>
     *
     * Defines a regular (data) cell template. Must be a child of the {@link wijmo.react.grid.FlexGridColumn} component.
     * For example, this cell template shows flags in the cells of Country column:
     *
     * ```html
     * <wjGrid.FlexGridColumn header="Country" binding="country">
     *   <wjGrid.FlexGridCellTemplate
     *       cellType="Cell"
     *       template={ (context) => {
     *           return <React.Fragment>
     *              <img src={`resources/${context.item.country}.png`} />
     *              {context.item.country}
     *           </React.Fragment>
     *       }
     *    }
     *   />
     * </wjGrid.FlexGridColumn>
     * ```
     *
     * If <b>Group</b> template is not provided for a hierarchical {@link FlexGrid} (that is, one with the <b>childItemsPath</b> property
     * specified), non-header cells in group rows of
     * this {@link Column} also use this template.
     *
     * <b>CellEdit</b>
     *
     * Defines a template for a cell in edit mode. Must be a child of the {@link wijmo.react.grid.FlexGridColumn} component.
     * This cell type has an additional <b>context.value</b> property. It contains the
     * original cell value before editing, and the updated value after editing.
     *
     * For example, here is a template that uses the Wijmo {@link InputNumber} control as an editor
     * for the "Sales" column:
     * ```html
     * <wjGrid.FlexGridColumn header="Sales" binding="sales">
     *   <wjGrid.FlexGridCellTemplate
     *       cellType="CellEdit"
     *       template={ (context) => {
     *            return <wjInput.InputNumber
     *                step={1}
     *                value={context.value}
     *                valueChanged={(inpNum: wjcInput.InputNumber) =>
     *                    context.value = inpNum.value
     *                } />
     *            }
     *       }
     *   />
     * </wjGrid.FlexGridColumn>
     * ```
     *
     * <b>ColumnHeader</b>
     *
     * Defines a template for a column header cell. Must be a child of the {@link wijmo.react.grid.FlexGridColumn} component.
     * For example, this template adds an image to the header of the "Country" column:
     *
     * ```html
     * <wjGrid.FlexGridColumn header="Country" binding="country">
     *   <wjGrid.FlexGridCellTemplate
     *         cellType="ColumnHeader"
     *         template={ (context) => {
     *             return <React.Fragment>
     *                 <img src="resources/globe.png" />
     *                 {context.col.header}
     *             </React.Fragment>
     *             }
     *         }
     *   />
     * </wjGrid.FlexGridColumn>
     * ```
     *
     * <b>RowHeader</b>
     *
     * Defines a template for a row header cell. Must be a child of the {@link wijmo.react.grid.FlexGrid} component.
     * For example, this template shows row indices in the row headers:
     *
     * ```html
     * <wjGrid.FlexGrid itemsSource={this.state.data}>
     *   <wjGrid.FlexGridCellTemplate
     *       cellType="RowHeader"
     *       template={ (context) => context.row.index + 1 } />
     * </wjGrid.FlexGrid>
     * ```
     *
     * Note that this template is applied to a row header cell, even if it is in a row that is
     * in edit mode. In order to provide an edit-mode version of a row header cell with alternate
     * content, define the <b>RowHeaderEdit</b> template.
     *
     * <b>RowHeaderEdit</b>
     *
     * Defines a template for a row header cell in edit mode. Must be a child of the
     * {@link wijmo.react.grid.FlexGrid} component. For example, this template shows dots in the header
     * of rows being edited:
     *
     * ```html
     * <wjGrid.FlexGrid itemsSource={this.state.data}>
     *   <wjGrid.FlexGridCellTemplate
     *       cellType="RowHeaderEdit"
     *       template={ (context) => '...' } />
     * </wjGrid.FlexGrid>
     * ```
     *
     * Use the following <b>RowHeaderEdit</b> template to add the standard edit-mode indicator to cells where
     * the <b>RowHeader</b> template applies:
     *
     * ```html
     * <wjGrid.FlexGrid itemsSource={this.state.data}>
     *   <wjGrid.FlexGridCellTemplate
     *       cellType="RowHeaderEdit"
     *       template={ (context) => '\u270e\ufe0e' } />
     * </wjGrid.FlexGrid>
     * ```
     *
     * <b>TopLeft</b>
     *
     * Defines a template for the top left cell. Must be a child of the {@link wijmo.react.grid.FlexGrid} component.
     * For example, this template shows a down/right glyph in the top-left cell of the grid:
     *
     * ```html
     * <wjGrid.FlexGrid itemsSource={this.state.data}>
     *   <wjGrid.FlexGridCellTemplate
     *       cellType="TopLeft"
     *       template={ (context) => {
     *           return <span class="wj-glyph-down-right"></span>
     *       } }
     *   />
     * </wjGrid.FlexGrid>
     * ```
     *
     * <b>GroupHeader</b>
     *
     * Defines a template for a group header cell in a {@link GroupRow}. Must be a child of
     * the {@link wijmo.react.grid.FlexGridColumn} component.
     *
     * The <b>context.row</b> property contains an instance of the <b>GroupRow</b> class. If the grouping comes
     * from {@link CollectionView}, the <b>context.item</b> property references the {@link CollectionViewGroup} object.
     *
     * For example, this template uses a checkbox element as an expand/collapse toggle:
     *
     * ```html
     * <wjGrid.FlexGridColumn header="Country" binding="country">
     *   <wjGrid.FlexGridCellTemplate
     *       cellType="GroupHeader"
     *       template={ (context) => {
     *          return <React.Fragment>
     *            <input type="checkbox"
     *                checked={context.row.isCollapsed}
     *                onChange={e =>
     *                    context.row.isCollapsed = e.target.checked as boolean
     *                } />
     *            {context.item.name} ({context.item.items.length} items)
     *          </React.Fragment>
     *          }
     *        }
     *   />
     * </wjGrid.FlexGridColumn>
     * ```
     *
     * <b>Group</b>
     *
     * Defines a template for a regular cell (not a group header) in a {@link GroupRow}. Must be a child of the
     * {@link wijmo.react.grid.FlexGridColumn} component. This cell type has an additional <b>context.value</b>
     * property. In cases where columns have the <b>aggregate</b> property specified, it contains the unformatted
     * aggregate value.
     *
     * For example, this template shows aggregate's value and kind for group row cells in the "Sales"
     * column:
     *
     * ```html
     * <wjGrid.FlexGridColumn header="Sales" binding="sales" aggregate="Avg">
     *   <wjGrid.FlexGridCellTemplate
     *       cellType="Group"
     *       template={ (context) => {
     *          return <React.Fragment>
     *            Average: {wjcCore.Globalize.formatNumber(context.value, 'N0')}
     *          </React.Fragment>
     *          }
     *        }
     *   />
     * </wjGrid.FlexGridColumn>
     * ```
     *
     * <b>ColumnFooter</b>
     *
     * Defines a template for a regular cell in a <b>columnFooters</b> panel. Must be a child of the
     * {@link wijmo.react.grid.FlexGridColumn} component. This cell type provides an additional <b>context.value</b>
     * property available for binding that contains an aggregated cell value.
     *
     * For example, this template shows aggregate's value and kind for a footer cell in the "Sales"
     * column:
     *
     * ```html
     * <wjGrid.FlexGridColumn header="Sales" binding="sales" aggregate="Avg">
     *   <wjGrid.FlexGridCellTemplate
     *       cellType="ColumnFooter"
     *       template={ (context) => {
     *          return <React.Fragment>
     *            Average: {wjcCore.Globalize.formatNumber(context.value, 'N0')}
     *          </React.Fragment>
     *          }
     *        }
     *   />
     * </wjGrid.FlexGridColumn>
     * ```
     *
     * <b>BottomLeft</b>
     *
     * Defines a template for the bottom left cells (at the intersection of the row header and column footer cells).
     * Must be a child of the {@link wijmo.react.grid.FlexGrid} component.
     * For example, this template shows a sigma glyph in the bottom-left cell of the grid:
     *
     * ```html
     * <wjGrid.FlexGrid itemsSource={this.state.data}>
     *   <wjGrid.FlexGridCellTemplate
     *       cellType="BottomLeft"
     *       template={(context) => <span>&#931;</span>} />
     * </wjGrid.FlexGrid>
     * ```
     *
     * <b>NewCellTemplate</b>
     *
     * Defines a cell in a new row template. Must be a child of the {@link wijmo.react.grid.FlexGridColumn} component.
     * Note that the <b>context.item</b> property is undefined for this type of a cell.
     * For example, this cell template shows a placeholder in the Date column's cell in the "new row" item:
     *
     * ```html
     * <wjGrid.FlexGridColumn header="Date" binding="date">
     *   <wjGrid.FlexGridCellTemplate
     *       cellType="NewCellTemplate"
     *       template={ (context) => 'Enter a date here' } />
     * </wjGrid.FlexGridColumn>
     * ```
     */
    const FlexGridCellTemplate: WjForwardRefExoticComponent<FlexGridCellTemplateProps>;
    class ReactFlexGridCellTemplate {
        cellType: GridCellTemplateType;
        template: any;
        lastTempContextProp: any;
        parent: any;
        autoSizeRows: boolean;
        constructor(parent: any, props: any);
        initialize(options: any): void;
        removeBinding(): void;
        dispose(): void;
    }
    interface ICellTemplateInfoReact extends ICellTemplateInfo {
        template: CellTemplateRender;
    }
    interface ICellRenderingInfoReact extends ICellRenderingInfo {
        templateContext: ICellTemplateInfoReact;
    }
    class DirectiveCellFactory extends DirectiveCellFactoryBase {
        private readonly _renderedCells;
        constructor(grid: wijmo.grid.FlexGrid);
        protected shouldInstantiate(cellInfo: ICellRenderingInfo): boolean;
        protected renderTemplate(cellInfo: ICellRenderingInfoReact, initNew: boolean): void;
        protected flushPendingUpdates(): void;
        protected applyImmediately(cellInfo: ICellRenderingInfo): void;
        protected flushPendingEvents(control: wijmo.Control): void;
        protected getEditorFocusFlag(): boolean;
        protected setEditorFocusFlag(value: boolean): void;
        protected disposeTemplate(cell: HTMLElement, templateCache: ICellTemplateCache, templateContext: ICellTemplateInfoReact): void;
        protected clearCell(cell: HTMLElement): void;
        protected canRender(tplCtx: any): boolean;
        private _renderCell;
        private _addRenderedCell;
        private _removeRenderedCell;
        private _reRenderCells;
        protected checkHeight(cellInfo: ICellRenderingInfo): void;
    }
    interface ICellTemplateContext {
        row: wijmo.grid.Row;
        col: wijmo.grid.Column;
        item: any;
        value: any;
        values: any;
    }
    type CellTemplateRender = (context: ICellTemplateContext) => any;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type FlexGridDetailInputs = BaseInputs & {
        detailVisibilityMode?: wijmo.grid.detail.DetailVisibilityMode | string;
        isAnimated?: boolean;
        keyActionEnter?: wijmo.grid.detail.KeyAction | string;
        maxHeight?: number | null;
        rowHasDetail?: wijmo.grid.detail.IRowHasDetail;
        template?: any;
    };
    type FlexGridDetailEvents<T> = {};
    const FlexGridDetailMeta: {
        inputs: string[];
        events: any[];
    };
    type FlexGridDetailProps = FlexGridDetailInputs & FlexGridDetailEvents<wijmo.grid.detail.FlexGridDetailProvider>;
    type FlexGridDetailRef = WjRef<DirectiveFlexGridDetail>;
    /**
     * React component for the {@link wijmo.grid.detail.FlexGridDetailProvider} class.
     *
     * The <b>flex-grid-detail</b> component should be contained in
     * a {@link wijmo.react.grid.FlexGrid} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.grid.detail.FlexGridDetailProvider} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     *
     * The component includes a <b>template</b> property which is used to define template for detail row.
     * The template is a function with single argument. The argument is a plain object with keys of
     * <b>row</b> (the row to which detail row belongs),
     * <b>item</b> (item data related to the row) and
     * <b>provider</b> (FlexGrid control, owner of the row).
     */
    const FlexGridDetail: WjForwardRefExoticComponent<FlexGridDetailProps>;
    class DirectiveFlexGridDetail extends wijmo.grid.detail.FlexGridDetailProvider {
        _templateFn: any;
        renderedCellsCache: any[];
        template: any;
        constructor(grid: any, options: any);
        initialize(props: any): void;
        updateTemplate(): void;
        _createDetailCellFn: (row: any) => HTMLDivElement;
        _disposeDetailCellFn: (row: any) => void;
    }
}
declare module wijmo.react {
}
declare module wijmo.react {
    type FlexGridFilterInputs = BaseInputs & {
        defaultFilterType?: wijmo.grid.filter.FilterType | string;
        exclusiveValueSearch?: boolean;
        filterColumns?: string[];
        filterDefinition?: string;
        reApplyFilterOnUpdate?: boolean;
        showFilterIcons?: boolean;
        showSortButtons?: boolean;
        initialized?: any;
        showIncludeSelection?: boolean;
    };
    type FlexGridFilterEvents<T> = {
        editingFilter?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        exclusiveValueSearchChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        filterApplied?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        filterChanged?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
        filterChanging?: wijmo.IEventHandler<T, wijmo.grid.CellRangeEventArgs>;
    };
    const FlexGridFilterMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexGridFilterProps = FlexGridFilterInputs & FlexGridFilterEvents<wijmo.grid.filter.FlexGridFilter>;
    type FlexGridFilterRef = WjRef<wijmo.grid.filter.FlexGridFilter>;
    /**
     * React component for the {@link wijmo.grid.filter.FlexGridFilter} class.
     *
     * The <b>flex-grid-filter</b> component should be contained in
     * a {@link wijmo.react.grid.FlexGrid} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.grid.filter.FlexGridFilter} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexGridFilter: WjForwardRefExoticComponent<FlexGridFilterProps>;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type GroupPanelInputs = ControlBaseInputs & {
        filter?: wijmo.grid.filter.FlexGridFilter;
        grid?: wijmo.grid.FlexGrid;
        groupDescriptionCreator?: wijmo.grid.grouppanel.IGroupDescriptionCreator;
        hideGroupedColumns?: boolean;
        maxGroups?: number;
        placeholder?: string | null;
        showDragGlyphs?: boolean;
        ariaLabel?: string;
    };
    type GroupPanelEvents<T> = ControlBaseEvents<T> & {};
    const GroupPanelMeta: {
        inputs: string[];
        events: string[];
    };
    type GroupPanelProps = GroupPanelInputs & GroupPanelEvents<wijmo.grid.grouppanel.GroupPanel>;
    type GroupPanelRef = WjRef<wijmo.grid.grouppanel.GroupPanel>;
    /**
     * React component for the {@link wijmo.grid.grouppanel.GroupPanel} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.grid.grouppanel.GroupPanel} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const GroupPanel: WjForwardRefExoticComponent<GroupPanelProps>;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type ImmutabilityProviderInputs = BaseInputs & {
        itemsSource?: any;
    };
    type ImmutabilityProviderEvents<T> = {
        cloningItem?: wijmo.IEventHandler<T, wijmo.grid.immutable.CloningItemEventArgs>;
        dataChanged?: wijmo.IEventHandler<T, wijmo.grid.immutable.DataChangeEventArgs>;
    };
    const ImmutabilityProviderMeta: {
        inputs: string[];
        events: string[];
    };
    type ImmutabilityProviderProps = ImmutabilityProviderInputs & ImmutabilityProviderEvents<wijmo.grid.immutable.ImmutabilityProvider>;
    type ImmutabilityProviderRef = WjRef<wijmo.grid.immutable.ImmutabilityProvider>;
    /**
     * React component that represents a {@link wijmo.grid.immutable.ImmutabilityProvider} in a {@link wijmo.react.grid.FlexGrid}.
     *
     * The {@link wijmo.react.grid.immutable.ImmutabilityProvider} component,
     * being added to a {@link wijmo.react.grid.FlexGrid} component,
     * allows the latter to perform data edits without mutating the underlying
     * data. Instead, this class provides a data change event, which can be used to dispatch
     * change actions to the global _Store_, such as a
     * <a href="https://redux.js.org/" target="_blank">Redux</a> _Store_.
     *
     * The controlled **FlexGrid** control should not specify its **itemsSource**. Instead, the
     * **itemsSource** property of this class instance should be assigned with the
     * immutable array from the _Store_, which grid will display and edit.
     *
     * When a user edits data via the grid,
     * the {@link wijmo.grid.immutable.ImmutabilityProvider.dataChanged} event is triggered,
     * bringing all the necessary information to you about the change (which item is affected,
     * if item was changed or added or deleted, and so on). This event should be used to dispatch
     * corresponding data change actions to the _Store_.
     *
     * Note that **FlexGrid** edits data on a row level basis, which means that you can change multiple
     * cell values in the same row, and only after you move focus out of the row, all the changes
     * to the row will be applied simultaneously. Or you can press the _Cancel_ key to cancel all
     * the changes in the row. The same is true for adding a row into the datagrid.
     *
     * Note also that some changes like pasting a text into the datagrid, or deleting rows,
     * can affect multiple rows. In this case **ImmutabilityProvider** will trigger
     * the {@link wijmo.grid.immutable.ImmutabilityProvider.dataChanged} event
     * multiple times, separately for each affected row. This simplifies data change processing
     * in the _Store_ reducers.
     *
     * This example demonstrates a fully editable **FlexGrid** component, with an associated
     * **ImmutabilityProvider** component bound to an array from the _Redux Store_. The dataChanged
     * event handler dispatches corresponding data change actions to the _Store_.
     * The example assumes that _Redux Store_ data and action creator functions are bound
     * to the presentation component as properties, using the _react-redux_ _connect_ method.
     * ```typescript
     * import { DataChangeEventArgs, DataChangeAction } from '@mescius/wijmo.grid.immutable';
     * import { ImmutabilityProvider } from '@mescius/wijmo.react.grid.immutable';
     * import { FlexGrid } from '@mescius/wijmo.react.grid';
     *
     * export class GridView extends React.Component<any, any> {
     *   render() {
     *     return <FlexGrid allowAddNew allowDelete>
     *        <ImmutabilityProvider
     *           itemsSource={this.props.items}
     *           dataChanged={this.onGridDataChanged} />
     *     </FlexGrid>
     *   }
     *   onGridDataChanged(s: ImmutabilityProvider, e: DataChangeEventArgs) {
     *       switch (e.action) {
     *           case DataChangeAction.Add:
     *               this.props.addItemAction(e.newItem);
     *               break;
     *           case DataChangeAction.Remove:
     *               this.props.removeItemAction(e.newItem, e.itemIndex);
     *               break;
     *           case DataChangeAction.Change:
     *               this.props.changeItemAction(e.newItem, e.itemIndex);
     *               break;
     *       }
     *   }
     * }
     * ```
     */
    const ImmutabilityProvider: WjForwardRefExoticComponent<ImmutabilityProviderProps>;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type MultiRowInputs = FlexGridInputs & {
        centerHeadersVertically?: boolean;
        collapsedHeaders?: boolean | null;
        headerLayoutDefinition?: any[] | null;
        layoutDefinition?: any[];
        multiRowGroupHeaders?: boolean;
        recordViewRange?: wijmo.grid.CellRange;
        showHeaderCollapseButton?: boolean;
    };
    type MultiRowEvents<T> = FlexGridEvents<T> & {
        collapsedHeadersChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        collapsedHeadersChanging?: wijmo.IEventHandler<T, wijmo.CancelEventArgs>;
    };
    const MultiRowMeta: {
        inputs: string[];
        events: string[];
    };
    type MultiRowProps = MultiRowInputs & MultiRowEvents<wijmo.grid.multirow.MultiRow>;
    type MultiRowRef = WjRef<wijmo.grid.multirow.MultiRow>;
    /**
     * React component for the {@link wijmo.grid.multirow.MultiRow} control.
     *
     * The <b>multi-row</b> component may contain
     * the following child components:
     * {@link wijmo.react.grid.multirow.MultiRowCellGroup}
     * and {@link wijmo.react.grid.multirow.MultiRowCellTemplate}.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.grid.multirow.MultiRow} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const MultiRow: WjForwardRefExoticComponent<MultiRowProps>;
    type MultiRowCellInputs = FlexGridColumnInputs & {
        col?: number;
        colspan?: number;
        row?: number;
        rowspan?: number;
        children?: any;
    };
    type MultiRowCellEvents<T> = FlexGridColumnEvents<T> & {};
    const MultiRowCellMeta: {
        inputs: string[];
        events: string[];
    };
    type MultiRowCellProps = MultiRowCellInputs & MultiRowCellEvents<wijmo.grid.multirow.MultiRowCell>;
    type MultiRowCellRef = WjRef<wijmo.grid.multirow.MultiRowCell>;
    /**
     * React component for the {@link wijmo.grid.multirow.MultiRowCell} class.
     *
     * The <b>multi-row-cell</b> component should be contained in
     * a {@link wijmo.react.grid.multirow.MultiRowCellGroup} component.
     *
     * The <b>multi-row-cell</b> component may contain
     * a {@link wijmo.react.grid.multirow.MultiRowCellTemplate} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.grid.multirow.MultiRowCell} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const MultiRowCell: WjForwardRefExoticComponent<MultiRowCellProps>;
    type MultiRowCellGroupInputs = MultiRowCellInputs & {};
    type MultiRowCellGroupEvents<T> = MultiRowCellEvents<T> & {};
    const MultiRowCellGroupMeta: {
        inputs: string[];
        events: string[];
    };
    type MultiRowCellGroupProps = MultiRowCellGroupInputs & MultiRowCellGroupEvents<wijmo.grid.multirow.MultiRowCellGroup>;
    type MultiRowCellGroupRef = WjRef<wijmo.grid.multirow.MultiRowCellGroup>;
    /**
     * React component for the {@link wijmo.grid.multirow.MultiRowCellGroup} class.
     *
     * The <b>multi-row-cell-group</b> component should be contained in
     * a {@link wijmo.react.grid.multirow.MultiRow} component.
     *
     * The <b>multi-row-cell-group</b> component may contain
     * a {@link wijmo.react.grid.multirow.MultiRowCell} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.grid.multirow.MultiRowCellGroup} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const MultiRowCellGroup: WjForwardRefExoticComponent<MultiRowCellGroupProps>;
    type MultiRowCellTemplateInputs = FlexGridCellTemplateInputs & {
        template?: MultiRowCellTemplateRender;
    };
    type MultiRowCellTemplateEvents<T> = FlexGridCellTemplateEvents<T> & {};
    const MultiRowCellTemplateMeta: {
        inputs: string[];
        events: any[];
    };
    type MultiRowCellTemplateProps = MultiRowCellTemplateInputs & MultiRowCellTemplateEvents<ReactMultiRowCellTemplate>;
    type MultiRowCellTemplateRef = WjRef<ReactMultiRowCellTemplate>;
    /**
     * React component for the {@link MultiRow} cell templates.
     *
     * The <b>MultiRowCellTemplate</b> component defines a template for a certain
     * cell type in {@link MultiRow}. The template element must contain a <b>cellType</b> property that
     * specifies the {@link wijmo.react.grid.CellTemplateType}. Depending on the template's cell type,
     * the <b>MultiRowCellTemplate</b> element must be a child
     * of either {@link wijmo.react.grid.multirow.MultiRow}
     * or {@link wijmo.react.grid.multirow.MultiRowCell} components.
     *
     * Column-specific cell templates must be contained in <b>MultiRowCell</b>
     * components, and cells that are not column-specific (like row header or top left cells)
     * must be contained in the <b>MultiRow</b> component.
     *
     * The content of cells is defined using the <b>template</b> <i>render prop</i>, which receives
     * a render function that should return a virtual element tree representing the cell content.
     * The function has the <b>context</b> parameter where the data context of each certain cell is
     * passed. This is an object with the <b>col</b>, <b>row</b>, and <b>item</b> properties,
     * which refer to the {@link MultiRowCell}, {@link Row}, and <b>Row.dataItem</b> objects pertaining to the cell.
     *
     * For cell types like <b>Group</b> and <b>CellEdit</b>, an additional <b>value</b>
     * context property containing an unformatted cell value is provided.
     *
     * For example, here is a
     * {@link MultiRow} control with templates for row header cells and, regular
     * and column header cells of the Country column:
     *
     * ```html
     * <!-- component.html -->
     * <MultiRow itemsSource={this.state.data}>
     *   <MultiRowCellTemplate
     *       cellType="RowHeader"
     *       template={ (context) => context.row.index + 1 } />
     *   <MultiRowCellTemplate
     *       cellType="RowHeaderEdit"
     *       template={ (context) => '...' } />
     *
     *   <MultiRowCellGroup header="Statistics">
     *      <MultiRowCell header="Country" binding="country">
     *         <MultiRowCellTemplate
     *               cellType="ColumnHeader"
     *               template={ (context) => {
     *                   return <React.Fragment>
     *                       <img src="resources/globe.png" />
     *                       {context.col.header}
     *                   </React.Fragment>
     *                   }
     *              }
     *         />
     *         <MultiRowCellTemplate
     *               cellType="Cell"
     *               template={ (context) => {
     *                   return <React.Fragment>
     *                       <img src={`resources/${context.item.country}.png`} />
     *                       {context.item.country}
     *                   </React.Fragment>
     *               } }
     *       />
     *      </MultiRowCell>
     *      <MultiRowCell header="Sales" binding="sales"></MultiRowCell>
     *   </MultiRowCellGroup>
     * </MultiRow>
     * ```
     *
     * The <b>MultiRowCellTemplate</b> directive supports the following properties:
     *
     * <dl class="dl-horizontal">
     *   <dt>cellType</dt>
     *   <dd>
     *     The <b>CellTemplateType</b> value defining the type of cell to which the template is applied.
     *   </dd>
     *   <dt>autoSizeRows</dt>
     *   <dd>
     *     Indicates whether the cell template will increase grid's default row height
     *     to accomodate cells content. Defaults to true.
     *   </dd>
     *   <dt>cellOverflow</dt>
     *   <dd>
     *     Defines the <b>style.overflow</b> property value for cells.
     *   </dd>
     *   <dt>forceFullEdit</dt>
     *   <dd>
     *     For cell edit templates, indicates whether cell editing forcibly starts in full edit mode,
     *     regardless of how the editing was initiated. In full edit mode pressing cursor keys don't finish editing.
     *     Defaults to true.
     *   </dd>
     * </dl>
     *
     * The <b>cellType</b> attribute takes any of the following enumerated values:
     *
     * <b>Cell</b>
     *
     * Defines a regular (data) cell template. Must be a child of the {@link wijmo.react.grid.multirow.MultiRowCell} component.
     * For example, this cell template shows flags in the cells of Country column:
     *
     * ```html
     * <MultiRowCell header="Country" binding="country">
     *   <MultiRowCellTemplate
     *       cellType="Cell"
     *       template={ (context) => {
     *           return <React.Fragment>
     *              <img src={`resources/${context.item.country}.png`} />
     *              {context.item.country}
     *           </React.Fragment>
     *       }
     *    }
     *   />
     * </MultiRowCell>
     * ```
     *
     * <b>CellEdit</b>
     *
     * Defines a template for a cell in edit mode. Must be a child of the {@link wijmo.react.grid.multirow.MultiRowCell} component.
     * This cell type has an additional <b>context.value</b> property. It contains the
     * original cell value before editing, and the updated value after editing.
     *
     * For example, here is a template that uses the Wijmo {@link InputNumber} control as an editor
     * for the "Sales" column:
     * ```html
     * <MultiRowCell header="Sales" binding="sales">
     *   <MultiRowCellTemplate
     *       cellType="CellEdit"
     *       template={ (context) => {
     *            return <wjInput.InputNumber
     *                step={1}
     *                value={context.value}
     *                valueChanged={(inpNum: wjcInput.InputNumber) =>
     *                    context.value = inpNum.value
     *                } />
     *            }
     *       }
     *   />
     * </MultiRowCell>
     * ```
     *
     * <b>ColumnHeader</b>
     *
     * Defines a template for a column header cell. Must be a child of the {@link wijmo.react.grid.multirow.MultiRowCell} component.
     * For example, this template adds an image to the header of the "Country" column:
     *
     * ```html
     * <MultiRowCell header="Country" binding="country">
     *   <MultiRowCellTemplate
     *         cellType="ColumnHeader"
     *         template={ (context) => {
     *             return <React.Fragment>
     *                 <img src="resources/globe.png" />
     *                 {context.col.header}
     *             </React.Fragment>
     *             }
     *         }
     *   />
     * </MultiRowCell>
     * ```
     *
     * <b>RowHeader</b>
     *
     * Defines a template for a row header cell. Must be a child of the {@link wijmo.react.grid.multirow.MultiRow} component.
     * For example, this template shows row indices in the row headers:
     *
     * ```html
     * <MultiRow itemsSource={this.state.data}>
     *   <MultiRowCellTemplate
     *       cellType="RowHeader"
     *       template={ (context) => context.row.index / context.row.grid.rowsPerItem + 1 } />
     * </MultiRow>
     * ```
     *
     * Note that this template is applied to a row header cell, even if it is in a row that is
     * in edit mode. In order to provide an edit-mode version of a row header cell with alternate
     * content, define the <b>RowHeaderEdit</b> template.
     *
     * <b>RowHeaderEdit</b>
     *
     * Defines a template for a row header cell in edit mode. Must be a child of the
     * {@link wijmo.react.grid.multirow.MultiRow} component. For example, this template shows dots in the header
     * of rows being edited:
     *
     * ```html
     * <MultiRow itemsSource={this.state.data}>
     *   <MultiRowCellTemplate
     *       cellType="RowHeaderEdit"
     *       template={ (context) => '...' } />
     * </MultiRow>
     * ```
     *
     * Use the following <b>RowHeaderEdit</b> template to add the standard edit-mode indicator to cells where
     * the <b>RowHeader</b> template applies:
     *
     * ```html
     * <MultiRow itemsSource={this.state.data}>
     *   <MultiRowCellTemplate
     *       cellType="RowHeaderEdit"
     *       template={ (context) => '\u270e\ufe0e' } />
     * </MultiRow>
     * ```
     *
     * <b>TopLeft</b>
     *
     * Defines a template for the top left cell. Must be a child of the {@link wijmo.react.grid.multirow.MultiRow} component.
     * For example, this template shows a down/right glyph in the top-left cell of the grid:
     *
     * ```html
     * <MultiRow itemsSource={this.state.data}>
     *   <MultiRowCellTemplate
     *       cellType="TopLeft"
     *       template={ (context) => {
     *           return <span class="wj-glyph-down-right"></span>
     *       } }
     *   />
     * </MultiRow>
     * ```
     *
     * <b>GroupHeader</b>
     *
     * Defines a template for a group header cell in a {@link GroupRow}. Must be a child of
     * the {@link wijmo.react.grid.multirow.MultiRowCell} component.
     *
     * The <b>context.row</b> property contains an instance of the <b>GroupRow</b> class. If the grouping comes
     * from {@link CollectionView}, the <b>context.item</b> property references the {@link CollectionViewGroup} object.
     *
     * For example, this template uses a checkbox element as an expand/collapse toggle:
     *
     * ```html
     * <MultiRowCell header="Country" binding="country">
     *   <MultiRowCellTemplate
     *       cellType="GroupHeader"
     *       template={ (context) => {
     *          return <React.Fragment>
     *            <input type="checkbox"
     *                checked={context.row.isCollapsed}
     *                onChange={e =>
     *                    context.row.isCollapsed = e.target.checked as boolean
     *                } />
     *            {context.item.name} ({context.item.items.length} items)
     *          </React.Fragment>
     *          }
     *        }
     *   />
     * </MultiRowCell>
     * ```
     *
     * <b>Group</b>
     *
     * Defines a template for a regular cell (not a group header) in a {@link GroupRow}. Must be a child of the
     * {@link wijmo.react.grid.multirow.MultiRowCell} component. This cell type has an additional <b>context.value</b>
     * property. In cases where columns have the <b>aggregate</b> property specified, it contains the unformatted
     * aggregate value.
     *
     * For example, this template shows aggregate's value and kind for group row cells in the "Sales"
     * column:
     *
     * ```html
     * <MultiRowCell header="Sales" binding="sales" aggregate="Avg">
     *   <MultiRowCellTemplate
     *       cellType="Group"
     *       template={ (context) => {
     *          return <React.Fragment>
     *            Average: {wjcCore.Globalize.formatNumber(context.value, 'N0')}
     *          </React.Fragment>
     *          }
     *        }
     *   />
     * </MultiRowCell>
     * ```
     *
     * <b>NewCellTemplate</b>
     *
     * Defines a cell in a new row template. Must be a child of the {@link wijmo.react.grid.multirow.MultiRowCell} component.
     * Note that the <b>context.item</b> property is undefined for this type of a cell.
     * For example, this cell template shows a placeholder in the Date column's cell in the "new row" item:
     *
     * ```html
     * <MultiRowCell header="Date" binding="date">
     *   <MultiRowCellTemplate
     *       cellType="NewCellTemplate"
     *       template={ (context) => 'Enter a date here' } />
     * </MultiRowCell>
     * ```
     */
    const MultiRowCellTemplate: WjForwardRefExoticComponent<MultiRowCellTemplateProps>;
    class ReactMultiRowCellTemplate extends ReactFlexGridCellTemplate {
    }
    interface IMultiRowCellTemplateContext extends ICellTemplateContext {
        col: wijmo.grid.multirow.MultiRowCell;
        row: wijmo.grid.multirow._MultiRow | wijmo.grid.multirow._MultiGroupRow;
    }
    type MultiRowCellTemplateRender = (context: IMultiRowCellTemplateContext) => any;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type FlexGridSearchInputs = ControlBaseInputs & {
        cssMatch?: string;
        delay?: number;
        grid?: wijmo.grid.FlexGrid;
        placeholder?: string;
        searchAllColumns?: boolean;
        text?: string;
    };
    type FlexGridSearchEvents<T> = ControlBaseEvents<T> & {};
    const FlexGridSearchMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexGridSearchProps = FlexGridSearchInputs & FlexGridSearchEvents<wijmo.grid.search.FlexGridSearch>;
    type FlexGridSearchRef = WjRef<wijmo.grid.search.FlexGridSearch>;
    /**
     * React component for the {@link wijmo.grid.search.FlexGridSearch} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.grid.search.FlexGridSearch} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexGridSearch: WjForwardRefExoticComponent<FlexGridSearchProps>;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type TransposedGridInputs = FlexGridInputs & {
        autoGenerateRows?: boolean;
        rowGroups?: any[];
    };
    type TransposedGridEvents<T> = FlexGridEvents<T> & {};
    const TransposedGridMeta: {
        inputs: string[];
        events: string[];
    };
    type TransposedGridProps = TransposedGridInputs & TransposedGridEvents<wijmo.grid.transposed.TransposedGrid>;
    type TransposedGridRef = WjRef<wijmo.grid.transposed.TransposedGrid>;
    /**
     * React component for the {@link wijmo.grid.transposed.TransposedGrid} control.
     *
     * The <b>transposed-grid</b> component may contain
     * a {@link wijmo.react.grid.transposed.TransposedGridRow} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.grid.transposed.TransposedGrid} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const TransposedGrid: WjForwardRefExoticComponent<TransposedGridProps>;
    type TransposedGridRowInputs = FlexGridColumnInputs & {
        height?: number | null;
    };
    type TransposedGridRowEvents<T> = FlexGridColumnEvents<T> & {};
    const TransposedGridRowMeta: {
        inputs: string[];
        events: string[];
    };
    type TransposedGridRowProps = TransposedGridRowInputs & TransposedGridRowEvents<wijmo.grid.transposed.TransposedGridRow>;
    type TransposedGridRowRef = WjRef<wijmo.grid.transposed.TransposedGridRow>;
    /**
     * React component for the {@link wijmo.grid.transposed.TransposedGridRow} class.
     *
     * The <b>transposed-grid-row</b> component should be contained in
     * a {@link wijmo.react.grid.transposed.TransposedGrid} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.grid.transposed.TransposedGridRow} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const TransposedGridRow: WjForwardRefExoticComponent<TransposedGridRowProps>;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type TransposedMultiRowInputs = FlexGridInputs & {
        layoutDefinition?: any[];
    };
    type TransposedMultiRowEvents<T> = FlexGridEvents<T> & {};
    const TransposedMultiRowMeta: {
        inputs: string[];
        events: string[];
    };
    type TransposedMultiRowProps = TransposedMultiRowInputs & TransposedMultiRowEvents<wijmo.grid.transposedmultirow.TransposedMultiRow>;
    type TransposedMultiRowRef = WjRef<wijmo.grid.transposedmultirow.TransposedMultiRow>;
    /**
     * React component for the {@link wijmo.grid.transposedmultirow.TransposedMultiRow} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.grid.transposedmultirow.TransposedMultiRow} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const TransposedMultiRow: WjForwardRefExoticComponent<TransposedMultiRowProps>;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type FlexSheetInputs = FlexGridInputs & {
        allowAutoFill?: boolean;
        calculationPrecision?: number;
        enableDragDrop?: boolean;
        enableFormulas?: boolean;
        isTabHolderVisible?: boolean;
        selectedSheetIndex?: number;
        showFilterIcons?: boolean;
    };
    type FlexSheetEvents<T> = FlexGridEvents<T> & {
        autoFilled?: wijmo.IEventHandler<T, wijmo.grid.sheet.AutoFilledEventArgs>;
        autoFilling?: wijmo.IEventHandler<T, wijmo.grid.sheet.AutoFillingEventArgs>;
        beginDroppingRowColumn?: wijmo.IEventHandler<T, wijmo.grid.sheet.DroppingRowColumnEventArgs>;
        columnChanged?: wijmo.IEventHandler<T, wijmo.grid.sheet.RowColumnChangedEventArgs>;
        draggingRowColumn?: wijmo.IEventHandler<T, wijmo.grid.sheet.DraggingRowColumnEventArgs>;
        droppingRowColumn?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        endDroppingRowColumn?: wijmo.IEventHandler<T, wijmo.CancelEventArgs>;
        loaded?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        prepareChangingColumn?: wijmo.IEventHandler<T, wijmo.grid.sheet.RowColumnChangedEventArgs>;
        prepareChangingRow?: wijmo.IEventHandler<T, wijmo.grid.sheet.RowColumnChangedEventArgs>;
        rowChanged?: wijmo.IEventHandler<T, wijmo.grid.sheet.RowColumnChangedEventArgs>;
        selectedSheetChanged?: wijmo.IEventHandler<T, wijmo.PropertyChangedEventArgs>;
        sheetCleared?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        unknownFunction?: wijmo.IEventHandler<T, wijmo.grid.sheet.UnknownFunctionEventArgs>;
    };
    const FlexSheetMeta: {
        inputs: string[];
        events: string[];
    };
    type FlexSheetProps = FlexSheetInputs & FlexSheetEvents<wijmo.grid.sheet.FlexSheet>;
    type FlexSheetRef = WjRef<wijmo.grid.sheet.FlexSheet>;
    /**
     * React component for the {@link wijmo.grid.sheet.FlexSheet} control.
     *
     * The <b>flex-sheet</b> component may contain
     * a {@link wijmo.react.grid.sheet.Sheet} child component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.grid.sheet.FlexSheet} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const FlexSheet: WjForwardRefExoticComponent<FlexSheetProps>;
    type SheetInputs = BaseInputs & {
        columnCount?: number;
        filterSetting?: wijmo.grid.sheet.IFilterSetting;
        itemsSource?: any;
        name?: string;
        rowCount?: number;
        visible?: boolean;
    };
    type SheetEvents<T> = {
        nameChanged?: wijmo.IEventHandler<T, wijmo.PropertyChangedEventArgs>;
        visibleChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const SheetMeta: {
        inputs: string[];
        events: string[];
    };
    type SheetProps = SheetInputs & SheetEvents<wijmo.grid.sheet.Sheet>;
    type SheetRef = WjRef<wijmo.grid.sheet.Sheet>;
    /**
     * React component for the {@link wijmo.grid.sheet.Sheet} class.
     *
     * The <b>sheet</b> component should be contained in
     * a {@link wijmo.react.grid.sheet.FlexSheet} component.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.grid.sheet.Sheet} class it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const Sheet: WjForwardRefExoticComponent<SheetProps>;
}
declare module wijmo.react {
}
declare module wijmo.react {
    type PivotGridInputs = Overwrite<FlexGridInputs, {
        itemsSource?: any[] | wijmo.collections.ICollectionView | wijmo.olap.PivotEngine;
        centerHeadersVertically?: boolean;
        collapsibleSubtotals?: boolean;
        customContextMenu?: boolean;
        outlineMode?: boolean;
        showColumnFieldHeaders?: boolean;
        showDetailOnDoubleClick?: boolean;
        showRowFieldHeaders?: boolean;
        showRowFieldSort?: boolean;
        showValueFieldHeaders?: boolean;
    }>;
    type PivotGridEvents<T> = FlexGridEvents<T> & {};
    const PivotGridMeta: {
        inputs: string[];
        events: string[];
    };
    type PivotGridProps = PivotGridInputs & PivotGridEvents<wijmo.olap.PivotGrid>;
    type PivotGridRef = WjRef<wijmo.olap.PivotGrid>;
    /**
     * React component for the {@link wijmo.olap.PivotGrid} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.olap.PivotGrid} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const PivotGrid: WjForwardRefExoticComponent<PivotGridProps>;
    type PivotChartInputs = ControlBaseInputs & {
        chartType?: wijmo.olap.PivotChartType | string;
        footer?: string;
        footerStyle?: any;
        header?: string;
        headerStyle?: any;
        itemsSource?: any;
        legendPosition?: wijmo.chart.Position | string;
        maxPoints?: number;
        maxSeries?: number;
        showHierarchicalAxes?: boolean;
        showLegend?: wijmo.olap.LegendVisibility | string;
        showTitle?: boolean;
        showTotals?: boolean;
        stacking?: wijmo.chart.Stacking | string;
    };
    type PivotChartEvents<T> = ControlBaseEvents<T> & {};
    const PivotChartMeta: {
        inputs: string[];
        events: string[];
    };
    type PivotChartProps = PivotChartInputs & PivotChartEvents<wijmo.olap.PivotChart>;
    type PivotChartRef = WjRef<wijmo.olap.PivotChart>;
    /**
     * React component for the {@link wijmo.olap.PivotChart} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.olap.PivotChart} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const PivotChart: WjForwardRefExoticComponent<PivotChartProps>;
    type PivotPanelInputs = ControlBaseInputs & {
        autoGenerateFields?: boolean;
        deferredUpdate?: boolean;
        engine?: wijmo.olap.PivotEngine;
        itemsSource?: any;
        restrictDragging?: boolean | null;
        showFieldIcons?: boolean;
        viewDefinition?: string;
    };
    type PivotPanelEvents<T> = ControlBaseEvents<T> & {
        deferredUpdateChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        itemsSourceChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        updatedView?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        updatingView?: wijmo.IEventHandler<T, wijmo.EventArgs>;
        viewDefinitionChanged?: wijmo.IEventHandler<T, wijmo.EventArgs>;
    };
    const PivotPanelMeta: {
        inputs: string[];
        events: string[];
    };
    type PivotPanelProps = PivotPanelInputs & PivotPanelEvents<wijmo.olap.PivotPanel>;
    type PivotPanelRef = WjRef<wijmo.olap.PivotPanel>;
    /**
     * React component for the {@link wijmo.olap.PivotPanel} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.olap.PivotPanel} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const PivotPanel: WjForwardRefExoticComponent<PivotPanelProps>;
    type SlicerInputs = ControlBaseInputs & {
        field?: wijmo.olap.PivotField;
        header?: string | null;
        multiSelect?: boolean;
        showCheckboxes?: boolean;
        showHeader?: boolean;
    };
    type SlicerEvents<T> = ControlBaseEvents<T> & {};
    const SlicerMeta: {
        inputs: string[];
        events: string[];
    };
    type SlicerProps = SlicerInputs & SlicerEvents<wijmo.olap.Slicer>;
    type SlicerRef = WjRef<wijmo.olap.Slicer>;
    /**
     * React component for the {@link wijmo.olap.Slicer} control.
     *
     * The component supports all properties and events of the pure JavaScript {@link wijmo.olap.Slicer} control it represents.
     *
     * The component includes an <b>initialized</b> event that is raised when the control is initialized after it is added to the page.
     * You can use this event to perform further initialization in addition to setting properties in JSX.
     * The signature of the handler function is the same as any other Wijmo event handlers.
     */
    const Slicer: WjForwardRefExoticComponent<SlicerProps>;
}
declare module wijmo.react {
}
declare var Wj: typeof wijmo.react;
