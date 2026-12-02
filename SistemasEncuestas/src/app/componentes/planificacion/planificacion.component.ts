import { Component, OnInit } from '@angular/core';
import { EncuestaService } from 'src/app/servicios/encuesta.service';
import { HttpErrorResponse,HttpEventType,HttpClient } from '@angular/common/http';
import Swal from 'sweetalert2';
import { CookieService } from "ngx-cookie-service";
import { RouterLink, Router } from '@angular/router';
import { AnyMxRecord } from 'dns';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-planificacion',
  templateUrl: './planificacion.component.html',
  styleUrls: ['./planificacion.component.css']
})
export class PlanificacionComponent implements OnInit {
  tematicas: any = [];
  users: any = [];
  idtema:any;
  nombretema:any;
  totalpostulantes:any=0;
  anio:any;
  aniopost:any;
  fecha:any;

  //envios
  fechaenvio:any;
  //codigos
  codigopostula:any;
  codigopostulatema:any;


  //codigos
  idpostulacion:any;
  idtutem:any;
  nombrepostulante:any;

  //fechas

  fechaletrasuno:any;
  fechaletrasdos:any;
  fechaletrastres:any;
  fechaletrascuatro:any;
  fechaletrascinco:any;
  fechaletrasseis:any;

  fechaletrasunoh:any;
  fechaletrasdosh:any;
  fechaletrastresh:any;
  fechaletrascuatroh:any;
  fechaletrascincoh:any;
  fechaletrasseish:any;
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
         fx: 'verpostulantesIdTemaPlanificacion',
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
       this.idpostulacion=this.users[0].tutem_traid_postulante;
       this.idtutem=this.users[0].tutem_codigo;
       this.nombrepostulante=this.users[0].nombres;
       this.fechaenvio=this.users[0].envio_fecha;

       (<HTMLInputElement>document.getElementById("txt_fech_envio")).value=this.users[0].envio_fecha;
    (<HTMLInputElement>document.getElementById("txt_medio_envio")).value=this.users[0].tutem_plan_envio_medio;
    (<HTMLSelectElement>document.getElementById("txt_uno_responsable")).value=this.users[0].tutem_plan_envio_resp_caluno;
    (<HTMLSelectElement>document.getElementById("txt_uno_fecha")).value=this.users[0].tutem_plan_envio_fecha_caluno;
    (<HTMLSelectElement>document.getElementById("txt_uno_fechah")).value=this.users[0].tutem_plan_envio_fecha_calunoh;
    (<HTMLSelectElement>document.getElementById("txt_dos_responsable")).value=this.users[0].tutem_plan_envio_resp_caldos;
    (<HTMLSelectElement>document.getElementById("txt_dos_fecha")).value=this.users[0].tutem_plan_envio_fecha_caldos;
    (<HTMLSelectElement>document.getElementById("txt_dos_fechah")).value=this.users[0].tutem_plan_envio_fecha_caldosh;
    (<HTMLSelectElement>document.getElementById("txt_tres_responsable")).value=this.users[0].tutem_plan_envio_resp_caltres;
    (<HTMLSelectElement>document.getElementById("txt_tres_fecha")).value=this.users[0].tutem_plan_envio_fecha_caltres;
    (<HTMLSelectElement>document.getElementById("txt_tres_fechah")).value=this.users[0].tutem_plan_envio_fecha_caltresh;
    (<HTMLSelectElement>document.getElementById("txt_cuatro_responsable")).value=this.users[0].tutem_plan_envio_resp_calcuatro;
    (<HTMLSelectElement>document.getElementById("txt_cuatro_fecha")).value=this.users[0].tutem_plan_envio_fecha_calcuatro;
    (<HTMLSelectElement>document.getElementById("txt_cuatro_fechah")).value=this.users[0].tutem_plan_envio_fecha_calcuatroh;
    (<HTMLSelectElement>document.getElementById("txt_cinco_responsable")).value=this.users[0].tutem_plan_envio_resp_calcinco;
    (<HTMLSelectElement>document.getElementById("txt_cinco_fecha")).value=this.users[0].tutem_plan_envio_fecha_calcinco;
    (<HTMLSelectElement>document.getElementById("txt_cinco_fechah")).value=this.users[0].tutem_plan_envio_fecha_calcincoh;
    (<HTMLSelectElement>document.getElementById("txt_seis_responsable")).value=this.users[0].tutem_plan_envio_resp_calseis;
    (<HTMLSelectElement>document.getElementById("txt_seis_fecha")).value=this.users[0].tutem_plan_envio_fecha_calseis;
    (<HTMLSelectElement>document.getElementById("txt_seis_fechah")).value=this.users[0].tutem_plan_envio_fecha_calseish;
          //devolucion
    (<HTMLInputElement>document.getElementById("txt_fechadevolucion")).value=this.users[0].devol_fecha;
      (<HTMLInputElement>document.getElementById("txt_medio_devolucion")).value=this.users[0].tutem_plan_devol_medio;

      //seguimiento

      (<HTMLInputElement>document.getElementById("txt_fech_seguim")).value=this.users[0].segui_fecha;
        (<HTMLInputElement>document.getElementById("txt_medio_seguim")).value=this.users[0].tutem_plan_segui_medio;
        (<HTMLInputElement>document.getElementById("txtObservacion_seguim")).value=this.users[0].tutem_plan_segui_observ;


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


  limpiarenvio(){
    (<HTMLInputElement>document.getElementById("txt_fech_envio")).value="";
    (<HTMLInputElement>document.getElementById("txt_medio_envio")).value="";
    (<HTMLSelectElement>document.getElementById("txt_uno_responsable")).value="";
    (<HTMLSelectElement>document.getElementById("txt_uno_fecha")).value="";
    (<HTMLSelectElement>document.getElementById("txt_uno_fechah")).value="";
    (<HTMLSelectElement>document.getElementById("txt_dos_responsable")).value="";
    (<HTMLSelectElement>document.getElementById("txt_dos_fecha")).value="";
    (<HTMLSelectElement>document.getElementById("txt_dos_fechah")).value="";
    (<HTMLSelectElement>document.getElementById("txt_tres_responsable")).value="";
    (<HTMLSelectElement>document.getElementById("txt_tres_fecha")).value="";
    (<HTMLSelectElement>document.getElementById("txt_tres_fechah")).value="";
    (<HTMLSelectElement>document.getElementById("txt_cuatro_responsable")).value="";
    (<HTMLSelectElement>document.getElementById("txt_cuatro_fecha")).value="";
    (<HTMLSelectElement>document.getElementById("txt_cuatro_fechah")).value="";
    (<HTMLSelectElement>document.getElementById("txt_cinco_responsable")).value="";
    (<HTMLSelectElement>document.getElementById("txt_cinco_fecha")).value="";
    (<HTMLSelectElement>document.getElementById("txt_cinco_fechah")).value="";
    (<HTMLSelectElement>document.getElementById("txt_seis_responsable")).value="";
    (<HTMLSelectElement>document.getElementById("txt_seis_fecha")).value="";
    (<HTMLSelectElement>document.getElementById("txt_seis_fechah")).value="";
    }

  onClickGuardarEnvio(){
    let fechaenvio=(<HTMLSelectElement>document.getElementById("txt_fech_envio")).value;
    let medio=(<HTMLSelectElement>document.getElementById("txt_medio_envio")).value;
    let resp_caluno=(<HTMLSelectElement>document.getElementById("txt_uno_responsable")).value;
    let fecha_caluno=(<HTMLSelectElement>document.getElementById("txt_uno_fecha")).value;
    let fecha_calunoh=(<HTMLSelectElement>document.getElementById("txt_uno_fechah")).value;
    let resp_caldos=(<HTMLSelectElement>document.getElementById("txt_dos_responsable")).value;
    let fecha_caldos=(<HTMLSelectElement>document.getElementById("txt_dos_fecha")).value;
    let fecha_caldosh=(<HTMLSelectElement>document.getElementById("txt_dos_fechah")).value;
    let resp_caltres=(<HTMLSelectElement>document.getElementById("txt_tres_responsable")).value;
    let fecha_caltres=(<HTMLSelectElement>document.getElementById("txt_tres_fecha")).value;
    let fecha_caltresh=(<HTMLSelectElement>document.getElementById("txt_tres_fechah")).value;
    let resp_calcuatro=(<HTMLSelectElement>document.getElementById("txt_cuatro_responsable")).value;
    let fecha_calcuatro=(<HTMLSelectElement>document.getElementById("txt_cuatro_fecha")).value;
    let fecha_calcuatroh=(<HTMLSelectElement>document.getElementById("txt_cuatro_fechah")).value;
    let resp_calcinco=(<HTMLSelectElement>document.getElementById("txt_cinco_responsable")).value;
    let fecha_calcinco=(<HTMLSelectElement>document.getElementById("txt_cinco_fecha")).value;
    let fecha_calcincoh=(<HTMLSelectElement>document.getElementById("txt_cinco_fechah")).value;
    let resp_calseis=(<HTMLSelectElement>document.getElementById("txt_seis_responsable")).value;
    let fecha_calseis=(<HTMLSelectElement>document.getElementById("txt_seis_fecha")).value;
    let fecha_calseish=(<HTMLSelectElement>document.getElementById("txt_seis_fechah")).value;
    //this.onClickGuardarEnvioHasta();

        let data: any;
            data = {
            fx: 'actualizarenvio',
            d: {"ftutem_plan_envio_fecha":fechaenvio,"ftutem_plan_envio_medio":medio,
            "ftutem_plan_envio_resp_caluno":resp_caluno,"ftutem_plan_envio_fecha_caluno":fecha_caluno,"ftutem_plan_envio_fecha_calunoh":fecha_calunoh,
            "ftutem_plan_envio_resp_caldos":resp_caldos,"ftutem_plan_envio_fecha_caldos":fecha_caldos,"ftutem_plan_envio_fecha_caldosh":fecha_caldosh,
            "ftutem_plan_envio_resp_caltres":resp_caltres,"ftutem_plan_envio_fecha_caltres":fecha_caltres,"ftutem_plan_envio_fecha_caltresh":fecha_caltresh,
            "ftutem_plan_envio_resp_calcuatro":resp_calcuatro,"ftutem_plan_envio_fecha_calcuatro":fecha_calcuatro,"ftutem_plan_envio_fecha_calcuatroh":fecha_calcuatroh,
            "ftutem_plan_envio_resp_calcinco":resp_calcinco,"ftutem_plan_envio_fecha_calcinco":fecha_calcinco,"ftutem_plan_envio_fecha_calcincoh":fecha_calcincoh,
            "ftutem_plan_envio_resp_calseis":resp_calseis,"ftutem_plan_envio_fecha_calseis":fecha_calseis,"ftutem_plan_envio_fecha_calseish":fecha_calseish,
            "ftutem_codigo":this.idtutem,"ftutem_traid_postulante":this.idpostulacion},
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
            //this.onClickGuardarEnvioHasta();
            Swal.fire(
              'Ingreso!',
              'Se ingreso correctamente la información.',
              'success'

              );
              this.ParticipantesIdTemat(this.idtema);
              this.notificarenvio();
              this.limpiarenvio();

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


    onClickGuardarEnvioHasta(){
      let fechaenvio=(<HTMLSelectElement>document.getElementById("txt_fech_envio")).value;
      let medio=(<HTMLSelectElement>document.getElementById("txt_medio_envio")).value;

      let resp_caluno=(<HTMLSelectElement>document.getElementById("txt_uno_responsable")).value;
      let fecha_caluno=(<HTMLSelectElement>document.getElementById("txt_uno_fecha")).value;
      let fecha_calunoh=(<HTMLSelectElement>document.getElementById("txt_uno_fechah")).value;
      let resp_caldos=(<HTMLSelectElement>document.getElementById("txt_dos_responsable")).value;
      let fecha_caldos=(<HTMLSelectElement>document.getElementById("txt_dos_fecha")).value;
      let fecha_caldosh=(<HTMLSelectElement>document.getElementById("txt_dos_fechah")).value;
      let resp_caltres=(<HTMLSelectElement>document.getElementById("txt_tres_responsable")).value;
      let fecha_caltres=(<HTMLSelectElement>document.getElementById("txt_tres_fecha")).value;
      let fecha_caltresh=(<HTMLSelectElement>document.getElementById("txt_tres_fechah")).value;
      let resp_calcuatro=(<HTMLSelectElement>document.getElementById("txt_cuatro_responsable")).value;
      let fecha_calcuatro=(<HTMLSelectElement>document.getElementById("txt_cuatro_fecha")).value;
      let fecha_calcuatroh=(<HTMLSelectElement>document.getElementById("txt_cuatro_fechah")).value;
      let resp_calcinco=(<HTMLSelectElement>document.getElementById("txt_cinco_responsable")).value;
      let fecha_calcinco=(<HTMLSelectElement>document.getElementById("txt_cinco_fecha")).value;
      let fecha_calcincoh=(<HTMLSelectElement>document.getElementById("txt_cinco_fechah")).value;
      let resp_calseis=(<HTMLSelectElement>document.getElementById("txt_seis_responsable")).value;
      let fecha_calseis=(<HTMLSelectElement>document.getElementById("txt_seis_fecha")).value;
      let fecha_calseish=(<HTMLSelectElement>document.getElementById("txt_seis_fechah")).value;

          let data: any;
              data = {
              fx: 'actualizarenviohasta',
              d: {
              "ftutem_plan_envio_fecha_calunoh":"2025-02-15",
              "ftutem_plan_envio_fecha_caldosh":"2025-02-15",
              "ftutem_codigo":3377,"ftutem_traid_postulante":1130},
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




    notificarenvio(){
      this.fechaUno();
      this.fechaUnoHasta();
      this.fechaDos();
      this.fechaDosHasta();
      this.fechaTres();
      this.fechaTresHasta();
      this.fechaCuatro();
      this.fechaCuatroHasta();
      this.fechaCinco();
      this.fechaCincoHasta();
      this.fechaSeis();
      this.fechaSeisHasta();

      let data: any;

      data = {
      fx: 'notificarEnvio',
      d: {"fidTema":this.idtema
      ,"ffecha_caluno":this.fechaletrasuno+this.fechaletrasunoh
      ,"ffecha_caldos":this.fechaletrasdos+this.fechaletrasdosh,
      "ffecha_caltres":this.fechaletrastres+this.fechaletrastresh
      ,"ffecha_calcuatro":this.fechaletrascuatro+this.fechaletrascuatroh
      ,"ffecha_calcinco":this.fechaletrascinco+this.fechaletrascincoh
      ,"ffecha_calseis":this.fechaletrasseis+this.fechaletrasseish},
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


        }

      }, (err: HttpErrorResponse) => {
          "error general hacer algo aqui no llamo al servidor o un error grave en el servidor"
      if (err.error instanceof Error) {

      } else {

      }
      }
      );






    }

    limpiardevolucion(){
      (<HTMLInputElement>document.getElementById("txt_fechadevolucion")).value="";
      (<HTMLInputElement>document.getElementById("txt_medio_devolucion")).value="";
      }


    onClickGuardarDevolucion(){
      let fechadevolucion=(<HTMLSelectElement>document.getElementById("txt_fechadevolucion")).value;
      let medio=(<HTMLSelectElement>document.getElementById("txt_medio_devolucion")).value;


            let data: any;
            data = {
            fx: 'actualizardevolucion',
            d: {"ftutem_plan_devol_fecha":fechadevolucion,"ftutem_plan_devol_medio":medio
            ,"ftutem_codigo":this.idtutem,"ftutem_traid_postulante":this.idpostulacion},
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
            Swal.fire(
              'Ingreso!',
              'Se ingreso correctamente la información.',
              'success'

              );
              this.ParticipantesIdTemat(this.idtema);
              this.limpiardevolucion();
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

      limpiarseguimiento(){
        (<HTMLInputElement>document.getElementById("txt_fech_seguim")).value="";
        (<HTMLInputElement>document.getElementById("txt_medio_seguim")).value="";
        (<HTMLInputElement>document.getElementById("txtObservacion_seguim")).value="";
        }


      onClickGuardarSeguimiento(){
        let fechaseguimiento=(<HTMLSelectElement>document.getElementById("txt_fech_seguim")).value;
        let medio=(<HTMLSelectElement>document.getElementById("txt_medio_seguim")).value;
        let observacion=(<HTMLSelectElement>document.getElementById("txtObservacion_seguim")).value;


              let data: any;
              data = {
              fx: 'actualizarseguimiento',
              d: {"ftutem_plan_segui_fecha":fechaseguimiento,"ftutem_plan_segui_medio":medio,"ftutem_plan_segui_observ":observacion
              ,"ftutem_codigo":this.idtutem,"ftutem_traid_postulante":this.idpostulacion},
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
              Swal.fire(
                'Ingreso!',
                'Se ingreso correctamente la información.',
                'success'

                );
                this.ParticipantesIdTemat(this.idtema);
                this.limpiarseguimiento();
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

   //enviar planificacion
  onClickenviar() {
    this.cargarFechaHora();
   (<HTMLSelectElement>document.getElementById("txt_asprirante_envio")).value = this.nombrepostulante;

   }

  //Editar Suministro
  onClickdevolver() {

    this.cargarFechaHora();

    (<HTMLSelectElement>document.getElementById("txt_asprirante_devolucion")).value = this.nombrepostulante;


  }


  //Editar Suministro
  onClickseguimiento() {
   // alert(codigopostular +' '+codigoregistros);
    this.cargarFechaHora();
    (<HTMLSelectElement>document.getElementById("txt_asprirante_seguim")).value = this.nombrepostulante;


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

    fechaUno(){
      var fechaUno=(<HTMLInputElement>document.getElementById("txt_uno_fecha")).value;
      //para la fecha
      var splitrol=fechaUno.split("-");
      var mm =Number(splitrol[1]);

      switch (mm) {
      case 1:
        this.fechaletrasuno=splitrol[2]+" de enero de "+ splitrol[0];
        break
      case 2:
        this.fechaletrasuno=splitrol[2]+" de febrero de "+ splitrol[0];
        break
      case 3:
        this.fechaletrasuno=splitrol[2]+" de marzo de "+ splitrol[0];
        break
      case 4:
        this.fechaletrasuno=splitrol[2]+" de abril de "+ splitrol[0];
        break
      case 5:
        this.fechaletrasuno=splitrol[2]+" de mayo de "+ splitrol[0];
        break
      case 6:
        this.fechaletrasuno=splitrol[2]+" de junio de "+ splitrol[0];
        break
      case 7:
        this.fechaletrasuno=splitrol[2]+" de julio de "+ splitrol[0];
        break
      case 8:
        this.fechaletrasuno=splitrol[2]+" de agosto de "+ splitrol[0];
        break
      case 9:
        this.fechaletrasuno=splitrol[2]+" de septiembre de "+ splitrol[0];
        break
      case 10:
        this.fechaletrasuno=splitrol[2]+" de octubre de "+ splitrol[0];
        break
      case 11:
        this.fechaletrasuno=splitrol[2]+" de noviembre de "+ splitrol[0];
        break
      case 12:
        this.fechaletrasuno=splitrol[2]+" de diciembre de "+ splitrol[0];
        break
      default:
    }

    }

    fechaUnoHasta(){
      var fechaUnoh=(<HTMLInputElement>document.getElementById("txt_uno_fechah")).value;
      //para la fecha
      if (fechaUnoh.toString() == "") {
        this.fechaletrasunoh="";
        }else{

      var splitrol=fechaUnoh.split("-");
      var mm =Number(splitrol[1]);

      switch (mm) {
      case 1:
        this.fechaletrasunoh=" al " +splitrol[2]+" de enero de "+ splitrol[0];
        break
      case 2:
        this.fechaletrasunoh=" al " +splitrol[2]+" de febrero de "+ splitrol[0];
        break
      case 3:
        this.fechaletrasunoh=" al " +splitrol[2]+" de marzo de "+ splitrol[0];
        break
      case 4:
        this.fechaletrasunoh=" al " +splitrol[2]+" de abril de "+ splitrol[0];
        break
      case 5:
        this.fechaletrasunoh=" al " +splitrol[2]+" de mayo de "+ splitrol[0];
        break
      case 6:
        this.fechaletrasunoh=" al " +splitrol[2]+" de junio de "+ splitrol[0];
        break
      case 7:
        this.fechaletrasunoh=" al " +splitrol[2]+" de julio de "+ splitrol[0];
        break
      case 8:
        this.fechaletrasunoh=" al " +splitrol[2]+" de agosto de "+ splitrol[0];
        break
      case 9:
        this.fechaletrasunoh=" al " +splitrol[2]+" de septiembre de "+ splitrol[0];
        break
      case 10:
        this.fechaletrasunoh=" al " +splitrol[2]+" de octubre de "+ splitrol[0];
        break
      case 11:
        this.fechaletrasunoh=" al " +splitrol[2]+" de noviembre de "+ splitrol[0];
        break
      case 12:
        this.fechaletrasunoh=" al " +splitrol[2]+" de diciembre de "+ splitrol[0];
        break
      default:
    }
    }

    }

    fechaDos(){
      var fechados=(<HTMLInputElement>document.getElementById("txt_dos_fecha")).value;
      //para la fecha
      var splitrol=fechados.split("-");
      var mm =Number(splitrol[1]);

      switch (mm) {
      case 1:
        this.fechaletrasdos=splitrol[2]+" de enero de "+ splitrol[0];
        break
      case 2:
        this.fechaletrasdos=splitrol[2]+" de febrero de "+ splitrol[0];
        break
      case 3:
        this.fechaletrasdos=splitrol[2]+" de marzo de "+ splitrol[0];
        break
      case 4:
        this.fechaletrasdos=splitrol[2]+" de abril de "+ splitrol[0];
        break
      case 5:
        this.fechaletrasdos=splitrol[2]+" de mayo de "+ splitrol[0];
        break
      case 6:
        this.fechaletrasdos=splitrol[2]+" de junio de "+ splitrol[0];
        break
      case 7:
        this.fechaletrasdos=splitrol[2]+" de julio de "+ splitrol[0];
        break
      case 8:
        this.fechaletrasdos=splitrol[2]+" de agosto de "+ splitrol[0];
        break
      case 9:
        this.fechaletrasdos=splitrol[2]+" de septiembre de "+ splitrol[0];
        break
      case 10:
        this.fechaletrasdos=splitrol[2]+" de octubre de "+ splitrol[0];
        break
      case 11:
        this.fechaletrasdos=splitrol[2]+" de noviembre de "+ splitrol[0];
        break
      case 12:
        this.fechaletrasdos=splitrol[2]+" de diciembre de "+ splitrol[0];
        break
      default:
    }
    }

    fechaDosHasta(){
      var fechaDosh=(<HTMLInputElement>document.getElementById("txt_dos_fechah")).value;
      //para la fecha
      if (fechaDosh.toString() == "") {
        this.fechaletrasdosh="";
        }else{

      var splitrol=fechaDosh.split("-");
      var mm =Number(splitrol[1]);

      switch (mm) {
      case 1:
        this.fechaletrasdosh=" al " +splitrol[2]+" de enero de "+ splitrol[0];
        break
      case 2:
        this.fechaletrasdosh=" al " +splitrol[2]+" de febrero de "+ splitrol[0];
        break
      case 3:
        this.fechaletrasdosh=" al " +splitrol[2]+" de marzo de "+ splitrol[0];
        break
      case 4:
        this.fechaletrasdosh=" al " +splitrol[2]+" de abril de "+ splitrol[0];
        break
      case 5:
        this.fechaletrasdosh=" al " +splitrol[2]+" de mayo de "+ splitrol[0];
        break
      case 6:
        this.fechaletrasdosh=" al " +splitrol[2]+" de junio de "+ splitrol[0];
        break
      case 7:
        this.fechaletrasdosh=" al " +splitrol[2]+" de julio de "+ splitrol[0];
        break
      case 8:
        this.fechaletrasdosh=" al " +splitrol[2]+" de agosto de "+ splitrol[0];
        break
      case 9:
        this.fechaletrasdosh=" al " +splitrol[2]+" de septiembre de "+ splitrol[0];
        break
      case 10:
        this.fechaletrasdosh=" al " +splitrol[2]+" de octubre de "+ splitrol[0];
        break
      case 11:
        this.fechaletrasdosh=" al " +splitrol[2]+" de noviembre de "+ splitrol[0];
        break
      case 12:
        this.fechaletrasdosh=" al " +splitrol[2]+" de diciembre de "+ splitrol[0];
        break
      default:
    }
    }

    }

    fechaTres(){
      var fechaTres=(<HTMLInputElement>document.getElementById("txt_tres_fecha")).value;
      //para la fecha
      var splitrol=fechaTres.split("-");
      var mm =Number(splitrol[1]);

      switch (mm) {
      case 1:
        this.fechaletrastres=splitrol[2]+" de enero de "+ splitrol[0];
        break
      case 2:
        this.fechaletrastres=splitrol[2]+" de febrero de "+ splitrol[0];
        break
      case 3:
        this.fechaletrastres=splitrol[2]+" de marzo de "+ splitrol[0];
        break
      case 4:
        this.fechaletrastres=splitrol[2]+" de abril de "+ splitrol[0];
        break
      case 5:
        this.fechaletrastres=splitrol[2]+" de mayo de "+ splitrol[0];
        break
      case 6:
        this.fechaletrastres=splitrol[2]+" de junio de "+ splitrol[0];
        break
      case 7:
        this.fechaletrastres=splitrol[2]+" de julio de "+ splitrol[0];
        break
      case 8:
        this.fechaletrastres=splitrol[2]+" de agosto de "+ splitrol[0];
        break
      case 9:
        this.fechaletrastres=splitrol[2]+" de septiembre de "+ splitrol[0];
        break
      case 10:
        this.fechaletrastres=splitrol[2]+" de octubre de "+ splitrol[0];
        break
      case 11:
        this.fechaletrastres=splitrol[2]+" de noviembre de "+ splitrol[0];
        break
      case 12:
        this.fechaletrastres=splitrol[2]+" de diciembre de "+ splitrol[0];
        break
      default:
    }

    }

    fechaTresHasta(){
      var fechaTresh=(<HTMLInputElement>document.getElementById("txt_tres_fechah")).value;
      //para la fecha
      if (fechaTresh.toString() == "") {
        this.fechaletrastresh="";
        }else{

      var splitrol=fechaTresh.split("-");
      var mm =Number(splitrol[1]);

      switch (mm) {
      case 1:
        this.fechaletrastresh=" al " +splitrol[2]+" de enero de "+ splitrol[0];
        break
      case 2:
        this.fechaletrastresh=" al " +splitrol[2]+" de febrero de "+ splitrol[0];
        break
      case 3:
        this.fechaletrastresh=" al " +splitrol[2]+" de marzo de "+ splitrol[0];
        break
      case 4:
        this.fechaletrastresh=" al " +splitrol[2]+" de abril de "+ splitrol[0];
        break
      case 5:
        this.fechaletrastresh=" al " +splitrol[2]+" de mayo de "+ splitrol[0];
        break
      case 6:
        this.fechaletrastresh=" al " +splitrol[2]+" de junio de "+ splitrol[0];
        break
      case 7:
        this.fechaletrastresh=" al " +splitrol[2]+" de julio de "+ splitrol[0];
        break
      case 8:
        this.fechaletrastresh=" al " +splitrol[2]+" de agosto de "+ splitrol[0];
        break
      case 9:
        this.fechaletrastresh=" al " +splitrol[2]+" de septiembre de "+ splitrol[0];
        break
      case 10:
        this.fechaletrastresh=" al " +splitrol[2]+" de octubre de "+ splitrol[0];
        break
      case 11:
        this.fechaletrastresh=" al " +splitrol[2]+" de noviembre de "+ splitrol[0];
        break
      case 12:
        this.fechaletrastresh=" al " +splitrol[2]+" de diciembre de "+ splitrol[0];
        break
      default:
    }
    }

    }

    fechaCuatro(){
      var fechaCuatro=(<HTMLInputElement>document.getElementById("txt_cuatro_fecha")).value;
      //para la fecha
      var splitrol=fechaCuatro.split("-");
      var mm =Number(splitrol[1]);

      switch (mm) {
      case 1:
        this.fechaletrascuatro=splitrol[2]+" de enero de "+ splitrol[0];
        break
      case 2:
        this.fechaletrascuatro=splitrol[2]+" de febrero de "+ splitrol[0];
        break
      case 3:
        this.fechaletrascuatro=splitrol[2]+" de marzo de "+ splitrol[0];
        break
      case 4:
        this.fechaletrascuatro=splitrol[2]+" de abril de "+ splitrol[0];
        break
      case 5:
        this.fechaletrascuatro=splitrol[2]+" de mayo de "+ splitrol[0];
        break
      case 6:
        this.fechaletrascuatro=splitrol[2]+" de junio de "+ splitrol[0];
        break
      case 7:
        this.fechaletrascuatro=splitrol[2]+" de julio de "+ splitrol[0];
        break
      case 8:
        this.fechaletrascuatro=splitrol[2]+" de agosto de "+ splitrol[0];
        break
      case 9:
        this.fechaletrascuatro=splitrol[2]+" de septiembre de "+ splitrol[0];
        break
      case 10:
        this.fechaletrascuatro=splitrol[2]+" de octubre de "+ splitrol[0];
        break
      case 11:
        this.fechaletrascuatro=splitrol[2]+" de noviembre de "+ splitrol[0];
        break
      case 12:
        this.fechaletrascuatro=splitrol[2]+" de diciembre de "+ splitrol[0];
        break
      default:
    }

    }

    fechaCuatroHasta(){
      var fechaCuatroh=(<HTMLInputElement>document.getElementById("txt_cuatro_fechah")).value;
      //para la fecha
      if (fechaCuatroh.toString() == "") {
        this.fechaletrascuatroh="";
        }else{

      var splitrol=fechaCuatroh.split("-");
      var mm =Number(splitrol[1]);

      switch (mm) {
      case 1:
        this.fechaletrascuatroh=" al " +splitrol[2]+" de enero de "+ splitrol[0];
        break
      case 2:
        this.fechaletrascuatroh=" al " +splitrol[2]+" de febrero de "+ splitrol[0];
        break
      case 3:
        this.fechaletrascuatroh=" al " +splitrol[2]+" de marzo de "+ splitrol[0];
        break
      case 4:
        this.fechaletrascuatroh=" al " +splitrol[2]+" de abril de "+ splitrol[0];
        break
      case 5:
        this.fechaletrascuatroh=" al " +splitrol[2]+" de mayo de "+ splitrol[0];
        break
      case 6:
        this.fechaletrascuatroh=" al " +splitrol[2]+" de junio de "+ splitrol[0];
        break
      case 7:
        this.fechaletrascuatroh=" al " +splitrol[2]+" de julio de "+ splitrol[0];
        break
      case 8:
        this.fechaletrascuatroh=" al " +splitrol[2]+" de agosto de "+ splitrol[0];
        break
      case 9:
        this.fechaletrascuatroh=" al " +splitrol[2]+" de septiembre de "+ splitrol[0];
        break
      case 10:
        this.fechaletrascuatroh=" al " +splitrol[2]+" de octubre de "+ splitrol[0];
        break
      case 11:
        this.fechaletrascuatroh=" al " +splitrol[2]+" de noviembre de "+ splitrol[0];
        break
      case 12:
        this.fechaletrascuatroh=" al " +splitrol[2]+" de diciembre de "+ splitrol[0];
        break
      default:
    }
    }

    }

    fechaCinco(){
      var fechaCinco=(<HTMLInputElement>document.getElementById("txt_cinco_fecha")).value;
      //para la fecha
      var splitrol=fechaCinco.split("-");
      var mm =Number(splitrol[1]);

      switch (mm) {
      case 1:
        this.fechaletrascinco=splitrol[2]+" de enero de "+ splitrol[0];
        break
      case 2:
        this.fechaletrascinco=splitrol[2]+" de febrero de "+ splitrol[0];
        break
      case 3:
        this.fechaletrascinco=splitrol[2]+" de marzo de "+ splitrol[0];
        break
      case 4:
        this.fechaletrascinco=splitrol[2]+" de abril de "+ splitrol[0];
        break
      case 5:
        this.fechaletrascinco=splitrol[2]+" de mayo de "+ splitrol[0];
        break
      case 6:
        this.fechaletrascinco=splitrol[2]+" de junio de "+ splitrol[0];
        break
      case 7:
        this.fechaletrascinco=splitrol[2]+" de julio de "+ splitrol[0];
        break
      case 8:
        this.fechaletrascinco=splitrol[2]+" de agosto de "+ splitrol[0];
        break
      case 9:
        this.fechaletrascinco=splitrol[2]+" de septiembre de "+ splitrol[0];
        break
      case 10:
        this.fechaletrascinco=splitrol[2]+" de octubre de "+ splitrol[0];
        break
      case 11:
        this.fechaletrascinco=splitrol[2]+" de noviembre de "+ splitrol[0];
        break
      case 12:
        this.fechaletrascinco=splitrol[2]+" de diciembre de "+ splitrol[0];
        break
      default:
    }
    }

    fechaCincoHasta(){
      var fechaCincoh=(<HTMLInputElement>document.getElementById("txt_cinco_fechah")).value;
      //para la fecha
      if (fechaCincoh.toString() == "") {
        this.fechaletrascincoh="";
        }else{

      var splitrol=fechaCincoh.split("-");
      var mm =Number(splitrol[1]);

      switch (mm) {
      case 1:
        this.fechaletrascincoh=" al " +splitrol[2]+" de enero de "+ splitrol[0];
        break
      case 2:
        this.fechaletrascincoh=" al " +splitrol[2]+" de febrero de "+ splitrol[0];
        break
      case 3:
        this.fechaletrascincoh=" al " +splitrol[2]+" de marzo de "+ splitrol[0];
        break
      case 4:
        this.fechaletrascincoh=" al " +splitrol[2]+" de abril de "+ splitrol[0];
        break
      case 5:
        this.fechaletrascincoh=" al " +splitrol[2]+" de mayo de "+ splitrol[0];
        break
      case 6:
        this.fechaletrascincoh=" al " +splitrol[2]+" de junio de "+ splitrol[0];
        break
      case 7:
        this.fechaletrascincoh=" al " +splitrol[2]+" de julio de "+ splitrol[0];
        break
      case 8:
        this.fechaletrascincoh=" al " +splitrol[2]+" de agosto de "+ splitrol[0];
        break
      case 9:
        this.fechaletrascincoh=" al " +splitrol[2]+" de septiembre de "+ splitrol[0];
        break
      case 10:
        this.fechaletrascincoh=" al " +splitrol[2]+" de octubre de "+ splitrol[0];
        break
      case 11:
        this.fechaletrascincoh=" al " +splitrol[2]+" de noviembre de "+ splitrol[0];
        break
      case 12:
        this.fechaletrascincoh=" al " +splitrol[2]+" de diciembre de "+ splitrol[0];
        break
      default:
    }
    }

    }

    fechaSeis(){
      var fechaSeis=(<HTMLInputElement>document.getElementById("txt_seis_fecha")).value;
      //para la fecha
      var splitrol=fechaSeis.split("-");
      var mm =Number(splitrol[1]);

      switch (mm) {
      case 1:
        this.fechaletrasseis=splitrol[2]+" de enero de "+ splitrol[0];
        break
      case 2:
        this.fechaletrasseis=splitrol[2]+" de febrero de "+ splitrol[0];
        break
      case 3:
        this.fechaletrasseis=splitrol[2]+" de marzo de "+ splitrol[0];
        break
      case 4:
        this.fechaletrasseis=splitrol[2]+" de abril de "+ splitrol[0];
        break
      case 5:
        this.fechaletrasseis=splitrol[2]+" de mayo de "+ splitrol[0];
        break
      case 6:
        this.fechaletrasseis=splitrol[2]+" de junio de "+ splitrol[0];
        break
      case 7:
        this.fechaletrasseis=splitrol[2]+" de julio de "+ splitrol[0];
        break
      case 8:
        this.fechaletrasseis=splitrol[2]+" de agosto de "+ splitrol[0];
        break
      case 9:
        this.fechaletrasseis=splitrol[2]+" de septiembre de "+ splitrol[0];
        break
      case 10:
        this.fechaletrasseis=splitrol[2]+" de octubre de "+ splitrol[0];
        break
      case 11:
        this.fechaletrasseis=splitrol[2]+" de noviembre de "+ splitrol[0];
        break
      case 12:
        this.fechaletrasseis=splitrol[2]+" de diciembre de "+ splitrol[0];
        break
      default:
    }
    }

    fechaSeisHasta(){
      var fechaSeish=(<HTMLInputElement>document.getElementById("txt_seis_fechah")).value;
      //para la fecha
      if (fechaSeish.toString() == "") {
        this.fechaletrasseish="";
        }else{

      var splitrol=fechaSeish.split("-");
      var mm =Number(splitrol[1]);

      switch (mm) {
      case 1:
        this.fechaletrasseish=" al " +splitrol[2]+" de enero de "+ splitrol[0];
        break
      case 2:
        this.fechaletrasseish=" al " +splitrol[2]+" de febrero de "+ splitrol[0];
        break
      case 3:
        this.fechaletrasseish=" al " +splitrol[2]+" de marzo de "+ splitrol[0];
        break
      case 4:
        this.fechaletrasseish=" al " +splitrol[2]+" de abril de "+ splitrol[0];
        break
      case 5:
        this.fechaletrasseish=" al " +splitrol[2]+" de mayo de "+ splitrol[0];
        break
      case 6:
        this.fechaletrasseish=" al " +splitrol[2]+" de junio de "+ splitrol[0];
        break
      case 7:
        this.fechaletrasseish=" al " +splitrol[2]+" de julio de "+ splitrol[0];
        break
      case 8:
        this.fechaletrasseish=" al " +splitrol[2]+" de agosto de "+ splitrol[0];
        break
      case 9:
        this.fechaletrasseish=" al " +splitrol[2]+" de septiembre de "+ splitrol[0];
        break
      case 10:
        this.fechaletrasseish=" al " +splitrol[2]+" de octubre de "+ splitrol[0];
        break
      case 11:
        this.fechaletrasseish=" al " +splitrol[2]+" de noviembre de "+ splitrol[0];
        break
      case 12:
        this.fechaletrasseish=" al " +splitrol[2]+" de diciembre de "+ splitrol[0];
        break
      default:
    }
    }

    }


}
