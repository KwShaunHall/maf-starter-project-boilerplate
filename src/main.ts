import { Component, provideZoneChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import 'zone.js';
import { FlightOverviewComponent } from './components/flight-overview.component';

@Component({
    selector: 'app-root',
    template: `
    <div>
    <h1>
      {{ title }}
    </h1>
  </div>

  <flight-overview></flight-overview>
  `,
    imports: [FlightOverviewComponent]
})
export class App {
  title = 'Arrivals and Departures';
}

bootstrapApplication(App, {providers: [provideZoneChangeDetection()]});
