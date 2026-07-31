import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LogInteractionScreen } from "./log-interaction-screen/log-interaction-screen";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LogInteractionScreen],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Log-Interaction-Screen-FE');
}
