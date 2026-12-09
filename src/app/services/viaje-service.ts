import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

import {environment} from '../../environments/environment';
import {MontoTipo} from '../model/monto-tipo';


@Injectable({
  providedIn: 'root'
})
export class ViajeService {

  private url = environment.apiURL;
  private httpClient: HttpClient = inject(HttpClient);


  reporte(): Observable<any> {
    return this.httpClient.get<MontoTipo[]>(this.url + "/reporte-viajes");
  }

}
