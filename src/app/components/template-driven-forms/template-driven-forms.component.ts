import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IUser } from '../../model/user';

@Component({
  selector: 'app-template-driven-forms',
  imports: [FormsModule],
  templateUrl: './template-driven-forms.component.html'
})
export class TemplateDrivenFormsComponent {
  userObject: IUser = {}
}
