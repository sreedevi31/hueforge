import { Component, inject } from '@angular/core';
import { HueforgeService } from './hueforge';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly hueforge = inject(HueforgeService);
}
