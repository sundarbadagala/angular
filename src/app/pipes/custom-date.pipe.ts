import { DatePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'customDate'
})
export class CustomDatePipe implements PipeTransform {
  datePipe = new DatePipe('en-US')
  transform(value: any, format: string = 'MM/YY'): unknown {
    return this.datePipe.transform(value, format)
  }

}
