import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ImageWrapper } from './components/image/image-wrapper/image-wrapper';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ImageWrapper],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('mandelbrot');
}
