import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class EncuestaService {

 URL ="https://deadv.uta.edu.ec/apps/postulaciones/trabajaconnosotros/srvencuestas/index.php";
//   URL = "http://localhost/srvencuestas/index.php";

  URLfile = "https://deadv.uta.edu.ec/apps/postulaciones/trabajaconnosotros/srvencuestas/DocumentosPostulacion/";
  //URLfile = "http://localhost/srvencuestas/DocumentosPostulacion/";
  constructor(private http: HttpClient) { }
  getcategorias(objetoopciones: any): Observable<any> {
    return this.http.post<any>(this.URL, objetoopciones);
}

getmodulos(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

getDatosId(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

guardarPostulante(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

getTematicas(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

guardarTematicasPostu(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

guardarTutorTematicas(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
guardarTutorDocumentos(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

uploadFile(archivo:any) {
  return this.http.post(`${this.URLfile}subirArchivo.php`, JSON.stringify(archivo));
}
uploadFilePre(archivo:any) {
  return this.http.post(`${this.URLfile}subirArchivo.php`, JSON.stringify(archivo));
}
getUsuarioCedula(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

getUsuarioCorreo(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

guardarUsuario(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
getPalabra(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
getUsuarioLogin(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

enviarcorreosrecupera(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

enviarcorreoscuenta(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

enviarcorreoscuentaNueva(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

getUsuarioLogeado(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
actualizarContra(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
actualizarEstadoCalifica(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
getRoles(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

getParticipantesIdTemat(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
getParticipantesTemat(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
getParticipantesIdTematDoc(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
guardarCalificacion(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
actualizarCalificacion(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
getDocumentosPostulante(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
getNotasPostulante(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
getUsuarioIdApeCorr(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
getDatosPostulante(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
getTematicasPostulante(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
actualizarEstadoRecalifica(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
enviarcorreosparticipante(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
notificarEstado(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
verTernaGanadora(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

enviarcorreosparticipanteterna(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
notificarEstadoterna(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}

enviarcorreosparticipanteganador(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
notificarEstadoganador(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
verfechasNotificados(objetoopciones: any): Observable<any> {
  return this.http.post<any>(this.URL, objetoopciones);
}
}
