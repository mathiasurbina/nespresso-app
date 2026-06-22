import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PuntoService {
  private apiUrl = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) { }

  getPuntos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/puntos/`);
  }

  registrarVisita(datosVisita: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/visitas/`, datosVisita);
  }

  getStatsDashboard(): Observable<any> {
    return this.http.get(`${this.apiUrl}/dashboard/stats/`);
  }
}