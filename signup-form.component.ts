import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
@Component({
  selector: 'app-signup-form',
  templateUrl: './signup-form.component.html',
  styleUrls: ['./signup-form.component.css']
})
export class SignupFormComponent {
  signupForm: FormGroup;
  constructor(private fb: FormBuilder) {
    this.signupForm = this.fb.group({
      username: ['', Validators.required],
      email: ['', [
        Validators.required,
        Validators.pattern('^[a-zA-Z0-9._%+-]+@gmail\\.com$')
      ]],
      password: ['', [
        Validators.required,
        Validators.pattern('.*[0-9].*')
      ]],
      above16: [false, Validators.requiredTrue],
      terms: [false, Validators.requiredTrue]
    });
  }
  onSubmit() {
    console.log(this.signupForm.value);
  }
}