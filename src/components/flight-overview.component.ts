import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { FlightService } from '../services/flight.service';
import { AsyncPipe, CommonModule } from '@angular/common';

@Component({
    selector: 'flight-overview',
    templateUrl: './flight-overview.component.html',
    styleUrls: ['./flight-overview.component.css'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [CommonModule, AsyncPipe]
})
export class FlightOverviewComponent implements OnInit, OnDestroy {
  flights$ = this.fs.getAllFlights$();

  constructor(private fs: FlightService) {}

  ngOnInit() {}
  ngOnDestroy() {}
}
