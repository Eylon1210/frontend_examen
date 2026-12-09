import {Component, inject} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router} from '@angular/router';

import {MatCard, MatCardContent} from '@angular/material/card';
import {MatError, MatFormField, MatLabel, MatPrefix, MatSuffix} from '@angular/material/form-field';
import {MatInput} from '@angular/material/input';
import {MatButton, MatIconButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';

import {RequestDto} from '../../model/request-dto';
import {LoginService} from '../../services/login-service';


@Component({
  selector: 'app-login-component',
  imports: [
    MatCard,
    MatCardContent,
    ReactiveFormsModule,
    MatFormField,
    MatLabel,
    MatError,
    MatPrefix,
    MatSuffix,
    MatInput,
    MatButton,
    MatIconButton,
    MatIcon
  ],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css'
})
export class LoginComponent {

  router: Router = inject(Router);
  fb: FormBuilder = inject(FormBuilder);
  loginService: LoginService = inject(LoginService);

  loginForm: FormGroup;
  ocultar: boolean = true;
  mensaje: string = '';


  constructor() {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }


  ngOnInit(): void {
    if (localStorage.getItem('token') != null) {
      localStorage.clear();
    }
  }


  onSubmit(): void {
    if (this.loginForm.valid) {

      let requestDto: RequestDto = new RequestDto();
      requestDto = this.loginForm.value;

      this.loginService.login(requestDto).subscribe({

        next: (data): void => {
          localStorage.setItem('username', requestDto.username);
          localStorage.setItem('rol', data.roles[0]);
          this.router.navigate(['/home']);
        },

        error: (error: any): void => {
          console.error(error);
          this.mensaje = 'Username o password incorrectos';
        }

      });

    } else {

      this.loginForm.markAllAsTouched();
      this.mensaje = 'Debe ingresar el username y el password';

    }
  }

}
