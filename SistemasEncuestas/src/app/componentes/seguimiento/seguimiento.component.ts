import { Component, OnInit } from '@angular/core';
import { EncuestaService } from 'src/app/servicios/encuesta.service';
import { HttpErrorResponse,HttpEventType,HttpClient } from '@angular/common/http';
import Swal from 'sweetalert2';
import { CookieService } from "ngx-cookie-service";
import { RouterLink, Router } from '@angular/router';
import { AnyMxRecord } from 'dns';
import { DomSanitizer } from '@angular/platform-browser';
import { Moment } from 'moment';
import * as moment from 'moment';

@Component({
  selector: 'app-seguimiento',
  templateUrl: './seguimiento.component.html',
  styleUrls: ['./seguimiento.component.css']
})
export class SeguimientoComponent implements OnInit {
  tematicas: any = [];
  users: any = [];
  idtema:any;
  nombretema:any;
  totalpostulantes:any=0;
  anio:any;
  aniopost:any;
  fecha:any;

  fechaletras:any;
  //codigos
  codigopostula:any;
  codigopostulatema:any;
  totalpuntaje:any="";
  notahv_postulante:any;
  codnotahv_postulante:any;

  //modalida
  presencial:any;
  virtual:any;

  modalidadlbl:any;
  constructor(private encuestaserv: EncuestaService) { }

  ngOnInit(): void {
    this.cargarTematicas();
    this.cargarFechaHora();
  }

  consultaporSeleccion(){
  var tematica=(<HTMLInputElement>document.getElementById("cmbtematica")).value;
   let splitrol = tematica.split("-");
   this.idtema =splitrol[0];
   this.nombretema=splitrol[1];
   this.ParticipantesIdTemat(this.idtema);

  }
  verReportePDF(idtematica: any){
  //  alert(idtematica+"C:\\Users\\Asistente TIC\\Documents\\ReporteSeguimiento\\")
    window.open("https://deadv.uta.edu.ec/repomanv5/visor.xhtml?prpnm=2023/convocatoria/ReporteSeguimiento/reporteSeguimiento&rpredirect=true&prpeo=pdf&prptit=&cn=mconvocatoria&idTema="+idtematica+"", "_blank");
	}

  verReportePDFV3(idtematica: any){
    //  alert(idtematica+"C:\\Users\\Asistente TIC\\Documents\\ReporteSeguimiento\\")
      window.open("https://deadv.uta.edu.ec/repomanv5/visor.xhtml?prpnm=2023/convocatoria/ReporteSeguimientoV3/reporteSeguimientoV3&rpredirect=true&prpeo=pdf&prptit=&cn=mconvocatoria&idTema="+idtematica+"", "_blank");
    }

  cargarTematicas(){
    let data: any;

		    data = {
		    fx: 'verTodastematicas',
		    d: {},
		    dpro: 0,
		    dus: 0,
		    dcx: 1
		    };

		    this.encuestaserv.getTematicas(data).subscribe(
          res => {
		    let dataobj: any;
		    dataobj = res;


		    if (dataobj.data.success && dataobj.data.estado > 0)
		    {
				"se ejecuto bien hacer algo aqui";
        this.tematicas=dataobj.data.item;

		    }else{
"se ejecuto mal hacer algo aqui"
		  	}

		  }, (err: HttpErrorResponse) => {
		   	  "error general hacer algo aqui no llamo al servidor o un error grave en el servidor"
		   if (err.error instanceof Error) {

		   } else {

		   }
		  }
		);
  }

  ParticipantesIdTemat(valor:any){
    // this.actas=this.actasAux;

      let data: any;

         data = {
         fx: 'verpostulantesIdTemaSeguimiento',
         d: {"fidTema":valor},
         dpro: 0,
         dus: 0,
         dcx: 1
         };

         this.encuestaserv.getParticipantesIdTemat(data).subscribe(
         res => {
         let dataobjm: any;
         dataobjm = res;


         if (dataobjm.data.success && dataobjm.data.estado > 0)
         {
           "se ejecuto bien hacer algo aqui";
       this.users=dataobjm.data.item;
       this.totalpostulantes=this.users.length;
         }else{
   "se ejecuto mal hacer algo aqui"
   this.users=[];
   this.totalpostulantes=this.users.length;
           }

         }, (err: HttpErrorResponse) => {
            "error general hacer algo aqui no llamo al servidor o un error grave en el servidor"
        if (err.error instanceof Error) {

        } else {

        }
         }
       );



  }
  onClickGuardarCalificacion(){

    let fecha=(<HTMLSelectElement>document.getElementById("txt_fech_calf")).value;
    let medio=(<HTMLSelectElement>document.getElementById("txt_medio_calf")).value;
    let nota_calf_tem=(<HTMLSelectElement>document.getElementById("txt_nota_calf_tem")).value;
    let nota_calf_aula=(<HTMLSelectElement>document.getElementById("txt_nota_calf_aula")).value;
    let nota_calf_hab=(<HTMLSelectElement>document.getElementById("txt_nota_calf_hab")).value;
    let nota_fin_entrev=(<HTMLSelectElement>document.getElementById("txt_nota_fin_entrev")).value;
    let observacion_calf=(<HTMLSelectElement>document.getElementById("txtObservacion_calf")).value;
    let notasuma_hvEntrev=Number(nota_fin_entrev)+Number(this.notahv_postulante);


    let data: any;
            data = {
            fx: 'actualizarnotaentrevista',
            d: {"ftutem_nota_entrevista":nota_fin_entrev,"ftutem_fecha_notaentrevista":fecha
            ,"ftutem_medio_calificacion":medio,"ftutem_observacion_nota_entrevista":observacion_calf,
            "ftutem_nota_final":notasuma_hvEntrev,"ftutem_nota_hv":this.notahv_postulante
            ,"ftutem_codigo":this.codigopostulatema,"ftutem_traid_postulante":this.codigopostula},
            dpro: 0,
            dus: 0,
            dcx: 1
            };

            this.encuestaserv.actualizarEstadoCalifica(data).subscribe(
              res => {
            let dataobj: any;
            dataobj = res;


            if (dataobj.data.success && dataobj.data.estado > 0)
            {
            "se ejecuto bien hacer algo aqui";
            //Notificar por correo
            this.onClickGuardarCalHv_Entre();

            }else{

          "se ejecuto mal hacer algo aqui"
            }

          }, (err: HttpErrorResponse) => {
               "error general hacer algo aqui no llamo al servidor o un error grave en el servidor"
           if (err.error instanceof Error) {

           } else {

           }
          }
        );


  }

  limpiarCalificacion(){
    (<HTMLInputElement>document.getElementById("txt_nota_calf_tem")).value="";
    (<HTMLInputElement>document.getElementById("txt_nota_calf_aula")).value="";
    (<HTMLInputElement>document.getElementById("txt_nota_calf_hab")).value="";
    (<HTMLInputElement>document.getElementById("txtObservacion_calf")).value="";
    (<HTMLInputElement>document.getElementById("txt_nota_fin_entrev")).value="";
    (<HTMLInputElement>document.getElementById("txt_medio_calf")).value="";
    }


  onClickGuardarCalHv_Entre(){
    let nota_calf_tem=(<HTMLSelectElement>document.getElementById("txt_nota_calf_tem")).value;
    let nota_calf_aula=(<HTMLSelectElement>document.getElementById("txt_nota_calf_aula")).value;
    let nota_calf_hab=(<HTMLSelectElement>document.getElementById("txt_nota_calf_hab")).value;

    let observacion_calf=(<HTMLSelectElement>document.getElementById("txtObservacion_calf")).value;
    let nota_fin_entrev=(<HTMLSelectElement>document.getElementById("txt_nota_fin_entrev")).value;

    let notasuma_hvEntrev=Number(nota_fin_entrev)+Number(this.notahv_postulante);
    let data: any;
            data = {
            fx: 'actualizarnotasentrevistahv',
            d: {"fcal_dom_tem_entrev":nota_calf_tem,"fcal_dom_aula_entrev":nota_calf_aula
            ,"fcal_hab_bland_entrev":nota_calf_hab,"fcal_obs_entrev":observacion_calf,
            "fcal_tot_entrev":nota_fin_entrev,"fcal_total":notasuma_hvEntrev
            ,"fcal_tutem_codigo":this.codigopostulatema,"ftutem_traid_postulante":this.codigopostula},
            dpro: 0,
            dus: 0,
            dcx: 1
            };

            this.encuestaserv.actualizarEstadoCalifica(data).subscribe(
              res => {
            let dataobj: any;
            dataobj = res;


            if (dataobj.data.success && dataobj.data.estado > 0)
            {
            "se ejecuto bien hacer algo aqui";
            //Notificar por correo
            this.ParticipantesIdTemat(this.idtema);
            this.limpiarCalificacion();
            Swal.fire(
              'Calificado!',
              'Registros guardados correctamente.',
              'success'

              )

            }else{

          "se ejecuto mal hacer algo aqui"
            }

          }, (err: HttpErrorResponse) => {
               "error general hacer algo aqui no llamo al servidor o un error grave en el servidor"
           if (err.error instanceof Error) {

           } else {

           }
          }
        );


  }

  sumarNotaEntrevista(){

    var nota_dominio_tema = (<HTMLInputElement>document.getElementById("txt_nota_calf_tem")).value;
    if(Number(nota_dominio_tema)>10 || Number(nota_dominio_tema) <0 || nota_dominio_tema=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 10!',
        denyButtonText: `Aceptar`
      });
      nota_dominio_tema='';
      (<HTMLInputElement>document.getElementById("txt_nota_calf_tem")).value='';
    }

    var nota_dominio_aula = (<HTMLInputElement>document.getElementById("txt_nota_calf_aula")).value;
    if(Number(nota_dominio_aula)>10 || Number(nota_dominio_aula) <0 || nota_dominio_aula=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 10!',
        denyButtonText: `Aceptar`
      });
      nota_dominio_aula='';
      (<HTMLInputElement>document.getElementById("txt_nota_calf_aula")).value='';
    }

    var nota_hab_blandas = (<HTMLInputElement>document.getElementById("txt_nota_calf_hab")).value;
    if(Number(nota_hab_blandas)>10 || Number(nota_hab_blandas) <0 || nota_hab_blandas=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 10!',
        denyButtonText: `Aceptar`
      });
      nota_hab_blandas='';
      (<HTMLInputElement>document.getElementById("txt_nota_calf_hab")).value='';

    }

    this.totalpuntaje=Number(nota_dominio_aula)+Number(nota_dominio_tema)+Number(nota_hab_blandas);

  }

    limpiarnotificacion(){
    (<HTMLInputElement>document.getElementById("txt_fech_entrev")).value="";
    (<HTMLInputElement>document.getElementById("txt_fechanoti")).value="";
    (<HTMLInputElement>document.getElementById("txtObservacion_noti")).value="";
    (<HTMLInputElement>document.getElementById("txt_medio_noti")).value="";
    (<HTMLInputElement>document.getElementById("cmbSiNo_noti")).value="";
    (<HTMLInputElement>document.getElementById("txt_hora_entrev")).value="";
    (<HTMLInputElement>document.getElementById("txt_modalidad_entrev")).value="";
    (<HTMLInputElement>document.getElementById("cmbSiNo_modalidad")).value="";
    (<HTMLInputElement>document.getElementById("txt_modalidad_entrev")).value="";
    }

    fechaEntrevista(){
      var fechaEntrev=(<HTMLInputElement>document.getElementById("txt_fech_entrev")).value;

      //para la fecha
      var splitrol=fechaEntrev.split("-");
      var mm =Number(splitrol[1]);

      switch (mm) {
      case 1:
        this.fechaletras=splitrol[2]+" de enero de "+ splitrol[0];
        break
      case 2:
        this.fechaletras=splitrol[2]+" de febrero de "+ splitrol[0];
        break
      case 3:
        this.fechaletras=splitrol[2]+" de marzo de "+ splitrol[0];
        break
      case 4:
        this.fechaletras=splitrol[2]+" de abril de "+ splitrol[0];
        break
      case 5:
        this.fechaletras=splitrol[2]+" de mayo de "+ splitrol[0];
        break
      case 6:
        this.fechaletras=splitrol[2]+" de junio de "+ splitrol[0];
        break
      case 7:
        this.fechaletras=splitrol[2]+" de julio de "+ splitrol[0];
        break
      case 8:
        this.fechaletras=splitrol[2]+" de agosto de "+ splitrol[0];
        break
      case 9:
        this.fechaletras=splitrol[2]+" de septiembre de "+ splitrol[0];
        break
      case 10:
        this.fechaletras=splitrol[2]+" de octubre de "+ splitrol[0];
        break
      case 11:
        this.fechaletras=splitrol[2]+" de noviembre de "+ splitrol[0];
        break
      case 12:
        this.fechaletras=splitrol[2]+" de diciembre de "+ splitrol[0];
        break
      default:
    }
    //  console.log(this.fechaletras)
    }


    modalidadEntrevista(){
      var modalidad=(<HTMLInputElement>document.getElementById("cmbSiNo_modalidad")).value;

      if(modalidad=="Presencial"){
        this.presencial=1;
        this.virtual=0;
        this.modalidadlbl="Ubicación: "

     }
      if(modalidad=="Virtual"){
        this.presencial=0;
        this.virtual=1;
        this.modalidadlbl="Enlace Zoom: "
      }

      if(modalidad==""){
        this.presencial=0;
        this.virtual=0;
      }

      }

    enviarcorreosEntrevista(){
      var fechaEntrev=(<HTMLInputElement>document.getElementById("txt_fech_entrev")).value;
      var horaEntrev=(<HTMLInputElement>document.getElementById("txt_hora_entrev")).value;
      var modalidad=this.modalidadlbl+(<HTMLInputElement>document.getElementById("txt_modalidad_entrev")).value;


      let data: any;

      data = {
      fx: 'notificarEntrevista',
      d: {"fid":this.codigopostulatema,"fnombretema":this.nombretema,"ffecha":this.fechaletras,"fhora":horaEntrev,"fmodalidad":modalidad},
      dpro: 0,
      dus: 0,
      dcx: 1
      };

      this.encuestaserv.enviarcorreosparticipanteganador(data).subscribe(
      res => {
      let dataobj: any;
      dataobj = res;



      if (dataobj.data.success && dataobj.data.estado > 0)
      {



        "se ejecuto bien hacer algo aqui";

        }else{
      "se ejecuto mal hacer algo aqui"
        Swal.fire(
                  'Notificado!',
                  'El participante ha sido notificado con anterioridad.',
                  'success'

                  )

        }

      }, (err: HttpErrorResponse) => {
          "error general hacer algo aqui no llamo al servidor o un error grave en el servidor"
      if (err.error instanceof Error) {

      } else {

      }
      }
      );






    }


  onClickGuardarNotificacion(){
    let fechaentrevista=(<HTMLSelectElement>document.getElementById("txt_fech_entrev")).value;
    let fecha=(<HTMLSelectElement>document.getElementById("txt_fechanoti")).value;
    let observacion=(<HTMLSelectElement>document.getElementById("txtObservacion_noti")).value;
    let medio=(<HTMLSelectElement>document.getElementById("txt_medio_noti")).value;
    let siNo=(<HTMLSelectElement>document.getElementById("cmbSiNo_noti")).value;

    if(siNo=="Si"){
      let estado="NOTIFICADO";
        let data: any;
            data = {
            fx: 'actualizarnotificadoentrevista',
            d: {"ftutem_fecha_entrevista":fecha,"ftutem_fecha_entrevista_asigna":fechaentrevista
            ,"ftutem_medio_entrevista":medio,"ftutem_observacion_entrevista":observacion,"ftutem_entrevista_sino":siNo
            ,"ftutem_codigo":this.codigopostulatema,"ftutem_traid_postulante":this.codigopostula},
            dpro: 0,
            dus: 0,
            dcx: 1
            };

            this.encuestaserv.actualizarEstadoCalifica(data).subscribe(
              res => {
            let dataobj: any;
            dataobj = res;


            if (dataobj.data.success && dataobj.data.estado > 0)
            {
            "se ejecuto bien hacer algo aqui";
            //Notificar por correo
            this.enviarcorreosEntrevista();
            this.ParticipantesIdTemat(this.idtema);
            this.limpiarnotificacion();
            Swal.fire(
              'Notificado!',
              'Se ha notificado al participante.',
              'success'
              )

            }else{

          "se ejecuto mal hacer algo aqui"
            }

          }, (err: HttpErrorResponse) => {
               "error general hacer algo aqui no llamo al servidor o un error grave en el servidor"
           if (err.error instanceof Error) {

           } else {

           }
          }
        );

    }else{

      let estado="NOTIFICADO";
        let data: any;
            data = {
            fx: 'actualizarnotificadoentrevista',
            d: {"ftutem_fecha_entrevista":fecha,"ftutem_fecha_entrevista_asigna":fechaentrevista
            ,"ftutem_medio_entrevista":medio,"ftutem_observacion_entrevista":observacion,"ftutem_entrevista_sino":siNo
            ,"ftutem_codigo":this.codigopostulatema,"ftutem_traid_postulante":this.codigopostula},
            dpro: 0,
            dus: 0,
            dcx: 1
            };

            this.encuestaserv.actualizarEstadoCalifica(data).subscribe(
              res => {
            let dataobj: any;
            dataobj = res;


            if (dataobj.data.success && dataobj.data.estado > 0)
            {
            "se ejecuto bien hacer algo aqui";
            this.ParticipantesIdTemat(this.idtema);
            this.limpiarnotificacion();
            Swal.fire(
              'Guardado!',
              'Se ha guardado los datos correctamente.',
              'success'

              )
            }else{

          "se ejecuto mal hacer algo aqui"
            }

          }, (err: HttpErrorResponse) => {
               "error general hacer algo aqui no llamo al servidor o un error grave en el servidor"
           if (err.error instanceof Error) {

           } else {

           }
          }
        );


    }

  }

   //Editar Suministro
   onClickNotificar(nombre: string, codigopostular: string,codigoregistros: string) {
     this.cargarFechaHora();
    this.codigopostula=codigopostular;
    this.codigopostulatema=codigoregistros;
    (<HTMLSelectElement>document.getElementById("txt_asprirante_noti")).value = nombre;
    (<HTMLSelectElement>document.getElementById("txt_fechanoti")).value = this.fecha;

  }

  //Editar Suministro
  onClickCalificar(nombre: string, codigopostular: string,codigoregistros: string,notahv: any,codigocal_hv: string) {
    this.cargarFechaHora();
    this.codigopostula=codigopostular;
    this.codigopostulatema=codigoregistros;
    this.notahv_postulante=notahv*0.7;
    this.codnotahv_postulante=codigocal_hv;

    (<HTMLSelectElement>document.getElementById("txt_asprirante_calf")).value = nombre;
    (<HTMLSelectElement>document.getElementById("txt_fech_calf")).value = this.fecha;
    //console.log(codigoregistros)


  }

  cargarFechaHora() {
    var hoy = new Date();
    var dd = hoy.getDate();
    var mm = hoy.getMonth() + 1;
    var yyyy = hoy.getFullYear();
    var d = dd.toString();
    var m = mm.toString();
    if (dd < 10) {
      d = '0' + dd;
    }
    if (mm < 10) {
      m = '0' + mm;
    }
    var h = yyyy + '-' + m + '-' + d;
    var ho = hoy.getHours();
    var mi = hoy.getMinutes();
  var seg=hoy.getSeconds();
    var hos = ho.toString();
    var mis = mi.toString();
  var segu = seg.toString();
    if (ho < 10) {
      hos = '0' + hos;
    }
    if (mi < 10) {
      mis = '0' + mis;
    }
  if (seg < 10) {
    segu = '0' + seg;
    }
    var hora = hos + ':' + mis + ':00';

    //(<HTMLInputElement>document.getElementById("txt_fechasol")).value = h;
    //2023-04-25 11:48:24
  this.fecha=h+' '+hora;
  this.anio=dd+'_'+mm+'_'+yyyy;
  this.aniopost=yyyy+'/'


  }
}
