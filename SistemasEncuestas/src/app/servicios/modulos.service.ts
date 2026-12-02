import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ModulosService {
 URL = environment.srvencuestasUrl;
 URLfile = environment.srvencuestasFilesUrl;

  constructor(private http: HttpClient) { }

  getCapacitacion(objetoopciones: any): Observable<any> {
    return this.http.post<any>(this.URL, objetoopciones);
}

getModalidad(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
insertarFormato1(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
getListaFormatos1(objetoopciones: any): Observable<any> {
return this.http.post<any>(this.URL, objetoopciones);
}
insertarTemTentativ(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

// Envía los datos del curso definido al servicio PHP.
insertarCursoDefinido(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

//Obtener datos del formato 1

obtenerDatosFormato1(codigo:number): Observable<any> {
  const objetoopciones = {

    //Debe coincidir con el index del backend
    fx:'getformato1PorCodigo',
    //Codigo del formato 1 que queremos consultar
    d:{
      formato1_codigo:codigo
    }
  };
  return this.http.post<any>(this.URL, objetoopciones);
}

//Guardara el formato 6
insertformato6(objetoopciones:any):Observable<any>{
  return this.http.post<any>(this.URL,objetoopciones);
}

//Obtener formato 6
obtenerFormato6(objetoopciones:any):Observable<any>{
  return this.http.post<any>(this.URL,objetoopciones);
}

insertarFormato5(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

obtenerFormatos5(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

obtenerUsuariosFormato5(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

obtenerLicenciasFormato10(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

insertarFormato10(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

actualizarFormato10(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

obtenerFormatos10(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

obtenerUsuariosFormato32(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

insertarFormato32(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

obtenerFormatos32(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

insertarFormato13(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

obtenerFormatos13(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

insertarFormato9(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

obtenerFormatos9(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

obtenerDirectores(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

obtenerAutoridades(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

obtenerTiposMedioFormato13(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

//Obtiene el formato 6 para generar el reporte PDF
obtenerFormato6Reporte(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

obtenerFormato1CursoDefinido(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL,objetoopciones);

}
// =====================================================
// OBTENER FORMATO 6 POR FORMATO 1
// =====================================================
obtenerFormato6PorFormato1(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL,objetoopciones);

}

// =====================================================
// ACTUALIZAR FORMATO 6
// =====================================================
updateformato6(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL,objetoopciones);

}

insertarInstTentativ(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
insertarConsecuencia(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
uploadFile(archivo:any) {
  const data = new FormData();
  data.append('archivo', archivo);
  return this.http.post<any>(`${this.URLfile}subirArchivo.php`, data);
}
}
