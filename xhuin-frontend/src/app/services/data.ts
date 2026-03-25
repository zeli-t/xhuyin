import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  // Esta es la dirección de tu Backend (Node.js)
  private url = 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  // Función para traer los eventos de la DB
  getEventos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.url}/eventos`);
  }

  // Función para guardar un nuevo evento
  addEvento(nuevoEvento: any): Observable<any> {
    return this.http.post(`${this.url}/eventos`, nuevoEvento);
  }
}