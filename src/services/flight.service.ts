import { Injectable } from '@angular/core';
import { Flight, statusOptions } from '../models/flight';
import { BehaviorSubject, interval, map, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FlightService {
  private flightsSubject = new BehaviorSubject<Flight[]>([]);
  private flights$ = this.flightsSubject.asObservable();

  constructor() {
    this.initializeFlights();
  }

  private initializeFlights(): void {
    const today = new Date();
    const date = today.toISOString().split('T')[0]; // Format as 'YYYY-MM-DD'
    const flights: Flight[] = [
      {
        flightNumber: 'LE279246',
        date,
        departureTime: '08:00',
        departureAirstrip: 'KAJJ',
        arrivalTime: '09:24',
        arrivalAirstrip: 'ARUA',
        status: 'Boarding',
      },
      {
        flightNumber: 'LE279247',
        date,
        departureTime: '10:00',
        departureAirstrip: 'ARUA',
        arrivalTime: '11:24',
        arrivalAirstrip: 'KAJJ',
        status: 'Canceled',
      },
      {
        flightNumber: 'LE279301',
        date,
        departureTime: '08:00',
        departureAirstrip: 'KAJJ',
        arrivalTime: '09:31',
        arrivalAirstrip: 'MOYO',
        status: 'Arrived',
      },
      {
        flightNumber: 'LE279302',
        date,
        departureTime: '10:07',
        departureAirstrip: 'MOYO',
        arrivalTime: '11:38',
        arrivalAirstrip: 'KAJJ',
        status: 'Arrived',
      },
      {
        flightNumber: 'LE279299',
        date,
        departureTime: '08:00',
        departureAirstrip: 'KAJJ',
        arrivalTime: '09:31',
        arrivalAirstrip: 'MOYO',
        status: 'Arrived',
      },
      {
        flightNumber: 'LE279300',
        date,
        departureTime: '10:07',
        departureAirstrip: 'MOYO',
        arrivalTime: '11:38',
        arrivalAirstrip: 'KAJJ',
        status: 'On-Time',
      },
      {
        flightNumber: 'LE279176',
        date,
        departureTime: '08:00',
        departureAirstrip: 'KAJJ',
        arrivalTime: '09:24',
        arrivalAirstrip: 'ARUA',
        status: 'Arrived',
      },
      {
        flightNumber: 'LE279177',
        date,
        departureTime: '12:30',
        departureAirstrip: 'ARUA',
        arrivalTime: '13:54',
        arrivalAirstrip: 'KAJJ',
        status: 'Canceled',
      },
      {
        flightNumber: 'LE279244',
        date,
        departureTime: '08:00',
        departureAirstrip: 'KAJJ',
        arrivalTime: '09:24',
        arrivalAirstrip: 'ARUA',
        status: 'On-Time',
      },
      {
        flightNumber: 'LE279245',
        date,
        departureTime: '12:30',
        departureAirstrip: 'ARUA',
        arrivalTime: '13:54',
        arrivalAirstrip: 'KAJJ',
        status: 'On-Time',
      },
      {
        flightNumber: 'LE278634',
        date,
        departureTime: '08:00',
        departureAirstrip: 'KAJJ',
        arrivalTime: '09:19',
        arrivalAirstrip: 'MORO',
        status: 'Boarding',
      },
      {
        flightNumber: 'LE278635',
        date,
        departureTime: '09:55',
        departureAirstrip: 'MORO',
        arrivalTime: '10:33',
        arrivalAirstrip: 'KIDE',
        status: 'On-Time',
      },
      {
        flightNumber: 'LE278636',
        date,
        departureTime: '11:09',
        departureAirstrip: 'KIDE',
        arrivalTime: '12:00',
        arrivalAirstrip: 'MOYO',
        status: 'Arrived',
      },
      {
        flightNumber: 'LE278637',
        date,
        departureTime: '12:36',
        departureAirstrip: 'MOYO',
        arrivalTime: '14:07',
        arrivalAirstrip: 'KAJJ',
        status: 'Delayed',
      },
      {
        flightNumber: 'LE278619',
        date,
        departureTime: '08:00',
        departureAirstrip: 'KAJJ',
        arrivalTime: '09:24',
        arrivalAirstrip: 'ARUA',
        status: 'Canceled',
      },
      {
        flightNumber: 'LE278627',
        date,
        departureTime: '10:00',
        departureAirstrip: 'ARUA',
        arrivalTime: '10:23',
        arrivalAirstrip: 'ADJU',
        status: 'Canceled',
      },
      {
        flightNumber: 'LE278628',
        date,
        departureTime: '10:59',
        departureAirstrip: 'ADJU',
        arrivalTime: '11:07',
        arrivalAirstrip: 'MOYO',
        status: 'Boarding',
      },
      {
        flightNumber: 'LE278629',
        date,
        departureTime: '11:43',
        departureAirstrip: 'MOYO',
        arrivalTime: '12:34',
        arrivalAirstrip: 'KIDE',
        status: 'Canceled',
      },
      {
        flightNumber: 'LE278630',
        date,
        departureTime: '13:10',
        departureAirstrip: 'KIDE',
        arrivalTime: '14:46',
        arrivalAirstrip: 'KAJJ',
        status: 'Boarding',
      },
      {
        flightNumber: 'LE278616',
        date,
        departureTime: '08:03',
        departureAirstrip: 'KAJJ',
        arrivalTime: '09:34',
        arrivalAirstrip: 'MOYO',
        status: 'Arrived',
      },
      {
        flightNumber: 'LE278617',
        date,
        departureTime: '10:10',
        departureAirstrip: 'MOYO',
        arrivalTime: '11:01',
        arrivalAirstrip: 'KIDE',
        status: 'Delayed',
      },
      {
        flightNumber: 'LE278618',
        date,
        departureTime: '11:37',
        departureAirstrip: 'KIDE',
        arrivalTime: '13:13',
        arrivalAirstrip: 'KAJJ',
        status: 'Delayed',
      },
      {
        flightNumber: 'LE279174',
        date,
        departureTime: '08:00',
        departureAirstrip: 'KAJJ',
        arrivalTime: '09:24',
        arrivalAirstrip: 'ARUA',
        status: 'Canceled',
      },
      {
        flightNumber: 'LE279079',
        date,
        departureTime: '09:30',
        departureAirstrip: 'DGAA',
        arrivalTime: '13:43',
        arrivalAirstrip: 'SPRI',
        status: 'Canceled',
      },
      {
        flightNumber: 'LE279322',
        date,
        departureTime: '10:00',
        departureAirstrip: 'ARUA',
        arrivalTime: '10:27',
        arrivalAirstrip: 'MOYO',
        status: 'Arrived',
      },
      {
        flightNumber: 'LE279323',
        date,
        departureTime: '11:03',
        departureAirstrip: 'MOYO',
        arrivalTime: '12:34',
        arrivalAirstrip: 'KAJJ',
        status: 'On-Time',
      },
      {
        flightNumber: 'LE277688',
        date,
        departureTime: '09:00',
        departureAirstrip: 'KAJJ',
        arrivalTime: '09:05',
        arrivalAirstrip: 'EBB',
        status: 'Boarding',
      },
      {
        flightNumber: 'LE277689',
        date,
        departureTime: '09:41',
        departureAirstrip: 'EBB',
        arrivalTime: '10:50',
        arrivalAirstrip: 'BUNI',
        status: 'On-Time',
      },
      {
        flightNumber: 'LE277690',
        date,
        departureTime: '11:26',
        departureAirstrip: 'BUNI',
        arrivalTime: '12:35',
        arrivalAirstrip: 'EBB',
        status: 'On-Time',
      },
      {
        flightNumber: 'LE277691',
        date,
        departureTime: '13:11',
        departureAirstrip: 'EBB',
        arrivalTime: '13:16',
        arrivalAirstrip: 'KAJJ',
        status: 'Arrived',
      },
      {
        flightNumber: 'LE278513',
        date,
        departureTime: '08:03',
        departureAirstrip: 'KAJJ',
        arrivalTime: '09:27',
        arrivalAirstrip: 'ARUA',
        status: 'Canceled',
      },
      {
        flightNumber: 'LE278514',
        date,
        departureTime: '10:03',
        departureAirstrip: 'ARUA',
        arrivalTime: '11:27',
        arrivalAirstrip: 'KAJJ',
        status: 'On-Time',
      },
      {
        flightNumber: 'LE279175',
        date,
        departureTime: '10:00',
        departureAirstrip: 'ARUA',
        arrivalTime: '11:24',
        arrivalAirstrip: 'KAJJ',
        status: 'Boarding',
      },
      {
        flightNumber: 'LE279078',
        date,
        departureTime: '09:30',
        departureAirstrip: 'FKYS',
        arrivalTime: '14:14',
        arrivalAirstrip: 'DGAA',
        status: 'Boarding',
      },
      {
        flightNumber: 'LE279071',
        date,
        departureTime: '08:03',
        departureAirstrip: 'KAJJ',
        arrivalTime: '08:08',
        arrivalAirstrip: 'EBB',
        status: 'On-Time',
      },
      {
        flightNumber: 'LE279076',
        date,
        departureTime: '08:44',
        departureAirstrip: 'EBB',
        arrivalTime: '09:29',
        arrivalAirstrip: 'KISA',
        status: 'Delayed',
      },
      {
        flightNumber: 'LE279077',
        date,
        departureTime: '10:05',
        departureAirstrip: 'KISA',
        arrivalTime: '17:55',
        arrivalAirstrip: 'FKYS',
        status: 'Delayed',
      },
      {
        flightNumber: 'LE279053',
        date,
        departureTime: '08:00',
        departureAirstrip: 'KAJJ',
        arrivalTime: '08:56',
        arrivalAirstrip: 'SORO',
        status: 'On-Time',
      },
      {
        flightNumber: 'LE279054',
        date,
        departureTime: '09:32',
        departureAirstrip: 'SORO',
        arrivalTime: '10:28',
        arrivalAirstrip: 'KAJJ',
        status: 'On-Time',
      },
      {
        flightNumber: 'LE279319',
        date,
        departureTime: '08:00',
        departureAirstrip: 'KAJJ',
        arrivalTime: '09:31',
        arrivalAirstrip: 'MOYO',
        status: 'Canceled',
      },
      {
        flightNumber: 'LE279320',
        date,
        departureTime: '10:07',
        departureAirstrip: 'MOYO',
        arrivalTime: '11:38',
        arrivalAirstrip: 'KAJJ',
        status: 'Arrived',
      },
      {
        flightNumber: 'LE279462',
        date,
        departureTime: '08:00',
        departureAirstrip: 'KAJJ',
        arrivalTime: '09:24',
        arrivalAirstrip: 'ARUA',
        status: 'Boarding',
      },
      {
        flightNumber: 'LE279463',
        date,
        departureTime: '10:00',
        departureAirstrip: 'ARUA',
        arrivalTime: '11:24',
        arrivalAirstrip: 'KAJJ',
        status: 'Delayed',
      },
      {
        flightNumber: 'LE279047',
        date,
        departureTime: '08:03',
        departureAirstrip: 'KAJJ',
        arrivalTime: '08:51',
        arrivalAirstrip: 'SORO',
        status: 'Boarding',
      },
      {
        flightNumber: 'LE279048',
        date,
        departureTime: '09:27',
        departureAirstrip: 'SORO',
        arrivalTime: '10:15',
        arrivalAirstrip: 'KAJJ',
        status: 'Canceled',
      },
      {
        flightNumber: 'LE279055',
        date,
        departureTime: '08:03',
        departureAirstrip: 'KAJJ',
        arrivalTime: '08:07',
        arrivalAirstrip: 'EBB',
        status: 'Boarding',
      },
      {
        flightNumber: 'LE279056',
        date,
        departureTime: '08:43',
        departureAirstrip: 'EBB',
        arrivalTime: '08:48',
        arrivalAirstrip: 'KAJJ',
        status: 'Arrived',
      },
      {
        flightNumber: 'LE279547',
        date,
        departureTime: '08:03',
        departureAirstrip: 'KAJJ',
        arrivalTime: '08:08',
        arrivalAirstrip: 'EBB',
        status: 'Arrived',
      },
    ];
    this.flightsSubject.next(flights);
    this.simulateLiveData();
  }

  // Simulate real-time updates for flight data
  private simulateLiveData(): void {
    interval(5000)
      .pipe(
        // Emit every 5 seconds
        map(() =>
          this.flightsSubject.getValue().map((flight) => {
            // Randomly update the flight's status
            const shouldUpdate = Math.random() < 0.3; // 30% chance to update
            if (shouldUpdate) {
              flight.status =
                statusOptions[Math.floor(Math.random() * statusOptions.length)];
              switch (flight.status) {
                case 'Delayed':
                  flight.departureTime = this.adjustTime(flight.departureTime);
                  flight.arrivalTime = this.adjustTime(flight.arrivalTime);
                  break;
                case 'Boarding':
                  flight.departureTime = this.adjustTime(flight.departureTime);
                  flight.arrivalTime = this.adjustTime(flight.arrivalTime);
                  break;
              }
            }
            return { ...flight };
          })
        )
      )
      .subscribe((updatedFlights) => this.flightsSubject.next(updatedFlights));
  }

  private adjustTime(time: string): string {
    const [hours, minutes] = time.split(':').map((t) => parseInt(t, 10));
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    const adjustment = Math.floor(Math.random() * 21) - 5; // Random adjustment between -5 and +15 minutes
    date.setMinutes(date.getMinutes() + adjustment);
    return `${date.getHours().toString().padStart(2, '0')}:${date
      .getMinutes()
      .toString()
      .padStart(2, '0')}`;
  }

  /** Gets list of all flights statuses today with a 5 sec refresh interval */
  getAllFlights$(): Observable<Array<Flight>> {
    return this.flights$;
  }

  getFlightsDepartingFrom$(
    airstripAbbriviation: string
  ): Observable<Array<Flight>> {
    return this.flights$.pipe(
      map((flights) =>
        flights.filter((x) => x.departureAirstrip === airstripAbbriviation)
      )
    );
  }

  getFlightsArrivingAt$(
    airstripAbbriviation: string
  ): Observable<Array<Flight>> {
    return this.flights$.pipe(
      map((flights) =>
        flights.filter((x) => x.departureAirstrip === airstripAbbriviation)
      )
    );
  }
}
