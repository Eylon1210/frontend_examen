import { Component } from '@angular/core';

import {GraficoComponent} from '../grafico-component/grafico-component';
import {TablaComponent} from '../tabla-component/tabla-component';


@Component({
  selector: 'app-home-component',
  imports: [
    GraficoComponent,
    TablaComponent
  ],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css'
})
export class HomeComponent {

  esAdministrador(): boolean {
    return localStorage.getItem('rol') === 'ROLE_ADMINISTRADOR';
  }

}
