import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { CollectionView, PropertyGroupDescription, SortDescription } from '@mescius/wijmo';
import { AxisGroupsDisplay } from '@mescius/wijmo.chart';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjChartModule, WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  view: CollectionView;
  options = { display: AxisGroupsDisplay.Show };
  isBar = false;
  position = 'Bottom';
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    this.view = new CollectionView(this.data, {
      sortDescriptions: [new SortDescription('sales', false)],
      groupDescriptions: [new PropertyGroupDescription('category'), new PropertyGroupDescription('subCategory')],
    });
  }
  //
  groupsChanged(groups: any) {
    this.options = { display: groups.selectedIndex };
  }
  //
  positionChanged(positions: any) {
    //positions.selectedValue =
    this.isBar = this.position === 'Left' || this.position === 'Right';
  }
}
//

//
enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
