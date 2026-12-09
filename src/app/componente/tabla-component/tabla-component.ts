import {Component, inject} from '@angular/core';
import {DecimalPipe} from '@angular/common';

import {ViajeService} from '../../services/viaje-service';
import {MontoTipo} from '../../model/monto-tipo';


@Component({
  selector: 'app-tabla-component',
  imports: [
    DecimalPipe
  ],
  templateUrl: './tabla-component.html',
  styleUrl: './tabla-component.css'
})
export class TablaComponent {

  viajeService: ViajeService = inject(ViajeService);

  lista: MontoTipo[] = [];
  total: number = 0;


  ngOnInit(): void {
    this.viajeService.reporte().subscribe({

      next: (data: MontoTipo[]) => {
        console.log(data);
        this.lista = data;
        this.total = data.reduce((suma, d) => suma + d.monto, 0);
      },

      error: (err) => {
        console.error(err);
      }

    });
  }


  porcentaje(monto: number): number {
    return this.total > 0 ? (monto / this.total) * 100 : 0;
  }

}
