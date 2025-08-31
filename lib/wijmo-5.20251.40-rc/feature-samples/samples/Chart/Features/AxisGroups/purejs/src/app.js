import "bootstrap.css";
import "@mescius/wijmo.styles/wijmo.css";
import "./styles.css";
import { CollectionView, SortDescription, PropertyGroupDescription } from "@mescius/wijmo";
import { Menu } from "@mescius/wijmo.input";
import { FlexChart, ChartType, Position, AxisGroupsDisplay } from "@mescius/wijmo.chart";
import { getData } from "./data";
document.readyState === "complete" ? init() : (window.onload = init);
function init() {
    // create view with groups
    let view = new CollectionView(getData(), {
        sortDescriptions: [new SortDescription("sales", false)],
        groupDescriptions: [
            new PropertyGroupDescription("category"),
            new PropertyGroupDescription("subCategory"),
        ],
    });
    //
    const chart = new FlexChart("#theChart", {
        chartType: "Column",
        itemsSource: view,
        bindingX: "product",
        series: [{ binding: "sales", name: "Sales" }],
        axisX: { labelAngle: -90 },
        legend: { position: "None" },
        header: 'Sales By Category'
    });
    //
    new Menu("#groups", {
        textChanged: function (s) {
            chart.axisX.groupsOptions = chart.axisY.groupsOptions = {
                display: AxisGroupsDisplay[s.text],
            };
            s.header = `Groups: <b>${s.selectedItem}</b>`;
        },
        itemsSource: "Show,ShowGrid,None".split(","),
    });
    //
    new Menu("#axis", {
        textChanged: function (s) {
            const position = Position[s.text];
            s.header = `Position: <b>${s.selectedItem}</b>`;
            const isBar = position === Position.Left || position === Position.Right;
            // 'rotate' chart according to the position
            chart.chartType = isBar ? ChartType.Bar : ChartType.Column;
            chart.axisX.labelAngle = isBar ? 0 : -90;
            chart.axisX.majorGrid = isBar;
            chart.axisX.position = isBar ? Position.Auto : position;
            chart.axisY.majorGrid = !isBar;
            chart.axisY.position = isBar ? position : Position.Auto;
        },
        itemsSource: "Bottom,Top,Left,Right".split(","),
    });
}
