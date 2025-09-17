import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { EvaluacionDTO } from '../interfaces/evalucionDTO';

@Injectable({
  providedIn: 'root'
})
export class PromocionService {

  private apiUrl = 'http://localhost:8198/api/v1/promociones';

  constructor(private http: HttpClient) { }

  obtenerEvaluacion(nroDocumento: string, celular: string): Observable<EvaluacionDTO> {
    const params = new HttpParams()
    .set('nroDocumento', nroDocumento)
    .set('celular', celular);
    return this.http.post<EvaluacionDTO>(this.apiUrl + "/evaluacion", null, { params });
  }

}
