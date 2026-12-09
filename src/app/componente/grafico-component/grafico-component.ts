import {Component, inject} from '@angular/core';

import {MatCard, MatCardContent, MatCardTitle} from '@angular/material/card';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  BarController,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

import {ViajeService} from '../../services/viaje-service';
import {MontoTipo} from '../../model/monto-tipo';


ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  BarController,
  Title,
  Tooltip,
  Legend
);


@Component({
  selector: 'app-grafico-component',
  imports: [
    MatCard,
    MatCardTitle,
    MatCardContent
  ],
  templateUrl: './grafico-component.html',
  styleUrl: './grafico-component.css'
})
export class GraficoComponent {

  viajeService: ViajeService = inject(ViajeService);

  lista: MontoTipo[] = [];

  ngAfterViewInit(): void {
    this.cargarDatos();
  }

  private cargarDatos(): void {
    this.viajeService.reporte()
      .subscribe({
        next: (data: MontoTipo[]) => {
          console.log(data);
          this.lista = data;
          this.crearGrafico(data);
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  private crearGrafico(data: MontoTipo[]): void {
    const ctx = document.getElementById('barChart') as HTMLCanvasElement;

    const colores = ['#3498db', '#e67e22', '#f1c40f', '#9b59b6', '#e74c3c'];

    new ChartJS(ctx, {
      type: 'bar',
      data: {
        labels: data.map(d => d.tipo),
        datasets: [{
          label: 'Monto recaudado',
          data: data.map(d => d.monto),
          backgroundColor: colores.slice(0, data.length),
          borderColor: colores.slice(0, data.length),
          borderWidth: 2,
          borderRadius: 6,
          borderSkipped: false,
        }]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Monto recaudado por tipo de ruta',
            font: { size: 14, weight: 'bold' },
            padding: { bottom: 10 }
          },
          legend: { display: false }
        },
        scales: {
          x: { ticks: { font: { size: 11 } } },
          y: {
            beginAtZero: true,
            ticks: { stepSize: 1, font: { size: 11 } }
          }
        },
        datasets: {
          bar: { maxBarThickness: 50, borderRadius: 6 }
        }
      }

    });
  }

}
