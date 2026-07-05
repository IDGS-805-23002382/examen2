import { Component, signal, OnInit, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { IRopa, ICategoria } from '../interfaces/ropa';
import { RopaService } from '../services/ropa-service';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class ProductosComponent implements OnInit {
  listaRopas = signal<IRopa[]>([]);
  listaCategorias = signal<ICategoria[]>([]);
  
  isLoading = signal<boolean>(false);
  errorMessage = signal<string>('');
  
  terminoBusqueda = signal<string>('');
  categoriaSeleccionada = signal<number | null>(null);
  
  productosFiltrados = computed(() => {
    let productos = this.listaRopas();
    const busqueda = this.terminoBusqueda().toLowerCase().trim();
    if (busqueda) {
      productos = productos.filter(p => 
        p.nombre.toLowerCase().includes(busqueda) ||
        (p.descripcion && p.descripcion.toLowerCase().includes(busqueda))
      );
    }
    const categoriaId = this.categoriaSeleccionada();
    if (categoriaId !== null) {
      productos = productos.filter(p => p.idCategoria === categoriaId);
    }
    return productos;
  });

  constructor(private _ropaService: RopaService) {}

  ngOnInit() { this.cargarDatos(); }

  cargarDatos() {
    this.isLoading.set(true);
    this.errorMessage.set('');
    
    this._ropaService.getRopas().subscribe({
      next: (data) => {
        this.listaRopas.set(data);
        this.isLoading.set(false);
        console.log('✅ Productos cargados:', data);
      },
      error: (error) => {
        console.error('❌ Error al cargar productos:', error);
        this.errorMessage.set('Error al cargar los productos');
        this.isLoading.set(false);
      }
    });

    this._ropaService.getCategorias().subscribe({
      next: (data) => {
        this.listaCategorias.set(data);
        console.log('✅ Categorías cargadas:', data);
      },
      error: (error) => {
        console.error('❌ Error al cargar categorías:', error);
      }
    });
  }

  filtrarProductos() {}
  filtrarPorCategoria(categoriaId: number | null) { this.categoriaSeleccionada.set(categoriaId); }
  limpiarBusqueda() { this.terminoBusqueda.set(''); this.categoriaSeleccionada.set(null); }
  limpiarFiltros() { this.terminoBusqueda.set(''); this.categoriaSeleccionada.set(null); }

  getNombreCategoria(idCategoria: number | null): string {
    if (!idCategoria) return 'Sin categoría';
    const categoria = this.listaCategorias().find(c => c.idCategoria === idCategoria);
    return categoria ? categoria.nombre : 'Categoría no encontrada';
  }

  // Método para manejar errores de carga de imágenes
  onImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.style.display = 'none';
    // Muestra el emoji como fallback
    const parent = img.parentElement;
    if (parent) {
      const emojiDiv = document.createElement('div');
      emojiDiv.className = 'product-emoji';
      emojiDiv.textContent = '👕';
      parent.appendChild(emojiDiv);
    }
  }
}