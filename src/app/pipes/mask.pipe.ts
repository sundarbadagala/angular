import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mask'
})
export class MaskPipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    if(value === null || value === undefined || value === '') return 'N/A'
    if(typeof value !== 'number') return 'Invalid'
    if(String(value).length === 10) return 'Invalid'
     const firstValues = String(value).slice(0,2)
     const lastValue = String(value).slice(-2)
     return `+91 ${firstValues}XXXXXX${lastValue}`
  }

}
