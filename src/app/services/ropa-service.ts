import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IRopa, ICategoria } from '../interfaces/ropa';

@Injectable({
    providedIn: 'root'
})
export class RopaService {
    private apiUrl = 'http://localhost:5299/api'; // Ajusta según tu API

    constructor(private http: HttpClient) { }

    // Métodos para Ropa
    getRopas(): Observable<IRopa[]> {
        return this.http.get<IRopa[]>(`${this.apiUrl}/ropas/GetRopas`);
    }

    getRopa(id: number): Observable<IRopa> {
        return this.http.get<IRopa>(`${this.apiUrl}/ropas/GetRopa/${id}`);
    }

    getRopasByCategoria(idCategoria: number): Observable<any> {
        return this.http.get(`${this.apiUrl}/ropas/GetRopasByCategoria/${idCategoria}`);
    }

    addRopa(ropa: IRopa): Observable<any> {
        return this.http.post(`${this.apiUrl}/ropas/AddRopa`, ropa);
    }

    updateRopa(id: number, ropa: IRopa): Observable<any> {
        return this.http.put(`${this.apiUrl}/ropas/UpdateRopa/${id}`, ropa);
    }

    deleteRopa(id: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/ropas/DeleteRopa/${id}`);
    }

    // Métodos para Categoría
    getCategorias(): Observable<ICategoria[]> {
        return this.http.get<ICategoria[]>(`${this.apiUrl}/categorias/GetCategorias`);
    }

    getCategoria(id: number): Observable<ICategoria> {
        return this.http.get<ICategoria>(`${this.apiUrl}/categorias/GetCategoria/${id}`);
    }

    addCategoria(categoria: ICategoria): Observable<any> {
        return this.http.post(`${this.apiUrl}/categorias/AddCategoria`, categoria);
    }

    updateCategoria(id: number, categoria: ICategoria): Observable<any> {
        return this.http.put(`${this.apiUrl}/categorias/UpdateCategoria/${id}`, categoria);
    }

    deleteCategoria(id: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/categorias/DeleteCategoria/${id}`);
    }
}