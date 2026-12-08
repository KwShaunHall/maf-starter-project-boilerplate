export type StatusOption  = 'Arrived' | 'Boarding' | 'On-Time' | 'Delayed' | 'Canceled';
export const statusOptions: Array<StatusOption> = ['Arrived' , 'Boarding' , 'On-Time' , 'Delayed' , 'Canceled'];

export interface Flight {
  flightNumber: string;
  date: string;
  departureTime: string;
  departureAirstrip: string;
  arrivalTime: string;
  arrivalAirstrip: string;
  status: StatusOption;
}
