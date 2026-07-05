export interface IRopa {
    idRopa: number;
    nombre: string;
    descripcion: string;
    precio: number;
    imagen: string;
    idCategoria: number | null;
}

export interface ICategoria {
    idCategoria: number;
    nombre: string;
    descripcion: string;
}