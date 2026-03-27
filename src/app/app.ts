import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Product } from "./components/product/product";

@Component({
  selector: 'app-root',
  standalone: true, // 
  imports: [CommonModule, RouterOutlet, Product], // 
  templateUrl: './app.html',
  styleUrls: ['./app.css'] 
})
export class App {
  title = 'Bienvenido a mi pagina de productos';
}