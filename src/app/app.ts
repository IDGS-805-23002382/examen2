import { Component, signal, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IRopa, ICategoria } from './interfaces/ropa';
import { RopaService } from './services/ropa-service';
import { ProductosComponent } from './productos/productos-component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    CommonModule,
    FormsModule,
    ProductosComponent  // ✅ Importar el componente de productos
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  // Navegación
  seccionActual = signal<string>('inicio');

  // Signals
  listaRopas = signal<IRopa[]>([]);
  listaCategorias = signal<ICategoria[]>([]);
  isResultLoaded = signal<boolean>(false);
  isUpdateFormActive = signal<boolean>(false);
  isLoading = signal<boolean>(false);
  errorMessage = signal<string>('');

  // Formulario de Ropa
  nombreRopa: string = '';
  descripcionRopa: string = '';
  precioRopa: number = 0;
  imagenRopa: string = '';
  idCategoriaRopa: number | null = null;
  idRopaActual: number = 0;

  // Formulario de Categoría
  nombreCategoria: string = '';
  descripcionCategoria: string = '';
  idCategoriaActual: number = 0;

  constructor(private _ropaService: RopaService) {
    this.cargarDatosIniciales();
  }

  ngOnInit() {}

  cargarDatosIniciales() {
    this.isLoading.set(true);
    this.obtenerRopas();
    this.obtenerCategorias();
  }

  obtenerRopas() {
    this._ropaService.getRopas().subscribe({
      next: (data) => {
        this.listaRopas.set(data);
        this.isResultLoaded.set(true);
        this.isLoading.set(false);
        console.log('✅ Ropas cargadas:', data);
      },
      error: (error) => {
        console.error('❌ Error al obtener ropas:', error);
        this.errorMessage.set('Error al cargar las prendas');
        this.isLoading.set(false);
      }
    });
  }

  obtenerCategorias() {
    this._ropaService.getCategorias().subscribe({
      next: (data) => {
        this.listaCategorias.set(data);
        console.log('✅ Categorías cargadas:', data);
      },
      error: (error) => {
        console.error('❌ Error al obtener categorías:', error);
        this.errorMessage.set('Error al cargar las categorías');
      }
    });
  }

  agregarRopa() {
    if (!this.nombreRopa || !this.descripcionRopa || this.precioRopa <= 0) {
      this.errorMessage.set('Por favor, complete todos los campos correctamente');
      return;
    }

    this.isLoading.set(true);
    const nuevaRopa: IRopa = {
      idRopa: 0,
      nombre: this.nombreRopa,
      descripcion: this.descripcionRopa,
      precio: this.precioRopa,
      imagen: this.imagenRopa || '👚',
      idCategoria: this.idCategoriaRopa
    };

    this._ropaService.addRopa(nuevaRopa).subscribe({
      next: (response) => {
        console.log('✅ Prenda agregada:', response);
        this.limpiarFormularioRopa();
        this.obtenerRopas();
        this.isLoading.set(false);
        this.errorMessage.set('');
        this.seccionActual.set('productos');
      },
      error: (error) => {
        console.error('❌ Error al agregar:', error);
        this.errorMessage.set('Error al agregar la prenda');
        this.isLoading.set(false);
      }
    });
  }

  actualizarRopa() {
    if (!this.idRopaActual || !this.nombreRopa || !this.descripcionRopa || this.precioRopa <= 0) {
      this.errorMessage.set('Por favor, complete todos los campos');
      return;
    }

    this.isLoading.set(true);
    const ropaActualizada: IRopa = {
      idRopa: this.idRopaActual,
      nombre: this.nombreRopa,
      descripcion: this.descripcionRopa,
      precio: this.precioRopa,
      imagen: this.imagenRopa || '👚',
      idCategoria: this.idCategoriaRopa
    };

    this._ropaService.updateRopa(this.idRopaActual, ropaActualizada).subscribe({
      next: (response) => {
        console.log('✅ Prenda actualizada:', response);
        this.limpiarFormularioRopa();
        this.isUpdateFormActive.set(false);
        this.obtenerRopas();
        this.isLoading.set(false);
        this.errorMessage.set('');
        this.seccionActual.set('productos');
      },
      error: (error) => {
        console.error('❌ Error al actualizar:', error);
        this.errorMessage.set('Error al actualizar la prenda');
        this.isLoading.set(false);
      }
    });
  }

  eliminarRopa(id: number) {
    if (confirm('¿Está seguro de eliminar esta prenda?')) {
      this.isLoading.set(true);
      this._ropaService.deleteRopa(id).subscribe({
        next: (response) => {
          console.log('✅ Prenda eliminada:', response);
          this.obtenerRopas();
          this.isLoading.set(false);
          this.errorMessage.set('');
        },
        error: (error) => {
          console.error('❌ Error al eliminar:', error);
          this.errorMessage.set('Error al eliminar la prenda');
          this.isLoading.set(false);
        }
      });
    }
  }

  prepararEdicionRopa(ropa: IRopa) {
    this.idRopaActual = ropa.idRopa;
    this.nombreRopa = ropa.nombre;
    this.descripcionRopa = ropa.descripcion || '';
    this.precioRopa = ropa.precio;
    this.imagenRopa = ropa.imagen || '';
    this.idCategoriaRopa = ropa.idCategoria;
    this.isUpdateFormActive.set(true);
    this.errorMessage.set('');
    this.seccionActual.set('admin');
  }

  limpiarFormularioRopa() {
    this.idRopaActual = 0;
    this.nombreRopa = '';
    this.descripcionRopa = '';
    this.precioRopa = 0;
    this.imagenRopa = '';
    this.idCategoriaRopa = null;
    this.isUpdateFormActive.set(false);
  }

  cancelarEdicion() {
    this.limpiarFormularioRopa();
    this.errorMessage.set('');
  }

  getNombreCategoria(idCategoria: number | null): string {
    if (!idCategoria) return 'Sin categoría';
    const categoria = this.listaCategorias().find(c => c.idCategoria === idCategoria);
    return categoria ? categoria.nombre : 'Categoría no encontrada';
  }

  // Métodos para Categorías
  agregarCategoria() {
    if (!this.nombreCategoria) {
      this.errorMessage.set('El nombre de la categoría es requerido');
      return;
    }

    this.isLoading.set(true);
    const nuevaCategoria: ICategoria = {
      idCategoria: 0,
      nombre: this.nombreCategoria,
      descripcion: this.descripcionCategoria || ''
    };

    this._ropaService.addCategoria(nuevaCategoria).subscribe({
      next: (response) => {
        console.log('✅ Categoría agregada:', response);
        this.limpiarFormularioCategoria();
        this.obtenerCategorias();
        this.isLoading.set(false);
        this.errorMessage.set('');
      },
      error: (error) => {
        console.error('❌ Error al agregar categoría:', error);
        this.errorMessage.set('Error al agregar la categoría');
        this.isLoading.set(false);
      }
    });
  }

  eliminarCategoria(id: number) {
    if (confirm('¿Está seguro de eliminar esta categoría?')) {
      this.isLoading.set(true);
      this._ropaService.deleteCategoria(id).subscribe({
        next: (response) => {
          console.log('✅ Categoría eliminada:', response);
          this.obtenerCategorias();
          this.obtenerRopas();
          this.isLoading.set(false);
          this.errorMessage.set('');
        },
        error: (error) => {
          console.error('❌ Error al eliminar categoría:', error);
          this.errorMessage.set('Error al eliminar la categoría');
          this.isLoading.set(false);
        }
      });
    }
  }

  prepararEdicionCategoria(categoria: ICategoria) {
    this.idCategoriaActual = categoria.idCategoria;
    this.nombreCategoria = categoria.nombre;
    this.descripcionCategoria = categoria.descripcion || '';
    this.errorMessage.set('');
  }

  limpiarFormularioCategoria() {
    this.idCategoriaActual = 0;
    this.nombreCategoria = '';
    this.descripcionCategoria = '';
  }

  cancelarEdicionCategoria() {
    this.limpiarFormularioCategoria();
    this.errorMessage.set('');
  }

  // Agrega este método
  scrollToContacto() {
    const footer = document.querySelector('footer');
    if (footer) {
      footer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}