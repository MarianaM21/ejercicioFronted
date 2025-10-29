import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TareaComponent } from "./tarea.component/tarea.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TareaComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('tarea-apps');
}
