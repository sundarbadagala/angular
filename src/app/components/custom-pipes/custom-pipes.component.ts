import { Component } from '@angular/core';
import { MobilePipe } from '../../pipes/mobile.pipe';
import { MaskPipe } from '../../pipes/mask.pipe';
import { CustomDatePipe } from '../../pipes/custom-date.pipe';

@Component({
  selector: 'app-custom-pipes',
  imports: [MobilePipe, MaskPipe, CustomDatePipe],
  templateUrl: './custom-pipes.component.html'
})
export class CustomPipesComponent {
  mobNum = 999999999
  currDate = new Date()
}
