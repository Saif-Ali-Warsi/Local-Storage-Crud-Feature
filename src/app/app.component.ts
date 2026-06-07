import { Component } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  users: any[] = [];

  userForm = new FormGroup({
    userName: new FormControl(''),
    userAge: new FormControl(''),
    userCity: new FormControl(''),
  });

  onSubmit() {
    this.users.push({
      userName: this.userForm.value.userName,
      userAge: this.userForm.value.userAge,
      userCity: this.userForm.value.userCity,
    });

    this.userForm.reset();
  }

  onDelete(index: number) {
    this.users.splice(index, 1);
  }
}
