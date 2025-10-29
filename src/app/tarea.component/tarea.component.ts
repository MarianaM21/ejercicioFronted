import { Component } from '@angular/core';

@Component({
  selector: 'app-tarea',
  templateUrl: './tarea.component.html',
  styleUrls: ['./tarea.component.scss']
})
export class TareaComponent {
  // 5 variables
  titulo: string = 'Mi proyecto Angular';
  subtitulo: string = 'Aprendiendo Angular';
  contador: number = 0;
  mostrarImagen: boolean = true;
  botonDeshabilitado: boolean = false;

  // Métodos para los botones
  incrementar() {
    this.contador++;
  }

  alternarImagen() {
    this.mostrarImagen = !this.mostrarImagen;
  }
}

