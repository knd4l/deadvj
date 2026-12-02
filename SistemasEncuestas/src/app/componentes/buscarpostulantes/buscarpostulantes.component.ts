import { Component, OnInit } from '@angular/core';
import { EncuestaService } from 'src/app/servicios/encuesta.service';
import { HttpErrorResponse,HttpEventType,HttpClient } from '@angular/common/http';
import Swal from 'sweetalert2';
import { CookieService } from "ngx-cookie-service";
import { RouterLink, Router } from '@angular/router';
@Component({
  selector: 'app-buscarpostulantes',
  templateUrl: './buscarpostulantes.component.html',
  styleUrls: ['./buscarpostulantes.component.css']
})
export class BuscarpostulantesComponent implements OnInit {
  ideLogeado:any;
  tematicas: any = [];
  totalpostulantes:any=0;
  users: any = [];
  nombretema:any="- Seleccione -";
  idtema:any;
  usuariovista: any = [];
  //valores de la ventana
  docIdentidad:any="";
  nombresVent:any;
  tituloTercerVent:any;
  tituloCuartoVent:any;
  tituloAdicionalVent:any;
  docenteVent:any;
  docenterelVent:any;
  expCapacitacionVent:any;
  tiempoExpvent:any;
  fecharegistr:any;
  temAplicadasVent: any = [];

  constructor(public CookieService:CookieService,private encuestaserv: EncuestaService,private http: HttpClient,public router: Router) { }

  ngOnInit(): void {
    this.cargarTematicas();
  }
  ParticipantesIdTemat(valor:any){
    // this.actas=this.actasAux;

      let data: any;

         data = {
         fx: 'buscarpostulantesIdTema',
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

  consultaporSeleccion(){
    var tematica=(<HTMLInputElement>document.getElementById("cmbtematica")).value;
   let splitrol = tematica.split("-");
   this.idtema =splitrol[0];
   this.nombretema=splitrol[1];
   if(this.idtema==""){
     this.nombretema="- Seleccione -";
     this.totalpostulantes=0;
     this.users=[];
   }else if(this.idtema!=""){

    this.ParticipantesIdTemat(this.idtema);
  }

  }

  cargarDatosPostulantes(valor: any){
   // alert(valor);
   let data: any;

		    data = {
		    fx: 'verPostulantesid',
		    d: {"fid":valor},
		    dpro: 0,
		    dus: 0,
		    dcx: 1
		    };

		    this.encuestaserv.getDatosPostulante(data).subscribe(
          res => {
		    let dataobj: any;
		    dataobj = res;


		    if (dataobj.data.success && dataobj.data.estado > 0)
		    {
				"se ejecuto bien hacer algo aqui";
        this.usuariovista=dataobj.data.item;
        this.nombresVent=this.usuariovista[0].tranombres;
        this.tituloTercerVent=this.usuariovista[0].tratitulo_tercer;
        this.tituloCuartoVent=this.usuariovista[0].tratitulo_cuarto;
        this.tituloAdicionalVent=this.usuariovista[0].tratitulo_adicional;
        this.docenteVent=this.usuariovista[0].tradocente;
        this.docenterelVent=this.usuariovista[0].trarelacion
        this.expCapacitacionVent=this.usuariovista[0].traexperiencia_capacitacion;
        this.tiempoExpvent=this.usuariovista[0].tratiempo_experiencia;
        this.fecharegistr=this.usuariovista[0].tra_fecha_registro;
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

  cargarTematicasPostulante(valor: any){
    let data: any;

		    data = {
		    fx: 'verTematicasPostulanteid',
		    d: {"fid":valor},
		    dpro: 0,
		    dus: 0,
		    dcx: 1
		    };

		    this.encuestaserv.getTematicasPostulante(data).subscribe(
          res => {
		    let dataobj: any;
		    dataobj = res;


		    if (dataobj.data.success && dataobj.data.estado > 0)
		    {
				"se ejecuto bien hacer algo aqui";
        this.temAplicadasVent=dataobj.data.item;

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

  buscarUsuariosCedApeCorr(evt: any){
    // this.actas=this.actasAux;
     let value = (<HTMLInputElement>document.getElementById("txt_inputcedApecor")).value;
     if(value.length>3){
     let data: any;

         data = {
         fx: 'verUsuariosCedulaApeCorreo',
         d: {"fid":value},
         dpro: 0,
         dus: 0,
         dcx: 1
         };

         this.encuestaserv.getUsuarioIdApeCorr(data).subscribe(
         res => {
         let dataobjm: any;
         dataobjm = res;


         if (dataobjm.data.success && dataobjm.data.estado > 0)
         {
           "se ejecuto bien hacer algo aqui";

       this.users=dataobjm.data.item;
      // (<HTMLInputElement>document.getElementById("crearUsuariomodal")).style.display="none";
         }else{
          this.users=[];
   "se ejecuto mal hacer algo aqui";
           }

         }, (err: HttpErrorResponse) => {
            "error general hacer algo aqui no llamo al servidor o un error grave en el servidor"
        if (err.error instanceof Error) {

        } else {

        }
         }
       );
      }else{
        this.users= [];

      }
     }
}//fin
