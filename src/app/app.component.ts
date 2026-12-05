import { Component } from '@angular/core';
import { NgSwitch, NgSwitchCase } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgSwitch, NgSwitchCase],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  // El semáforo comienza con la luz roja encendida.
  estado: string = 'rojo';

  // Cada botón envía su color para actualizar el estado.
  cambiarEstado(color: string): void {
    this.estado = color;
  }
}
