import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.component.html',
})
export class DataBindingComponent {
  name = 'Hello World'
  user = ''
  onInput(e:any){
    this.user = e.target.value
  }
  admin=''
}
