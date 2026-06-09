import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductoCard } from './compenentes/producto-card/producto-card';
import { Producto } from './models/producto/producto';
import { FormsModule } from '@angular/forms';
// agregar ProductoCardComponent en imports: [...]

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, ProductoCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // dentro de la clase:
  productos: Producto[] = [
  { id: 1, nombre: 'Teclado',  precio: 8500 },
  { id: 2, nombre: 'Mouse',    precio: 3200 },
  { id: 3, nombre: 'Monitor',  precio: 45000 },
];

onEliminado(id: number): void {
  this.productos = this.productos.filter(
    p => p.id !== id
  );
}
}
