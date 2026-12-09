import {HttpInterceptorFn, HttpStatusCode} from '@angular/common/http';
import {inject} from '@angular/core';
import {Router} from '@angular/router';
import {catchError, EMPTY, throwError} from 'rxjs';


export const loginInterceptor: HttpInterceptorFn = (req, next) => {

  const router = inject(Router);
  const token = localStorage.getItem('token');

  const authReq = token
    ? req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`),
    })
    : req;


  return next(authReq).pipe(
    catchError(error => {

      if (req.url.endsWith('/authenticate')) {
        return throwError(() => error);
      }

      switch (error.status) {

        case HttpStatusCode.Unauthorized:
          localStorage.clear();
          router.navigate(['/login']);
          return EMPTY;

        case HttpStatusCode.Forbidden:
          router.navigate(['/home']);
          return EMPTY;

        default:
          return throwError(() => error);
      }

    })
  );
};
