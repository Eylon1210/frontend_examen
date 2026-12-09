import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {map, Observable} from 'rxjs';

import {environment} from '../../environments/environment';
import {RequestDto} from '../model/request-dto';
import {ResponseDto} from '../model/response-dto';


const TOKEN_KEY = 'token';


@Injectable({ providedIn: 'root' })
export class LoginService {

  private readonly http = inject(HttpClient);
  private readonly url = environment.apiURL + "/authenticate";


  login(request: RequestDto): Observable<ResponseDto> {
    return this.http
      .post<ResponseDto>(this.url, request, { observe: 'response' })
      .pipe(
        map(response => {
          this.saveToken(response.headers.get('Authorization'));
          return response.body as ResponseDto;
        })
      );
  }


  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }


  private saveToken(bearerToken: string | null): void {
    if (!bearerToken) {
      throw new Error('Token no encontrado en la respuesta del servidor');
    }

    const token = bearerToken.replace('Bearer ', '');
    localStorage.setItem(TOKEN_KEY, token);
  }

}
