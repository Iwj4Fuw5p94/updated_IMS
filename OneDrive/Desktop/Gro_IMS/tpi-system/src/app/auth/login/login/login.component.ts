import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {
  form = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
    role: ['', Validators.required],
    companyCode: ['', Validators.required]
  });

  constructor(private fb: FormBuilder, private auth: AuthService) {}

  onSubmit() {
    if (this.form.valid) {
      const { username, password, role, companyCode } = this.form.value;
      this.auth.login(username!, password!, role!, companyCode!).subscribe(success => {
        if (!success) alert('Invalid credentials');
      });
    }
  }
}