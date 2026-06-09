import { Component } from '@angular/core';
import { Producto } from '../../models/producto/producto';
import { Input, Output, EventEmitter }
  from '@angular/core';

@Component({
  selector: 'app-producto-card',
  imports: [],
  templateUrl: './producto-card.html',
  styleUrl: './producto-card.css',
})
export class ProductoCard {
  @Input() producto!: Producto;
  
  // dentro de la clase, debajo del @Input:
@Output() eliminado = new EventEmitter<number>();

onEliminar(): void {
  this.eliminado.emit(this.producto.id);
}
}
