import { Component, OnInit } from '@angular/core';
import { EncuestaService } from 'src/app/servicios/encuesta.service';
import { HttpErrorResponse,HttpEventType,HttpClient } from '@angular/common/http';
import Swal from 'sweetalert2';
import { CookieService } from "ngx-cookie-service";
import { RouterLink, Router } from '@angular/router';
import { AnyMxRecord } from 'dns';
import { DomSanitizer } from '@angular/platform-browser';
import { Console } from 'console';
import { firstValueFrom } from 'rxjs';
@Component({
  selector: 'app-calificarpostulante',
  templateUrl: './calificarpostulante.component.html',
  styleUrls: ['./calificarpostulante.component.css']
})
export class CalificarpostulanteComponent implements OnInit {
  usuarioLogeado: any = [];
  ideLogeado:any;
  pages: number=0;
  tematicas: any = [];
  totalpostulantes:any=0;
  users: any = [];
  usersAux: any = [];
  usuarioSeleccionado: any = [];
  usuarioSeleccionadoPrinc: any = [];
  usuarioDocumentos: any = [];
  usuarioNotasSeleccionado: any = [];
  datosgenerales: any = [];
  terna: any = [];
  ganador: any = [];
  index:number=1;
  idtema:any="";
  idtema_tut:any;
  celuPostulante:any;
  nombrePostulante:any;
  correoPostulante:any;
  ternadato:any="";
  ternadato1:any="";
  ternadato2:any="";
  ternadato3:any="";

  ganadordato1:any="";
  ganadordatoN1:any="";

  ternadatoN1:any="";
  ternadatoN2:any="";
  ternadatoN3:any="";
  nombretema:any="- Seleccione -";

  fechasNotificados:any = [];
  fechatodos:any="";
  fechaterna:any="";
  fechaganador:any="";
  cargahorariaObs:any="";
  fechaelaboraObs:any="";
  observaObs:any="";
  numeronotificado:any=0;
  //Para ver notas
  cedulaNotapostul:any="";
  celuNotaPostulante:any="";
  nombreNotaPostulante:any="";
  correoNotaPostulante:any="";
  tit_areaN:any="";
  tit_observacionN:any="";
  exp_instructorN:any="";
  exp_inst_observacionN:any="";

  exp_plataformasN:any="";
  exp_platf_observacionN:any="";
  exp_laboralN:any="";
  exp_lab_observacionN:any="";

  act_areaN:any="";
  act_area_observacionN:any="";
  tutem_fecha_registroN:any="";
  carga_horaN:any="";
  total_postulanteN:any="";
  traid_postulanteN:any="";

  idDocenteSn:any="";
  idExperirenciaSN:any="";
  viewLista:any=false;
  viewCalificar:any=false;
  viewreCalificar:any=false;
  viewverCalificacion:any=false;
  cedulapostul:any;
  totalpuntaje:any=0;
  totalpuntajere:any=0;
  fecha:any;
  rol_usuario:any;

  idpostulacion:any;

  //para archivos
  valorHV:any= '';
  valorHVpdf:any='';
  valorHVPrinc:any='';
  valorHVpdfPrinc:any='';

  valorPres:any= '';
  valorPrespdf:any='';

  valorVirt:any= '';
  valorVirtpdf:any='';

  usersCorreo:any= [];
  dat:any;

  constructor(public CookieService:CookieService,private encuestaserv: EncuestaService,private http: HttpClient,public router: Router,private sanitizer: DomSanitizer) { }

  ngOnInit(): void {
    this.ideLogeado=this.CookieService.get('usuario');
   if(this.ideLogeado==""){
    this.router.navigate(['/','ingreso']);
  }else{
    this.checkLogeado();
    this.cargarTematicas();
    this.viewLista=true

   // this.ParticipantesIdTemat();
  }
  this.rol_usuario=(this.CookieService.get('rol_usuario'));
  }

  calificarVista(usuariocedula:any, usuarioid:any){
    this.cedulapostul=usuariocedula;
    this.idtema_tut=usuarioid;
    this.verPostulanteSeleccionado(usuarioid,usuariocedula);
    this.viewLista=false;
    this.viewverCalificacion=false;
    this.viewCalificar=true;
  }
  recalificarVista(usuariocedula:any, usuarioid:any){

    this.cedulapostul=usuariocedula;
    this.idtema_tut=usuarioid;
    this.verNotasPostulanteSeleccionado(usuarioid,usuariocedula);
    this.viewLista=false;
    this.viewverCalificacion=false;
    this.viewCalificar=false;
    this.viewreCalificar=true;
  }

  verHojaVidaPrincipal(adjunto:any){
    this.valorHVPrinc=(adjunto);
         this.valorHVpdfPrinc=this.sanitizer.bypassSecurityTrustResourceUrl('https://deadv.uta.edu.ec/DEaDV_Proyectos/convocatoria/2023/'+this.valorHVPrinc);

   // this.verPostulanteSeleccionado(usuarioid,usuariocedula);


  }

  verFormularioPDF1(cedpostulante: any,idtematica: any){
    //window.open("http://educaciononline.uta.edu.ec/deadvrengex/visor.xhtml?prpnm=2023/convocatoria/calificacion/calificacionpostulante&rpredirect=true&prpeo=pdf&prptit=&cn=convocatoria&idpostulante="+cedpostulante+"&idtematica="+idtematica+"", "_blank");
    window.open("https://deadv.uta.edu.ec/repomanv5/visor.xhtml?prpnm=2023/convocatoria/calificacionV3/calificacionpostulanteV3&rpredirect=true&prpeo=pdf&prptit=&cn=mconvocatoria&idpostulante=1803459021&idtematica=192", "_blank");
	}

  verFormularioPDF(cedpostulante: any, idtematica: any) {
    const url = `https://deadv.uta.edu.ec/repomanv5/visor.xhtml?prpnm=2023/convocatoria/calificacionV3/calificacionpostulanteV3&rpredirect=true&prpeo=pdf&prptit=&cn=mconvocatoria&idpostulante=${cedpostulante}&idtematica=${idtematica}`;
    window.open(url, '_blank');
  }


  recalificarPostulante(cedpostulante: any,idtematica: any){
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: 'btn btn-success',
        cancelButton: 'btn btn-danger'
      },
      buttonsStyling: false
    })
    Swal.fire({
      title: 'Recalificar postulante',
      text: "Desea recalificar al postulate!",
      icon: 'success',
      showCancelButton: true,
      customClass: {
        confirmButton: 'btn btn-success',
        cancelButton: 'btn btn-danger'
        },
      cancelButtonColor: '#d33',
      confirmButtonText: 'Si, recalificar!',
      cancelButtonText: 'No, cerrar!',
      reverseButtons: true

      }).then((result) => {
      if (result.isConfirmed) {
    let estado=1;
     let data: any;
         data = {
         fx: 'actualizarEstadoRecalificado',
         d: {"fxidtcedula":cedpostulante,"fxidttutem":idtematica,"fxtutem_recalifica":estado},
         dpro: 0,
         dus: 0,
         dcx: 1
         };

         this.encuestaserv.actualizarEstadoRecalifica(data).subscribe(
           res => {
         let dataobj: any;
         dataobj = res;


         if (dataobj.data.success && dataobj.data.estado > 0)
         {
         "se ejecuto bien hacer algo aqui";
         this.visualizacionDatosGuardados();

         }else{

       "se ejecuto mal hacer algo aqui"
         }

       }, (err: HttpErrorResponse) => {
            "error general hacer algo aqui no llamo al servidor o un error grave en el servidor"
        if (err.error instanceof Error) {

        } else {

        }
       }
     );//fin
     swalWithBootstrapButtons.fire(
      'Actualizado!',
      'El participante puede ser recalificado.',
      'success'
    )

  }})


 }

 estadoRecalificadoPostulante(cedpostulante: any,idtematica: any){
   let estado=0;
   let data: any;
       data = {
       fx: 'actualizarEstadoRecalificado',
       d: {"fxidtcedula":cedpostulante,"fxidttutem":idtematica,"fxtutem_recalifica":estado},
       dpro: 0,
       dus: 0,
       dcx: 1
       };

       this.encuestaserv.actualizarEstadoRecalifica(data).subscribe(
         res => {
       let dataobj: any;
       dataobj = res;


       if (dataobj.data.success && dataobj.data.estado > 0)
       {
       "se ejecuto bien hacer algo aqui";
       this.visualizacionDatosGuardados();

       }else{

     "se ejecuto mal hacer algo aqui"
       }

     }, (err: HttpErrorResponse) => {
          "error general hacer algo aqui no llamo al servidor o un error grave en el servidor"
      if (err.error instanceof Error) {

      } else {

      }
     }
   );//fin

}

  vercalificacionVista(usuariocedula:any, usuarioid:any){
    this.cedulapostul=usuariocedula;
    this.idtema_tut=usuarioid;
    this.verNotasPostulanteSeleccionado(usuarioid,usuariocedula);
    this.viewLista=false;
    this.viewverCalificacion=true;
    this.viewCalificar=false;
  }

  cancelarcalificarVista(){
    this.viewLista=true;
    this.viewCalificar=false;
    this.viewreCalificar=false;
    this.viewverCalificacion=false;
    this.totalpuntaje=0;
    this.valorHV= '';
    this.valorPres= '';
    this.valorVirt= '';
  }

  cerraDespuesGuardado(){
    this.viewLista=true;
    this.viewCalificar=false;
    this.viewreCalificar=false;
    this.usuarioSeleccionado= [];
    this.totalpuntaje=0;
    this.valorHV= '';
    this.valorPres= '';
    this.valorVirt= '';
  }
  controlCargaHoraria(){
    var carga_horaria = (<HTMLInputElement>document.getElementById("txt_carga_horaria")).value;
    if(Number(carga_horaria) <0 || carga_horaria=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La carga horaria debe ser mayor a 0',
        denyButtonText: `Aceptar`
      });
      carga_horaria='';
      (<HTMLInputElement>document.getElementById("txt_carga_horaria")).value='';
    }
  }

  controlCargaHorariaObs(){
    var carga_horariaobs = (<HTMLInputElement>document.getElementById("txt_carga_horariaobs")).value;
    if(Number(carga_horariaobs) <0 || carga_horariaobs=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La carga horaria debe ser mayor a 0',
        denyButtonText: `Aceptar`
      });
      carga_horariaobs='';
      (<HTMLInputElement>document.getElementById("txt_carga_horariaobs")).value='';
    }
  }
  //sumar notas califica
  sumarNotaPostulante(){
    var nota_titulo_afin = (<HTMLInputElement>document.getElementById("txtNota_titulo_afin")).value;
    if(Number(nota_titulo_afin)>30 || Number(nota_titulo_afin) <0 || nota_titulo_afin=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 30!',
        denyButtonText: `Aceptar`
      });
      nota_titulo_afin='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afin")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinHV")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinPres")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinHV")).value=nota_titulo_afin;
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinPres")).value=nota_titulo_afin;
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinVirt")).value=nota_titulo_afin;
    }
    var nota_exper_inst = (<HTMLInputElement>document.getElementById("txtNota_exper_inst")).value;
    if(Number(nota_exper_inst)>40 || Number(nota_exper_inst) <0 || nota_exper_inst=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 40!',
        denyButtonText: `Aceptar`
      });
      nota_exper_inst='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_inst")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_instHV")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_instPres")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_instVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_exper_instHV")).value=nota_exper_inst;
      (<HTMLInputElement>document.getElementById("txtNota_exper_instPres")).value=nota_exper_inst;
      (<HTMLInputElement>document.getElementById("txtNota_exper_instVirt")).value=nota_exper_inst;
    }
    var nota_exper_platf = (<HTMLInputElement>document.getElementById("txtNota_exper_platf")).value;
    if(Number(nota_exper_platf)>10 || Number(nota_exper_platf) <0 || nota_exper_platf=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 10!',
        denyButtonText: `Aceptar`
      });
      nota_exper_platf='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platf")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfHV")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfPres")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfHV")).value=nota_exper_platf;
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfPres")).value=nota_exper_platf;
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfVirt")).value=nota_exper_platf;
    }
    var nota_exper_labor = (<HTMLInputElement>document.getElementById("txtNota_exper_labor")).value;
    if(Number(nota_exper_labor)>20 || Number(nota_exper_labor) <0 || nota_exper_labor=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 20!',
        denyButtonText: `Aceptar`
      });
      nota_exper_labor='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_labor")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborHV")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborPres")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborHV")).value=nota_exper_labor;
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborPres")).value=nota_exper_labor;
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborVirt")).value=nota_exper_labor;
    }
    var nota_actlz_area = (<HTMLInputElement>document.getElementById("txtNota_actlz_area")).value;
    if(Number(nota_actlz_area)>10 || Number(nota_actlz_area) <0 || nota_actlz_area=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 10!',
        denyButtonText: `Aceptar`
      });
      nota_actlz_area='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_area")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaHV")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaPres")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaHV")).value=nota_actlz_area;
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaPres")).value=nota_actlz_area;
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaVirt")).value=nota_actlz_area;
    }
    this.totalpuntaje=Number(nota_titulo_afin)+Number(nota_exper_inst)+Number(nota_exper_platf)+Number(nota_exper_labor)+Number(nota_actlz_area);
  }

  sumarNotaPostulanteVentHV(){
    var nota_titulo_afin = (<HTMLInputElement>document.getElementById("txtNota_titulo_afinHV")).value;
    if(Number(nota_titulo_afin)>30 || Number(nota_titulo_afin) <0 || nota_titulo_afin=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 30!',
        denyButtonText: `Aceptar`
      });
      nota_titulo_afin='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinHV")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afin")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinPres")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afin")).value=nota_titulo_afin;
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinPres")).value=nota_titulo_afin;
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinVirt")).value=nota_titulo_afin;
    }
    var nota_exper_inst = (<HTMLInputElement>document.getElementById("txtNota_exper_instHV")).value;
    if(Number(nota_exper_inst)>40 || Number(nota_exper_inst) <0 || nota_exper_inst=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 40!',
        denyButtonText: `Aceptar`
      });
      nota_exper_inst='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_instHV")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_inst")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_instPres")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_instVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_exper_inst")).value=nota_exper_inst;
      (<HTMLInputElement>document.getElementById("txtNota_exper_instPres")).value=nota_exper_inst;
      (<HTMLInputElement>document.getElementById("txtNota_exper_instVirt")).value=nota_exper_inst;
    }
    var nota_exper_platf = (<HTMLInputElement>document.getElementById("txtNota_exper_platfHV")).value;
    if(Number(nota_exper_platf)>10 || Number(nota_exper_platf) <0 || nota_exper_platf=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 10!',
        denyButtonText: `Aceptar`
      });
      nota_exper_platf='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfHV")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platf")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfVirt")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfPres")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_exper_platf")).value=nota_exper_platf;
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfVirt")).value=nota_exper_platf;
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfPres")).value=nota_exper_platf;
    }
    var nota_exper_labor = (<HTMLInputElement>document.getElementById("txtNota_exper_laborHV")).value;
    if(Number(nota_exper_labor)>20 || Number(nota_exper_labor) <0 || nota_exper_labor=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 20!',
        denyButtonText: `Aceptar`
      });
      nota_exper_labor='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborHV")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_labor")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborPres")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_exper_labor")).value=nota_exper_labor;
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborPres")).value=nota_exper_labor;
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborVirt")).value=nota_exper_labor;
    }
    var nota_actlz_area = (<HTMLInputElement>document.getElementById("txtNota_actlz_areaHV")).value;
    if(Number(nota_actlz_area)>10 || Number(nota_actlz_area) <0 || nota_actlz_area=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 10!',
        denyButtonText: `Aceptar`
      });
      nota_actlz_area='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaHV")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_area")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaPres")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_actlz_area")).value=nota_actlz_area;
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaPres")).value=nota_actlz_area;
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaVirt")).value=nota_actlz_area;
    }
    this.totalpuntaje=Number(nota_titulo_afin)+Number(nota_exper_inst)+Number(nota_exper_platf)+Number(nota_exper_labor)+Number(nota_actlz_area);
  }

  sumarNotaPostulanteVentPres(){
    var nota_titulo_afin = (<HTMLInputElement>document.getElementById("txtNota_titulo_afinPres")).value;
    if(Number(nota_titulo_afin)>30 || Number(nota_titulo_afin) <0 || nota_titulo_afin=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 30!',
        denyButtonText: `Aceptar`
      });
      nota_titulo_afin='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinPres")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afin")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinHV")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afin")).value=nota_titulo_afin;
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinHV")).value=nota_titulo_afin;
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinVirt")).value=nota_titulo_afin;
    }
    var nota_exper_inst = (<HTMLInputElement>document.getElementById("txtNota_exper_instPres")).value;
    if(Number(nota_exper_inst)>40 || Number(nota_exper_inst) <0 || nota_exper_inst=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 40!',
        denyButtonText: `Aceptar`
      });
      nota_exper_inst='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_instPres")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_inst")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_instHV")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_instVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_exper_inst")).value=nota_exper_inst;
      (<HTMLInputElement>document.getElementById("txtNota_exper_instHV")).value=nota_exper_inst;
      (<HTMLInputElement>document.getElementById("txtNota_exper_instVirt")).value=nota_exper_inst;
    }
    var nota_exper_platf = (<HTMLInputElement>document.getElementById("txtNota_exper_platfPres")).value;
    if(Number(nota_exper_platf)>10 || Number(nota_exper_platf) <0 || nota_exper_platf=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 10!',
        denyButtonText: `Aceptar`
      });
      nota_exper_platf='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfPres")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platf")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfHV")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_exper_platf")).value=nota_exper_platf;
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfHV")).value=nota_exper_platf;
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfVirt")).value=nota_exper_platf;
    }
    var nota_exper_labor = (<HTMLInputElement>document.getElementById("txtNota_exper_laborPres")).value;
    if(Number(nota_exper_labor)>20 || Number(nota_exper_labor) <0 || nota_exper_labor=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 20!',
        denyButtonText: `Aceptar`
      });
      nota_exper_labor='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborPres")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_labor")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborHV")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_exper_labor")).value=nota_exper_labor;
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborHV")).value=nota_exper_labor;
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborVirt")).value=nota_exper_labor;
    }
    var nota_actlz_area = (<HTMLInputElement>document.getElementById("txtNota_actlz_areaPres")).value;
    if(Number(nota_actlz_area)>10 || Number(nota_actlz_area) <0 || nota_actlz_area=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 10!',
        denyButtonText: `Aceptar`
      });
      nota_actlz_area='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaPres")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_area")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaHV")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_actlz_area")).value=nota_actlz_area;
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaHV")).value=nota_actlz_area;
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaVirt")).value=nota_actlz_area;
    }
    this.totalpuntaje=Number(nota_titulo_afin)+Number(nota_exper_inst)+Number(nota_exper_platf)+Number(nota_exper_labor)+Number(nota_actlz_area);
  }

  sumarNotaPostulanteVentVirt(){
    var nota_titulo_afin = (<HTMLInputElement>document.getElementById("txtNota_titulo_afinVirt")).value;
    if(Number(nota_titulo_afin)>30 || Number(nota_titulo_afin) <0 || nota_titulo_afin=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 30!',
        denyButtonText: `Aceptar`
      });
      nota_titulo_afin='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinVirt")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afin")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinHV")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinPres")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afin")).value=nota_titulo_afin;
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinHV")).value=nota_titulo_afin;
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinPres")).value=nota_titulo_afin;
    }
    var nota_exper_inst = (<HTMLInputElement>document.getElementById("txtNota_exper_instVirt")).value;
    if(Number(nota_exper_inst)>40 || Number(nota_exper_inst) <0 || nota_exper_inst=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 40!',
        denyButtonText: `Aceptar`
      });
      nota_exper_inst='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_instVirt")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_inst")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_instHV")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_instPres")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_exper_inst")).value=nota_exper_inst;
      (<HTMLInputElement>document.getElementById("txtNota_exper_instHV")).value=nota_exper_inst;
      (<HTMLInputElement>document.getElementById("txtNota_exper_instPres")).value=nota_exper_inst;
    }
    var nota_exper_platf = (<HTMLInputElement>document.getElementById("txtNota_exper_platfVirt")).value;
    if(Number(nota_exper_platf)>10 || Number(nota_exper_platf) <0 || nota_exper_platf=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 10!',
        denyButtonText: `Aceptar`
      });
      nota_exper_platf='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfVirt")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platf")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfHV")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfPres")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_exper_platf")).value=nota_exper_platf;
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfHV")).value=nota_exper_platf;
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfPres")).value=nota_exper_platf;
    }
    var nota_exper_labor = (<HTMLInputElement>document.getElementById("txtNota_exper_laborVirt")).value;
    if(Number(nota_exper_labor)>20 || Number(nota_exper_labor) <0 || nota_exper_labor=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 20!',
        denyButtonText: `Aceptar`
      });
      nota_exper_labor='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborVirt")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_labor")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborHV")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborPres")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_exper_labor")).value=nota_exper_labor;
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborHV")).value=nota_exper_labor;
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborPres")).value=nota_exper_labor;
    }
    var nota_actlz_area = (<HTMLInputElement>document.getElementById("txtNota_actlz_areaVirt")).value;
    if(Number(nota_actlz_area)>10 || Number(nota_actlz_area) <0 || nota_actlz_area=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 10!',
        denyButtonText: `Aceptar`
      });
      nota_actlz_area='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaVirt")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_area")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaHV")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaPres")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_actlz_area")).value=nota_actlz_area;
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaHV")).value=nota_actlz_area;
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaPres")).value=nota_actlz_area;
    }
    this.totalpuntaje=Number(nota_titulo_afin)+Number(nota_exper_inst)+Number(nota_exper_platf)+Number(nota_exper_labor)+Number(nota_actlz_area);

  }
  //sumar notas recalifica
  sumarNotaPostulante_re(){
    var nota_titulo_afin = (<HTMLInputElement>document.getElementById("txtNota_titulo_afin_re")).value;
    if(Number(nota_titulo_afin)>30 || Number(nota_titulo_afin) <0 || nota_titulo_afin=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 30!',
        denyButtonText: `Aceptar`
      });
      nota_titulo_afin='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afin_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinHV_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinPres_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinVirt_re")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinHV_re")).value=nota_titulo_afin;
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinPres_re")).value=nota_titulo_afin;
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinVirt_re")).value=nota_titulo_afin;
    }
    var nota_exper_inst = (<HTMLInputElement>document.getElementById("txtNota_exper_inst_re")).value;
    if(Number(nota_exper_inst)>40 || Number(nota_exper_inst) <0 || nota_exper_inst=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 40!',
        denyButtonText: `Aceptar`
      });
      nota_exper_inst='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_inst_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_instHV_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_instPres_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_instVirt_re")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_exper_instHV_re")).value=nota_exper_inst;
      (<HTMLInputElement>document.getElementById("txtNota_exper_instPres_re")).value=nota_exper_inst;
      (<HTMLInputElement>document.getElementById("txtNota_exper_instVirt_re")).value=nota_exper_inst;
    }
    var nota_exper_platf = (<HTMLInputElement>document.getElementById("txtNota_exper_platf_re")).value;
    if(Number(nota_exper_platf)>10 || Number(nota_exper_platf) <0 || nota_exper_platf=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 10!',
        denyButtonText: `Aceptar`
      });
      nota_exper_platf='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platf_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfHV_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfPres_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfVirt_re")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfHV_re")).value=nota_exper_platf;
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfPres_re")).value=nota_exper_platf;
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfVirt_re")).value=nota_exper_platf;
    }
    var nota_exper_labor = (<HTMLInputElement>document.getElementById("txtNota_exper_labor_re")).value;
    if(Number(nota_exper_labor)>20 || Number(nota_exper_labor) <0 || nota_exper_labor=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 20!',
        denyButtonText: `Aceptar`
      });
      nota_exper_labor='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_labor_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborHV_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborPres_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborVirt_re")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborHV_re")).value=nota_exper_labor;
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborPres_re")).value=nota_exper_labor;
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborVirt_re")).value=nota_exper_labor;
    }
    var nota_actlz_area = (<HTMLInputElement>document.getElementById("txtNota_actlz_area_re")).value;
    if(Number(nota_actlz_area)>10 || Number(nota_actlz_area) <0 || nota_actlz_area=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 10!',
        denyButtonText: `Aceptar`
      });
      nota_actlz_area='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_area_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaHV_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaPres_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaVirt_re")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaHV_re")).value=nota_actlz_area;
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaPres_re")).value=nota_actlz_area;
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaVirt_re")).value=nota_actlz_area;
    }
    this.totalpuntajere=Number(nota_titulo_afin)+Number(nota_exper_inst)+Number(nota_exper_platf)+Number(nota_exper_labor)+Number(nota_actlz_area);
  }

  sumarNotaPostulanteVentHV_re(){
    var nota_titulo_afin = (<HTMLInputElement>document.getElementById("txtNota_titulo_afinHV_re")).value;
    if(Number(nota_titulo_afin)>30 || Number(nota_titulo_afin) <0 || nota_titulo_afin=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 30!',
        denyButtonText: `Aceptar`
      });
      nota_titulo_afin='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinHV_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afin_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinPres_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinVirt_re")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afin_re")).value=nota_titulo_afin;
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinPres_re")).value=nota_titulo_afin;
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinVirt_re")).value=nota_titulo_afin;
    }
    var nota_exper_inst = (<HTMLInputElement>document.getElementById("txtNota_exper_instHV_re")).value;
    if(Number(nota_exper_inst)>40 || Number(nota_exper_inst) <0 || nota_exper_inst=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 40!',
        denyButtonText: `Aceptar`
      });
      nota_exper_inst='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_instHV_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_inst_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_instPres_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_instVirt_re")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_exper_inst_re")).value=nota_exper_inst;
      (<HTMLInputElement>document.getElementById("txtNota_exper_instPres_re")).value=nota_exper_inst;
      (<HTMLInputElement>document.getElementById("txtNota_exper_instVirt_re")).value=nota_exper_inst;
    }
    var nota_exper_platf = (<HTMLInputElement>document.getElementById("txtNota_exper_platfHV_re")).value;
    if(Number(nota_exper_platf)>10 || Number(nota_exper_platf) <0 || nota_exper_platf=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 10!',
        denyButtonText: `Aceptar`
      });
      nota_exper_platf='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfHV_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platf_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfVirt_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfPres_re")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_exper_platf_re")).value=nota_exper_platf;
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfVirt_re")).value=nota_exper_platf;
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfPres_re")).value=nota_exper_platf;
    }
    var nota_exper_labor = (<HTMLInputElement>document.getElementById("txtNota_exper_laborHV_re")).value;
    if(Number(nota_exper_labor)>20 || Number(nota_exper_labor) <0 || nota_exper_labor=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 20!',
        denyButtonText: `Aceptar`
      });
      nota_exper_labor='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborHV_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_labor_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborPres_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborVirt_re")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_exper_labor_re")).value=nota_exper_labor;
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborPres_re")).value=nota_exper_labor;
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborVirt_re")).value=nota_exper_labor;
    }
    var nota_actlz_area = (<HTMLInputElement>document.getElementById("txtNota_actlz_areaHV_re")).value;
    if(Number(nota_actlz_area)>10 || Number(nota_actlz_area) <0 || nota_actlz_area=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 10!',
        denyButtonText: `Aceptar`
      });
      nota_actlz_area='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaHV_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_area_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaPres_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaVirt_re")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_actlz_area_re")).value=nota_actlz_area;
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaPres_re")).value=nota_actlz_area;
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaVirt_re")).value=nota_actlz_area;
    }
    this.totalpuntajere=Number(nota_titulo_afin)+Number(nota_exper_inst)+Number(nota_exper_platf)+Number(nota_exper_labor)+Number(nota_actlz_area);
  }

  sumarNotaPostulanteVentPres_re(){
    var nota_titulo_afin = (<HTMLInputElement>document.getElementById("txtNota_titulo_afinPres_re")).value;
    if(Number(nota_titulo_afin)>30 || Number(nota_titulo_afin) <0 || nota_titulo_afin=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 30!',
        denyButtonText: `Aceptar`
      });
      nota_titulo_afin='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinPres_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afin_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinHV_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinVirt_re")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afin_re")).value=nota_titulo_afin;
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinHV_re")).value=nota_titulo_afin;
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinVirt_re")).value=nota_titulo_afin;
    }
    var nota_exper_inst = (<HTMLInputElement>document.getElementById("txtNota_exper_instPres_re")).value;
    if(Number(nota_exper_inst)>40 || Number(nota_exper_inst) <0 || nota_exper_inst=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 40!',
        denyButtonText: `Aceptar`
      });
      nota_exper_inst='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_instPres_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_inst_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_instHV_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_instVirt_re")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_exper_inst_re")).value=nota_exper_inst;
      (<HTMLInputElement>document.getElementById("txtNota_exper_instHV_re")).value=nota_exper_inst;
      (<HTMLInputElement>document.getElementById("txtNota_exper_instVirt_re")).value=nota_exper_inst;
    }
    var nota_exper_platf = (<HTMLInputElement>document.getElementById("txtNota_exper_platfPres_re")).value;
    if(Number(nota_exper_platf)>10 || Number(nota_exper_platf) <0 || nota_exper_platf=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 10!',
        denyButtonText: `Aceptar`
      });
      nota_exper_platf='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfPres_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platf_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfHV_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfVirt_re")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_exper_platf_re")).value=nota_exper_platf;
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfHV_re")).value=nota_exper_platf;
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfVirt_re")).value=nota_exper_platf;
    }
    var nota_exper_labor = (<HTMLInputElement>document.getElementById("txtNota_exper_laborPres_re")).value;
    if(Number(nota_exper_labor)>20 || Number(nota_exper_labor) <0 || nota_exper_labor=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 20!',
        denyButtonText: `Aceptar`
      });
      nota_exper_labor='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborPres_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_labor_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborHV_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborVirt_re")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_exper_labor_re")).value=nota_exper_labor;
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborHV_re")).value=nota_exper_labor;
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborVirt_re")).value=nota_exper_labor;
    }
    var nota_actlz_area = (<HTMLInputElement>document.getElementById("txtNota_actlz_areaPres_re")).value;
    if(Number(nota_actlz_area)>10 || Number(nota_actlz_area) <0 || nota_actlz_area=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 10!',
        denyButtonText: `Aceptar`
      });
      nota_actlz_area='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaPres_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_area_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaHV_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaVirt_re")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_actlz_area_re")).value=nota_actlz_area;
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaHV_re")).value=nota_actlz_area;
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaVirt_re")).value=nota_actlz_area;
    }
    this.totalpuntajere=Number(nota_titulo_afin)+Number(nota_exper_inst)+Number(nota_exper_platf)+Number(nota_exper_labor)+Number(nota_actlz_area);
  }

  sumarNotaPostulanteVentVirt_re(){
    var nota_titulo_afin = (<HTMLInputElement>document.getElementById("txtNota_titulo_afinVirt_re")).value;
    if(Number(nota_titulo_afin)>30 || Number(nota_titulo_afin) <0 || nota_titulo_afin=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 30!',
        denyButtonText: `Aceptar`
      });
      nota_titulo_afin='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinVirt_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afin_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinHV_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinPres_re")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afin_re")).value=nota_titulo_afin;
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinHV_re")).value=nota_titulo_afin;
      (<HTMLInputElement>document.getElementById("txtNota_titulo_afinPres_re")).value=nota_titulo_afin;
    }
    var nota_exper_inst = (<HTMLInputElement>document.getElementById("txtNota_exper_instVirt_re")).value;
    if(Number(nota_exper_inst)>40 || Number(nota_exper_inst) <0 || nota_exper_inst=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 40!',
        denyButtonText: `Aceptar`
      });
      nota_exper_inst='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_instVirt_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_inst_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_instHV_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_instPres_re")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_exper_inst_re")).value=nota_exper_inst;
      (<HTMLInputElement>document.getElementById("txtNota_exper_instHV_re")).value=nota_exper_inst;
      (<HTMLInputElement>document.getElementById("txtNota_exper_instPres_re")).value=nota_exper_inst;
    }
    var nota_exper_platf = (<HTMLInputElement>document.getElementById("txtNota_exper_platfVirt_re")).value;
    if(Number(nota_exper_platf)>10 || Number(nota_exper_platf) <0 || nota_exper_platf=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 10!',
        denyButtonText: `Aceptar`
      });
      nota_exper_platf='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfVirt_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platf_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfHV_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfPres_re")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_exper_platf_re")).value=nota_exper_platf;
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfHV_re")).value=nota_exper_platf;
      (<HTMLInputElement>document.getElementById("txtNota_exper_platfPres_re")).value=nota_exper_platf;
    }
    var nota_exper_labor = (<HTMLInputElement>document.getElementById("txtNota_exper_laborVirt_re")).value;
    if(Number(nota_exper_labor)>20 || Number(nota_exper_labor) <0 || nota_exper_labor=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 20!',
        denyButtonText: `Aceptar`
      });
      nota_exper_labor='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborVirt_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_labor_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborHV_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborPres_re")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_exper_labor_re")).value=nota_exper_labor;
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborHV_re")).value=nota_exper_labor;
      (<HTMLInputElement>document.getElementById("txtNota_exper_laborPres_re")).value=nota_exper_labor;
    }
    var nota_actlz_area = (<HTMLInputElement>document.getElementById("txtNota_actlz_areaVirt_re")).value;
    if(Number(nota_actlz_area)>10 || Number(nota_actlz_area) <0 || nota_actlz_area=="00"){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La nota debe estar entre 0 y 10!',
        denyButtonText: `Aceptar`
      });
      nota_actlz_area='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaVirt_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_area_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaHV_re")).value='';
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaPres_re")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtNota_actlz_area_re")).value=nota_actlz_area;
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaHV_re")).value=nota_actlz_area;
      (<HTMLInputElement>document.getElementById("txtNota_actlz_areaPres_re")).value=nota_actlz_area;
    }
    this.totalpuntajere=Number(nota_titulo_afin)+Number(nota_exper_inst)+Number(nota_exper_platf)+Number(nota_exper_labor)+Number(nota_actlz_area);

  }
//observaciones recalifica
pasarObservacion_re(){
  var observacionprincipal = (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afin_re")).value;
  if(observacionprincipal==""){
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinVirt_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afin_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinHV_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinPres_re")).value='';
  }else{
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinHV_re")).value=observacionprincipal;
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinPres_re")).value=observacionprincipal;
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinVirt_re")).value=observacionprincipal;
  }
  var observa_exper_inst = (<HTMLInputElement>document.getElementById("txtObservacion_exper_inst_re")).value;
  if(observa_exper_inst==""){

    (<HTMLInputElement>document.getElementById("txtObservacion_exper_inst_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_instHV_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_instPres_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_instVirt_re")).value='';
  }else{
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_instHV_re")).value=observa_exper_inst;
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_instPres_re")).value=observa_exper_inst;
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_instVirt_re")).value=observa_exper_inst;
  }
  var observacion_exper_platf = (<HTMLInputElement>document.getElementById("txtObservacion_exper_platf_re")).value;
  if(observacion_exper_platf==""){
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platf_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfHV_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfPres_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfVirt_re")).value='';
  }else{
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfHV_re")).value=observacion_exper_platf;
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfPres_re")).value=observacion_exper_platf;
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfVirt_re")).value=observacion_exper_platf;
  }
  var observacion_exper_labor = (<HTMLInputElement>document.getElementById("txtObservacion_exper_labor_re")).value;
  if(observacion_exper_labor==""){
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_labor_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborHV_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborPres_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborVirt_re")).value='';
  }else{
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborHV_re")).value=observacion_exper_labor;
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborPres_re")).value=observacion_exper_labor;
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborVirt_re")).value=observacion_exper_labor;
  }
  var observacion_actlz_area = (<HTMLInputElement>document.getElementById("txtObservacion_actlz_area_re")).value;
  if(observacion_actlz_area==""){
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_area_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaHV_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaPres_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaVirt_re")).value='';
  }else{
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaHV_re")).value=observacion_actlz_area;
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaPres_re")).value=observacion_actlz_area;
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaVirt_re")).value=observacion_actlz_area;
  }

}

pasarObservacionHV_re(){
  var observacionprincipal = (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinHV_re")).value;
  if(observacionprincipal==""){
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinVirt_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afin_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinHV_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinPres_re")).value='';
  }else{
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afin_re")).value=observacionprincipal;
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinPres_re")).value=observacionprincipal;
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinVirt_re")).value=observacionprincipal;
  }
  var observa_exper_inst = (<HTMLInputElement>document.getElementById("txtObservacion_exper_instHV_re")).value;
  if(observa_exper_inst==""){

    (<HTMLInputElement>document.getElementById("txtObservacion_exper_inst_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_instHV_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_instPres_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_instVirt_re")).value='';
  }else{
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_inst_re")).value=observa_exper_inst;
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_instPres_re")).value=observa_exper_inst;
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_instVirt_re")).value=observa_exper_inst;
  }
  var observacion_exper_platf = (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfHV_re")).value;
  if(observacion_exper_platf==""){
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platf_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfHV_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfPres_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfVirt_re")).value='';
  }else{
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platf_re")).value=observacion_exper_platf;
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfPres_re")).value=observacion_exper_platf;
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfVirt_re")).value=observacion_exper_platf;
  }
  var observacion_exper_labor = (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborHV_re")).value;
  if(observacion_exper_labor==""){
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_labor_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborHV_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborPres_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborVirt_re")).value='';
  }else{
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_labor_re")).value=observacion_exper_labor;
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborPres_re")).value=observacion_exper_labor;
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborVirt_re")).value=observacion_exper_labor;
  }
  var observacion_actlz_area = (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaHV_re")).value;
  if(observacion_actlz_area==""){
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_area_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaHV_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaPres_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaVirt_re")).value='';
  }else{
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_area_re")).value=observacion_actlz_area;
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaPres_re")).value=observacion_actlz_area;
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaVirt_re")).value=observacion_actlz_area;
  }

}

pasarObservacionPres_re(){
  var observacionprincipal = (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinPres_re")).value;
  if(observacionprincipal==""){
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinVirt_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afin_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinHV_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinPres_re")).value='';
  }else{
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinHV_re")).value=observacionprincipal;
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afin_re")).value=observacionprincipal;
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinVirt_re")).value=observacionprincipal;
  }
  var observa_exper_inst = (<HTMLInputElement>document.getElementById("txtObservacion_exper_instPres_re")).value;
  if(observa_exper_inst==""){

    (<HTMLInputElement>document.getElementById("txtObservacion_exper_inst_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_instHV_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_instPres_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_instVirt_re")).value='';
  }else{
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_instHV_re")).value=observa_exper_inst;
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_inst_re")).value=observa_exper_inst;
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_instVirt_re")).value=observa_exper_inst;
  }
  var observacion_exper_platf = (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfPres_re")).value;
  if(observacion_exper_platf==""){
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platf_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfHV_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfPres_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfVirt_re")).value='';
  }else{
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfHV_re")).value=observacion_exper_platf;
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platf_re")).value=observacion_exper_platf;
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfVirt_re")).value=observacion_exper_platf;
  }
  var observacion_exper_labor = (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborPres_re")).value;
  if(observacion_exper_labor==""){
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_labor_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborHV_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborPres_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborVirt_re")).value='';
  }else{
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborHV_re")).value=observacion_exper_labor;
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_labor_re")).value=observacion_exper_labor;
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborVirt_re")).value=observacion_exper_labor;
  }
  var observacion_actlz_area = (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaPres_re")).value;
  if(observacion_actlz_area==""){
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_area_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaHV_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaPres_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaVirt_re")).value='';
  }else{
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaHV_re")).value=observacion_actlz_area;
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_area_re")).value=observacion_actlz_area;
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaVirt_re")).value=observacion_actlz_area;
  }

}

pasarObservacionVirt_re(){
  var observacionprincipal = (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinVirt_re")).value;
  if(observacionprincipal==""){
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinVirt_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afin_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinHV_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinPres_re")).value='';
  }else{
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinHV_re")).value=observacionprincipal;
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinPres_re")).value=observacionprincipal;
    (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afin_re")).value=observacionprincipal;
  }
  var observa_exper_inst = (<HTMLInputElement>document.getElementById("txtObservacion_exper_instVirt_re")).value;
  if(observa_exper_inst==""){

    (<HTMLInputElement>document.getElementById("txtObservacion_exper_inst_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_instHV_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_instPres_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_instVirt_re")).value='';
  }else{
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_instHV_re")).value=observa_exper_inst;
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_instPres_re")).value=observa_exper_inst;
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_inst_re")).value=observa_exper_inst;
  }
  var observacion_exper_platf = (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfVirt_re")).value;
  if(observacion_exper_platf==""){
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platf_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfHV_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfPres_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfVirt_re")).value='';
  }else{
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfHV_re")).value=observacion_exper_platf;
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfPres_re")).value=observacion_exper_platf;
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_platf_re")).value=observacion_exper_platf;
  }
  var observacion_exper_labor = (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborVirt_re")).value;
  if(observacion_exper_labor==""){
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_labor_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborHV_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborPres_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborVirt_re")).value='';
  }else{
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborHV_re")).value=observacion_exper_labor;
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborPres_re")).value=observacion_exper_labor;
    (<HTMLInputElement>document.getElementById("txtObservacion_exper_labor_re")).value=observacion_exper_labor;
  }
  var observacion_actlz_area = (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaVirt_re")).value;
  if(observacion_actlz_area==""){
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_area_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaHV_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaPres_re")).value='';
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaVirt_re")).value='';
  }else{
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaHV_re")).value=observacion_actlz_area;
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaPres_re")).value=observacion_actlz_area;
    (<HTMLInputElement>document.getElementById("txtObservacion_actlz_area_re")).value=observacion_actlz_area;
  }

}
//observaciones normal
  pasarObservacion(){
    var observacionprincipal = (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afin")).value;
    if(observacionprincipal==""){
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinVirt")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afin")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinHV")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinPres")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinHV")).value=observacionprincipal;
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinPres")).value=observacionprincipal;
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinVirt")).value=observacionprincipal;
    }
    var observa_exper_inst = (<HTMLInputElement>document.getElementById("txtObservacion_exper_inst")).value;
    if(observa_exper_inst==""){

      (<HTMLInputElement>document.getElementById("txtObservacion_exper_inst")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_instHV")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_instPres")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_instVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_instHV")).value=observa_exper_inst;
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_instPres")).value=observa_exper_inst;
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_instVirt")).value=observa_exper_inst;
    }
    var observacion_exper_platf = (<HTMLInputElement>document.getElementById("txtObservacion_exper_platf")).value;
    if(observacion_exper_platf==""){
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platf")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfHV")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfPres")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfHV")).value=observacion_exper_platf;
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfPres")).value=observacion_exper_platf;
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfVirt")).value=observacion_exper_platf;
    }
    var observacion_exper_labor = (<HTMLInputElement>document.getElementById("txtObservacion_exper_labor")).value;
    if(observacion_exper_labor==""){
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_labor")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborHV")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborPres")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborHV")).value=observacion_exper_labor;
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborPres")).value=observacion_exper_labor;
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborVirt")).value=observacion_exper_labor;
    }
    var observacion_actlz_area = (<HTMLInputElement>document.getElementById("txtObservacion_actlz_area")).value;
    if(observacion_actlz_area==""){
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_area")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaHV")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaPres")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaHV")).value=observacion_actlz_area;
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaPres")).value=observacion_actlz_area;
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaVirt")).value=observacion_actlz_area;
    }

  }

  pasarObservacionHV(){
    var observacionprincipal = (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinHV")).value;
    if(observacionprincipal==""){
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinVirt")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afin")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinHV")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinPres")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afin")).value=observacionprincipal;
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinPres")).value=observacionprincipal;
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinVirt")).value=observacionprincipal;
    }
    var observa_exper_inst = (<HTMLInputElement>document.getElementById("txtObservacion_exper_instHV")).value;
    if(observa_exper_inst==""){

      (<HTMLInputElement>document.getElementById("txtObservacion_exper_inst")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_instHV")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_instPres")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_instVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_inst")).value=observa_exper_inst;
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_instPres")).value=observa_exper_inst;
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_instVirt")).value=observa_exper_inst;
    }
    var observacion_exper_platf = (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfHV")).value;
    if(observacion_exper_platf==""){
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platf")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfHV")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfPres")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platf")).value=observacion_exper_platf;
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfPres")).value=observacion_exper_platf;
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfVirt")).value=observacion_exper_platf;
    }
    var observacion_exper_labor = (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborHV")).value;
    if(observacion_exper_labor==""){
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_labor")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborHV")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborPres")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_labor")).value=observacion_exper_labor;
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborPres")).value=observacion_exper_labor;
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborVirt")).value=observacion_exper_labor;
    }
    var observacion_actlz_area = (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaHV")).value;
    if(observacion_actlz_area==""){
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_area")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaHV")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaPres")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_area")).value=observacion_actlz_area;
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaPres")).value=observacion_actlz_area;
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaVirt")).value=observacion_actlz_area;
    }

  }

  pasarObservacionPres(){
    var observacionprincipal = (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinPres")).value;
    if(observacionprincipal==""){
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinVirt")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afin")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinHV")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinPres")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinHV")).value=observacionprincipal;
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afin")).value=observacionprincipal;
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinVirt")).value=observacionprincipal;
    }
    var observa_exper_inst = (<HTMLInputElement>document.getElementById("txtObservacion_exper_instPres")).value;
    if(observa_exper_inst==""){

      (<HTMLInputElement>document.getElementById("txtObservacion_exper_inst")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_instHV")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_instPres")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_instVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_instHV")).value=observa_exper_inst;
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_inst")).value=observa_exper_inst;
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_instVirt")).value=observa_exper_inst;
    }
    var observacion_exper_platf = (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfPres")).value;
    if(observacion_exper_platf==""){
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platf")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfHV")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfPres")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfHV")).value=observacion_exper_platf;
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platf")).value=observacion_exper_platf;
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfVirt")).value=observacion_exper_platf;
    }
    var observacion_exper_labor = (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborPres")).value;
    if(observacion_exper_labor==""){
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_labor")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborHV")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborPres")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborHV")).value=observacion_exper_labor;
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_labor")).value=observacion_exper_labor;
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborVirt")).value=observacion_exper_labor;
    }
    var observacion_actlz_area = (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaPres")).value;
    if(observacion_actlz_area==""){
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_area")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaHV")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaPres")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaHV")).value=observacion_actlz_area;
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_area")).value=observacion_actlz_area;
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaVirt")).value=observacion_actlz_area;
    }

  }

  pasarObservacionVirt(){
    var observacionprincipal = (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinVirt")).value;
    if(observacionprincipal==""){
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinVirt")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afin")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinHV")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinPres")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinHV")).value=observacionprincipal;
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afinPres")).value=observacionprincipal;
      (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afin")).value=observacionprincipal;
    }
    var observa_exper_inst = (<HTMLInputElement>document.getElementById("txtObservacion_exper_instVirt")).value;
    if(observa_exper_inst==""){

      (<HTMLInputElement>document.getElementById("txtObservacion_exper_inst")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_instHV")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_instPres")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_instVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_instHV")).value=observa_exper_inst;
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_instPres")).value=observa_exper_inst;
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_inst")).value=observa_exper_inst;
    }
    var observacion_exper_platf = (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfVirt")).value;
    if(observacion_exper_platf==""){
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platf")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfHV")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfPres")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfHV")).value=observacion_exper_platf;
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platfPres")).value=observacion_exper_platf;
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_platf")).value=observacion_exper_platf;
    }
    var observacion_exper_labor = (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborVirt")).value;
    if(observacion_exper_labor==""){
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_labor")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborHV")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborPres")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborHV")).value=observacion_exper_labor;
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_laborPres")).value=observacion_exper_labor;
      (<HTMLInputElement>document.getElementById("txtObservacion_exper_labor")).value=observacion_exper_labor;
    }
    var observacion_actlz_area = (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaVirt")).value;
    if(observacion_actlz_area==""){
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_area")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaHV")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaPres")).value='';
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaVirt")).value='';
    }else{
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaHV")).value=observacion_actlz_area;
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_areaPres")).value=observacion_actlz_area;
      (<HTMLInputElement>document.getElementById("txtObservacion_actlz_area")).value=observacion_actlz_area;
    }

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

  checkLogeado(){
    // this.actas=this.actasAux;
     let data: any;

         data = {
         fx: 'verdatosLogeadoid',
         d: {"fid":this.ideLogeado},
         dpro: 0,
         dus: 0,
         dcx: 1
         };

         this.encuestaserv.getUsuarioLogeado(data).subscribe(
         res => {
         let dataobjm: any;
         dataobjm = res;


         if (dataobjm.data.success && dataobjm.data.estado > 0)
         {
           "se ejecuto bien hacer algo aqui";
       this.usuarioLogeado=dataobjm.data.item;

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

  verPostulanteSeleccionado(codigo:any,cedu:any){

      this.cargarFechaHora();

       let data: any;

           data = {
           fx: 'verpostulantescedulaCodigo',
           d: {"fid":codigo,"fxcedula":cedu},
           dpro: 0,
           dus: 0,
           dcx: 1
           };

           this.encuestaserv.getUsuarioLogeado(data).subscribe(
           res => {
           let dataobjm: any;
           dataobjm = res;


           if (dataobjm.data.success && dataobjm.data.estado > 0)
           {
             "se ejecuto bien hacer algo aqui";
         this.usuarioSeleccionado=dataobjm.data.item;
         this.correoPostulante=this.usuarioSeleccionado[0].correo;
         this.nombrePostulante=this.usuarioSeleccionado[0].nombres;
         this.celuPostulante=this.usuarioSeleccionado[0].celular;
         this.cedulapostul=this.usuarioSeleccionado[0].identificacion;
         this.valorHVpdfPrinc=(this.usuarioSeleccionado[0].adjunto);
         this.idpostulacion=this.usuarioSeleccionado[0].tutem_traid;

          this.verDocumentosPostulante(this.idpostulacion);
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


  verNotasPostulanteSeleccionado(codigo:any,cedu:any){
        // this.actas=this.actasAux;
        this.cargarFechaHora();

         let data: any;

             data = {
             fx: 'verNotapostulantescedulaCodigo',
             d: {"fid":codigo,"fxcedula":cedu},
             dpro: 0,
             dus: 0,
             dcx: 1
             };

             this.encuestaserv.getNotasPostulante(data).subscribe(
             res => {
             let dataobjm: any;
             dataobjm = res;


             if (dataobjm.data.success && dataobjm.data.estado > 0)
             {
               "se ejecuto bien hacer algo aqui";
           this.usuarioNotasSeleccionado=dataobjm.data.item;
           this.correoNotaPostulante=this.usuarioNotasSeleccionado[0].correo;
           this.nombreNotaPostulante=this.usuarioNotasSeleccionado[0].nombres;
           this.celuNotaPostulante=this.usuarioNotasSeleccionado[0].celular;
           this.cedulaNotapostul=this.usuarioNotasSeleccionado[0].identificacion;
           this.tit_areaN=this.usuarioNotasSeleccionado[0].cal_tit_area;
           this.tit_observacionN=this.usuarioNotasSeleccionado[0].cal_tit_observacion;
           this.exp_instructorN=this.usuarioNotasSeleccionado[0].cal_exp_instructor;
           this.exp_inst_observacionN=this.usuarioNotasSeleccionado[0].cal_exp_inst_observacion;
           this.exp_plataformasN=this.usuarioNotasSeleccionado[0].cal_exp_plataformas;
           this.exp_platf_observacionN=this.usuarioNotasSeleccionado[0].cal_exp_platf_observacion;
           this.exp_laboralN=this.usuarioNotasSeleccionado[0].cal_exp_laboral;
           this.exp_lab_observacionN=this.usuarioNotasSeleccionado[0].cal_exp_lab_observacion;
           this.act_areaN=this.usuarioNotasSeleccionado[0].cal_act_area;
           this.act_area_observacionN=this.usuarioNotasSeleccionado[0].cal_act_area_observacion;
           this.tutem_fecha_registroN=this.usuarioNotasSeleccionado[0].cal_tutem_fecha_registro;
           this.carga_horaN=this.usuarioNotasSeleccionado[0].cal_carga_hora;
           this.totalpuntaje=this.usuarioNotasSeleccionado[0].cal_total_postulante;
           this.traid_postulanteN=this.usuarioNotasSeleccionado[0].tutem_traid_postulante;
           /*this.valorHV=(this.usuarioSeleccionado[0].adjunto);
           */this.idpostulacion=this.usuarioNotasSeleccionado[0].tutem_traid_postulante;
           this.totalpuntajere=this.usuarioNotasSeleccionado[0].cal_total_postulante;
            this.verDocumentosPostulante(this.idpostulacion);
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

  verDocumentosPostulante(codigo:any){
         let data: any;

             data = {
             fx: 'verDocumentospos',
             d: {"fidpostulacion":codigo},
             dpro: 0,
             dus: 0,
             dcx: 1
             };


             this.encuestaserv.getDocumentosPostulante(data).subscribe(
             res => {
             let dataobjm: any;
             dataobjm = res;
             if (dataobjm.data.success && dataobjm.data.estado > 0)
             {
               "se ejecuto bien hacer algo aqui";
           this.usuarioDocumentos=dataobjm.data.item;
              let valor1=this.usuarioDocumentos[0].tut_archivo;
              if(valor1.search("HV")>1){
                this.valorHV=this.usuarioDocumentos[0].tut_archivo;
                this.valorHVpdf=this.sanitizer.bypassSecurityTrustResourceUrl('https://deadv.uta.edu.ec/DEaDV_Proyectos/convocatoria/2023/'+this.valorHV);
              }else if(valor1.search("Presencial")>1){
                this.valorPres=this.usuarioDocumentos[0].tut_archivo;
           this.valorPrespdf=this.sanitizer.bypassSecurityTrustResourceUrl('https://deadv.uta.edu.ec/DEaDV_Proyectos/convocatoria/2023/'+this.valorPres);

              }else if(valor1.search("Virtual")>1){
                this.valorVirt=this.usuarioDocumentos[0].tut_archivo;
           this.valorVirtpdf=this.sanitizer.bypassSecurityTrustResourceUrl('https://deadv.uta.edu.ec/DEaDV_Proyectos/convocatoria/2023/'+this.valorVirt);

              }

              let valor2=this.usuarioDocumentos[1].tut_archivo;
              if(valor2.search("HV")>1){
                this.valorHV=this.usuarioDocumentos[1].tut_archivo;
                this.valorHVpdf=this.sanitizer.bypassSecurityTrustResourceUrl('https://deadv.uta.edu.ec/DEaDV_Proyectos/convocatoria/2023/'+this.valorHV);

              }else if(valor2.search("Presencial")>1){
                this.valorPres=this.usuarioDocumentos[1].tut_archivo;
           this.valorPrespdf=this.sanitizer.bypassSecurityTrustResourceUrl('https://deadv.uta.edu.ec/DEaDV_Proyectos/convocatoria/2023/'+this.valorPres);

              }else if(valor2.search("Virtual")>1){
                this.valorVirt=this.usuarioDocumentos[1].tut_archivo;
           this.valorVirtpdf=this.sanitizer.bypassSecurityTrustResourceUrl('https://deadv.uta.edu.ec/DEaDV_Proyectos/convocatoria/2023/'+this.valorVirt);

              }
              let valor3=this.usuarioDocumentos[2].tut_archivo;
              if(valor3.search("HV")>1){
                this.valorHV=this.usuarioDocumentos[2].tut_archivo;
                this.valorHVpdf=this.sanitizer.bypassSecurityTrustResourceUrl('https://deadv.uta.edu.ec/DEaDV_Proyectos/convocatoria/2023/'+this.valorHV);

              }else if(valor3.search("Presencial")>1){
                this.valorPres=this.usuarioDocumentos[2].tut_archivo;
           this.valorPrespdf=this.sanitizer.bypassSecurityTrustResourceUrl('https://deadv.uta.edu.ec/DEaDV_Proyectos/convocatoria/2023/'+this.valorPres);

              }else if(valor3.search("Virtual")>1){
                this.valorVirt=this.usuarioDocumentos[2].tut_archivo;
           this.valorVirtpdf=this.sanitizer.bypassSecurityTrustResourceUrl('https://deadv.uta.edu.ec/DEaDV_Proyectos/convocatoria/2023/'+this.valorVirt);

              }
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


       registrarCalificacionPostulante(){
        var nota_titulo_afin = (<HTMLInputElement>document.getElementById("txtNota_titulo_afin")).value;
        var observacion_titulo_afin = (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afin")).value;
        var nota_exper_inst = (<HTMLInputElement>document.getElementById("txtNota_exper_inst")).value;
        var observacion_exper_inst = (<HTMLInputElement>document.getElementById("txtObservacion_exper_inst")).value;
        var nota_exper_platf = (<HTMLInputElement>document.getElementById("txtNota_exper_platf")).value;
        var observacion_exper_platf = (<HTMLInputElement>document.getElementById("txtObservacion_exper_platf")).value;
        var nota_exper_labor = (<HTMLInputElement>document.getElementById("txtNota_exper_labor")).value;
        var observacion_exper_labor = (<HTMLInputElement>document.getElementById("txtObservacion_exper_labor")).value;
        var nota_actlz_area = (<HTMLInputElement>document.getElementById("txtNota_actlz_area")).value;
        var observacion_actlz_area = (<HTMLInputElement>document.getElementById("txtObservacion_actlz_area")).value;
        var cargaHora=(<HTMLInputElement>document.getElementById("txt_carga_horaria")).value;
        var observacion_adicional = (<HTMLInputElement>document.getElementById("txtObservacion_adicional")).value;
        var caltotal=Number(this.totalpuntaje)*0.7;
        this.cargarFechaHora();
    if (nota_titulo_afin.toString() == "") {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'Ingresar Nota!',
        denyButtonText: `Aceptar`
      });
    } else if (nota_exper_inst.toString() == "") {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'Ingresar la nota!',
        denyButtonText: `Aceptar`
      });
    }
    else if (nota_exper_platf.toString() == "") {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'Ingresar la nota!',
        denyButtonText: `Aceptar`
      });
    }
    else if (nota_exper_labor.toString() == "") {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'Ingresar la nota!',
        denyButtonText: `Aceptar`
      });
    }
    else if (nota_actlz_area.toString() == "") {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'Ingresar la nota!',
        denyButtonText: `Aceptar`
      });
    }
    else if (cargaHora.toString() == "") {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'Ingresar la carga horaria!',
        denyButtonText: `Aceptar`
      });
    }
    else{
        let data: any;

            data = {
            fx: 'insertarcalificacion',
            d: {"fxcal_tutem_codigo":this.idtema_tut,"fxcal_tra_cedula":this.cedulapostul,"fxcal_tem_codigo":this.idtema,"fxtutem_traid_postulante":this.idpostulacion,
            "fxcal_tit_area":nota_titulo_afin,"fxcal_tit_observacion":observacion_titulo_afin,"fxcal_exp_instructor":nota_exper_inst,"fxcal_exp_inst_observacion":observacion_exper_inst,"fxcal_exp_plataformas":nota_exper_platf,
            "fxcal_exp_platf_observacion":observacion_exper_platf,"fxcal_exp_laboral":nota_exper_labor,"fxcal_exp_lab_observacion":observacion_exper_labor,"fxcal_act_area":nota_actlz_area
            ,"fxcal_act_area_observacion":observacion_actlz_area,"fxcal_tutem_fecha_registro":this.fecha,"fxcal_carga_hora":cargaHora,"fxcal_total_postulante":this.totalpuntaje,"fxcal_adic_observacion":observacion_adicional,
          "fxcal_total":caltotal},

            dpro: 0,
            dus: 0,
            dcx: 1
            };

            this.encuestaserv.guardarCalificacion(data).subscribe(
              res => {
            let dataobj: any;
            dataobj = res;
            if (dataobj.data.success && dataobj.data.estado > 0)
            {
            "se ejecuto bien hacer algo aqui";
            Swal.fire({
              icon: 'success',
              title: 'Calificar Postulante',
              showDenyButton: false,
              showConfirmButton: true,
              text: 'Se procedio a calificar al postulante',
              confirmButtonText: `Aceptar`
            });
            this.actualizarnotaHvCalif();
            this.actualizarEstadocalifica(this.idtema_tut);
            this.cancelarcalificarVista();
            }else{
              ('no se guardo');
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
       // this.regresarLogin();
      }

      actualizarCalificacionPostulante(){
        var nota_titulo_afin = (<HTMLInputElement>document.getElementById("txtNota_titulo_afin_re")).value;
        var observacion_titulo_afin = (<HTMLInputElement>document.getElementById("txtObservacion_titulo_afin_re")).value;
        var nota_exper_inst = (<HTMLInputElement>document.getElementById("txtNota_exper_inst_re")).value;
        var observacion_exper_inst = (<HTMLInputElement>document.getElementById("txtObservacion_exper_inst_re")).value;
        var nota_exper_platf = (<HTMLInputElement>document.getElementById("txtNota_exper_platf_re")).value;
        var observacion_exper_platf = (<HTMLInputElement>document.getElementById("txtObservacion_exper_platf_re")).value;
        var nota_exper_labor = (<HTMLInputElement>document.getElementById("txtNota_exper_labor_re")).value;
        var observacion_exper_labor = (<HTMLInputElement>document.getElementById("txtObservacion_exper_labor_re")).value;
        var nota_actlz_area = (<HTMLInputElement>document.getElementById("txtNota_actlz_area_re")).value;
        var observacion_actlz_area = (<HTMLInputElement>document.getElementById("txtObservacion_actlz_area_re")).value;
        var cargaHora=(<HTMLInputElement>document.getElementById("txt_carga_horaria_re")).value;
        var observacion_adicional = (<HTMLInputElement>document.getElementById("txtObservacion_adicional_re")).value;
        var caltotal=this.totalpuntajere*0.7;
        this.cargarFechaHora();
    if (nota_titulo_afin.toString() == "") {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'Ingresar Nota!',
        denyButtonText: `Aceptar`
      });
    } else if (nota_exper_inst.toString() == "") {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'Ingresar la nota!',
        denyButtonText: `Aceptar`
      });
    }
    else if (nota_exper_platf.toString() == "") {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'Ingresar la nota!',
        denyButtonText: `Aceptar`
      });
    }
    else if (nota_exper_labor.toString() == "") {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'Ingresar la nota!',
        denyButtonText: `Aceptar`
      });
    }
    else if (nota_actlz_area.toString() == "") {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'Ingresar la nota!',
        denyButtonText: `Aceptar`
      });
    }
    else if (cargaHora.toString() == "") {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'Ingresar la carga horaria!',
        denyButtonText: `Aceptar`
      });
    }
    else{
        let data: any;

            data = {
            fx: 'actualizarRecalificacion',
            d: {"fxcal_tutem_codigo":this.idtema_tut,"fxcal_tra_cedula":this.cedulapostul,"fxcal_tem_codigo":this.idtema,"fxtutem_traid_postulante":this.idpostulacion,
            "fxcal_tit_area":nota_titulo_afin,"fxcal_tit_observacion":observacion_titulo_afin,"fxcal_exp_instructor":nota_exper_inst,"fxcal_exp_inst_observacion":observacion_exper_inst,"fxcal_exp_plataformas":nota_exper_platf,
            "fxcal_exp_platf_observacion":observacion_exper_platf,"fxcal_exp_laboral":nota_exper_labor,"fxcal_exp_lab_observacion":observacion_exper_labor,"fxcal_act_area":nota_actlz_area
            ,"fxcal_act_area_observacion":observacion_actlz_area,"fxcal_carga_hora":cargaHora,
            "fxcal_total_postulante":this.totalpuntajere,"fxcal_adic_observacion":observacion_adicional,
            "fxcal_recalifica_fecha":this.fecha,"fxcal_total":caltotal},

            dpro: 0,
            dus: 0,
            dcx: 1
            };

            this.encuestaserv.actualizarCalificacion(data).subscribe(
              res => {
            let dataobj: any;
            dataobj = res;
            if (dataobj.data.success && dataobj.data.estado > 0)
            {
            "se ejecuto bien hacer algo aqui";
            Swal.fire({
              icon: 'success',
              title: 'Recalificar Postulante',
              showDenyButton: false,
              showConfirmButton: true,
              text: 'Se procedio a recalificar al postulante',
              confirmButtonText: `Aceptar`
            });
            this.actualizarnotaHvRecalf();
            this.estadoRecalificadoPostulante(this.cedulapostul,this.idtema_tut);
            this.cancelarcalificarVista();
           // this.consultaporSeleccion();
            }else{
              ('no se guardo');
          "se ejecuto mal hacer algo aqui"
            }

          }, (err: HttpErrorResponse) => {
               "error general hacer algo aqui no llamo al servidor o un error grave en el servidor"
           if (err.error instanceof Error) {

           } else {

           }
          }
        );
      //  alert(this.idtema_tut+"cedula: "+this.cedulapostul+"tematica: "+this.idtema+"idpostulacion: "+this.idpostulacion);
      }

      }


      actualizarnotaHvRecalf(){

        var caltotal=Number(this.totalpuntajere)*0.7;
         let data: any;
             data = {
             fx: 'actualizarnotashvRecalf',
             d: {"ftutem_nota_hv":this.totalpuntajere,"ftutem_nota_final":caltotal,"ftutem_codigo":this.idtema_tut},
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
             this.visualizacionDatosGuardados();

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

     actualizarnotaHvCalif(){

      var caltotal=Number(this.totalpuntaje)*0.7;
       let data: any;
           data = {
           fx: 'actualizarnotashvRecalf',
           d: {"ftutem_nota_hv":this.totalpuntaje,"ftutem_nota_final":caltotal,"ftutem_codigo":this.idtema_tut},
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
           this.visualizacionDatosGuardados();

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


      actualizarEstadocalifica(idtematica:any){
       let estado="CALIFICADO";
        let data: any;
            data = {
            fx: 'actualizarEstadoCalificado',
            d: {"fxidttutem":idtematica,"fxestado":estado},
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
            this.visualizacionDatosGuardados();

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

    visualizacionDatosGuardados(){
      if(this.idtema!="" && (this.idDocenteSn!="" && this.idExperirenciaSN!="")){
        this.ParticipantesSiNoExpDoc(this.idDocenteSn,this.idExperirenciaSN);
      }else if(this.idtema!="" && (this.idDocenteSn!="" && this.idExperirenciaSN=="")){

        this.ParticipantesSiNoDoc(this.idDocenteSn);
      }else if(this.idtema!="" && (this.idDocenteSn=="" && this.idExperirenciaSN!="")){

        this.ParticipantesSiNoExp(this.idExperirenciaSN)
      }else if(this.idtema!=""){

        this.ParticipantesIdTemat(this.idtema);
      }

    }

     consultaporSeleccion(){
       var tematica=(<HTMLInputElement>document.getElementById("cmbtematica")).value;
      this.idtema = tematica;
      const tematicaSeleccionada = this.tematicas.find((tema: any) => String(tema.temid) === String(tematica));
      this.nombretema = tematicaSeleccionada ? tematicaSeleccionada.temnombre : "- Seleccione -";
      this.idDocenteSn= (<HTMLInputElement>document.getElementById("cmbDocente")).value;
      this.idExperirenciaSN=(<HTMLInputElement>document.getElementById("cmbExperiencia")).value;

      if(this.idtema!="" && (this.idDocenteSn!="" && this.idExperirenciaSN!="")){
        this.ParticipantesSiNoExpDoc(this.idDocenteSn,this.idExperirenciaSN);
      }else if(this.idtema!="" && (this.idDocenteSn!="" && this.idExperirenciaSN=="")){

        this.ParticipantesSiNoDoc(this.idDocenteSn);
      }else if(this.idtema!="" && (this.idDocenteSn=="" && this.idExperirenciaSN!="")){

        this.ParticipantesSiNoExp(this.idExperirenciaSN)
      }else if(this.idtema!=""){

        this.ParticipantesIdTemat(this.idtema);
      }

      if(this.idtema==""){
        this.nombretema="- Seleccione -";
      }
      this.verTerna();
      this.verGanador();
      this.verFechasNotificados()
      this.verDatosGenerales();


     }

     actualizarObservacion(){
     // this.cargarFechaHora()

       let data: any;

       data = {
       fx: 'notificarCalificados',
       d: {"fid":this.idtema,"fnombretema":this.nombretema},
       dpro: 0,
       dus: 0,
       dcx: 1
       };

       this.encuestaserv.enviarcorreosparticipante(data).subscribe(
       res => {
       let dataobj: any;
       dataobj = res;
       this.dat=dataobj;



       if (dataobj.data.success && dataobj.data.estado > 0)
       {

         Swal.fire(
           'Notificado!',
           'Se ha notificado a los participantes.',
           'success'

           )

        // this.notificarcorreos(id);//envia correo a estudiantes

         //this.insertarLog(this.CookieService.get('usuario'),id,accion,descrip);

         "se ejecuto bien hacer algo aqui";

         }else{
       "se ejecuto mal hacer algo aqui"
       Swal.fire(
         'Notificado!',
         'Los participantes han sido notificados con anterioridad.',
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
       //console.log(this.dat)
       //







    }



     enviarcorreos(){
       this.cargarFechaHora()

        let accion="NOTIFICACIÓN AULA";
          let descrip="Se notifico la creacion del aula"
        Swal.fire({
          title: 'Notificación',
          text: "Desea notificar a los participantes por correo!",
          icon: 'info',
          showCancelButton: true,
          confirmButtonColor: '#3085d6',
          cancelButtonColor: '#d33',
          cancelButtonText: 'Cancelar',
          confirmButtonText: 'Notificar!'
          }).then((result) => {
          if (result.isConfirmed) {
        let data: any;

        data = {
        fx: 'notificarCalificados',
        d: {"fid":this.idtema,"fnombretema":this.nombretema},
        dpro: 0,
        dus: 0,
        dcx: 1
        };

        this.encuestaserv.enviarcorreosparticipante(data).subscribe(
        res => {
        let dataobj: any;
        dataobj = res;
        this.dat=dataobj;



        if (dataobj.data.success && dataobj.data.estado > 0)
        {
          this.notificacionEstado(this.idtema);//actualiza estado notificado

          Swal.fire(
            'Notificado!',
            'Se ha notificado a los participantes.',
            'success'

            )
            this.visualizacionDatosGuardados();

         // this.notificarcorreos(id);//envia correo a estudiantes

          //this.insertarLog(this.CookieService.get('usuario'),id,accion,descrip);

          "se ejecuto bien hacer algo aqui";

          }else{
        "se ejecuto mal hacer algo aqui"
        Swal.fire(
          'Notificado!',
          'Los participantes han sido notificados con anterioridad.',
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
        //console.log(this.dat)
        //


      }
      })



     }

     async verTerna(): Promise<boolean> {

      const data = {
        fx: 'verterna',
        d: {
          fidTema: this.idtema
        },
        dpro: 0,
        dus: 0,
        dcx: 1
      };

      try {

        const res: any = await firstValueFrom(
          this.encuestaserv.verTernaGanadora(data)
        );

        const dataobjm = res;

        if (
          dataobjm?.data?.success &&
          dataobjm.data.estado > 0 &&
          Array.isArray(dataobjm.data.item)
        ) {

          this.terna = dataobjm.data.item;

         // console.log('📋 TERNA:', this.terna);

          // Limpiar valores anteriores
          this.ternadato1 = '';
          this.ternadato2 = '';
          this.ternadato3 = '';

          this.ternadatoN1 = '';
          this.ternadatoN2 = '';
          this.ternadatoN3 = '';

          // Primera persona
          if (this.terna.length > 0) {
            this.ternadato1 = this.terna[0].nombres;
            this.ternadatoN1 = this.terna[0].total_postulante;
          }

          // Segunda persona
          if (this.terna.length > 1) {
            this.ternadato2 = this.terna[1].nombres;
            this.ternadatoN2 = this.terna[1].total_postulante;
          }

          // Tercera persona
          if (this.terna.length > 2) {
            this.ternadato3 = this.terna[2].nombres;
            this.ternadatoN3 = this.terna[2].total_postulante;
          }

          return true;

        } else {

          console.warn('⚠️ No se encontró una terna válida');

          this.terna = [];

          return false;
        }

      } catch (err) {

        console.error('❌ Error al consultar la terna:', err);

        this.terna = [];

        return false;
      }
    }

    verFechasNotificados(){
      // this.actas=this.actasAux;

        let data: any;

           data = {
           fx: 'verfechasnotificadas',
           d: {"fidTema":this.idtema},
           dpro: 0,
           dus: 0,
           dcx: 1
           };

           this.encuestaserv.verfechasNotificados(data).subscribe(
           res => {
           let dataobjm: any;
           dataobjm = res;

           if (dataobjm.data.success && dataobjm.data.estado > 0)
           {
             "se ejecuto bien hacer algo aqui";
             this.numeronotificado=0;
         this.fechasNotificados=dataobjm.data.item;
        this.fechatodos=this.fechasNotificados[0].fechatodos;
        this.fechaterna=this.fechasNotificados[0].fechaterna;
        this.fechaganador=this.fechasNotificados[0].fechaganador;

        if(this.fechatodos!=null){
          this.numeronotificado=this.numeronotificado+1;
        }
        if(this.fechaterna!=null){
          this.numeronotificado=this.numeronotificado+1;
        }
        if(this.fechaganador!=null){
          this.numeronotificado=this.numeronotificado+1;
        }

           }else{

     "se ejecuto mal hacer algo aqui"
    // this.terna=[];
     //this.totalpostulantes=this.users.length;
             }

           }, (err: HttpErrorResponse) => {
              "error general hacer algo aqui no llamo al servidor o un error grave en el servidor"
          if (err.error instanceof Error) {

          } else {

          }
           }
         );



    }

    verDatosGenerales(){
      // this.actas=this.actasAux;

        let data: any;

           data = {
           fx: 'verdatosobservacion',
           d: {"fidTema":this.idtema},
           dpro: 0,
           dus: 0,
           dcx: 1
           };

           this.encuestaserv.verfechasNotificados(data).subscribe(
           res => {
           let dataobjm: any;
           dataobjm = res;

           if (dataobjm.data.success && dataobjm.data.estado > 0)
           {
             "se ejecuto bien hacer algo aqui";

         this.datosgenerales=dataobjm.data.item;
        this.fechaelaboraObs=this.datosgenerales[0].tutem_fechaelabora;
        this.cargahorariaObs=this.datosgenerales[0].tem_cargahoraria;
        this.observaObs=this.datosgenerales[0].tem_observacion;
        (<HTMLInputElement>document.getElementById("txt_fechaelabora")).value=this.fechaelaboraObs;
        (<HTMLInputElement>document.getElementById("txt_carga_horariaobs")).value=this.cargahorariaObs;
        (<HTMLInputElement>document.getElementById("txtObservacion_tema")).value= this.observaObs;


           }else{

     "se ejecuto mal hacer algo aqui"
    // this.terna=[];
     //this.totalpostulantes=this.users.length;
             }

           }, (err: HttpErrorResponse) => {
              "error general hacer algo aqui no llamo al servidor o un error grave en el servidor"
          if (err.error instanceof Error) {

          } else {

          }
           }
         );



    }

    async enviarcorreosTerna() {

      // Primero esperamos que termine la consulta
      const existeTerna = await this.verTerna();

      // Si no existe terna, no mostramos el popup
      if (!existeTerna || this.terna.length === 0) {

        Swal.fire({
          icon: 'warning',
          title: 'Terna no disponible',
          text: 'No se encontraron participantes para la terna.',
          confirmButtonText: 'Aceptar'
        });

        return;
      }

      // Generar filas dinámicamente
      let filas = '';

      this.terna.forEach((persona: any) => {

        filas += `
          <tr style="text-align:center;">
            <td>
              <b>${persona.nombres}</b>
            </td>
            <td>
              <b>${persona.total_postulante}</b>
            </td>
          </tr>
        `;

      });

      // Mostrar popup
      const result = await Swal.fire({

        title: 'Notificación',

        html: `
          <h5 style="color:#0d2c6c;">
            <b>¿Desea notificar a los participantes (Terna) por correo?</b>
          </h5>

          <div class="table-responsive mt-3">

            <table class="table table-bordered table-striped">

              <thead>
                <tr style="text-align:center;">
                  <th>Nombres</th>
                  <th>Nota</th>
                </tr>
              </thead>

              <tbody>
                ${filas}
              </tbody>

            </table>

          </div>
        `,

        icon: 'question',

        showCancelButton: true,

        confirmButtonColor: '#3085d6',

        cancelButtonColor: '#d33',

        cancelButtonText: 'Cancelar',

        confirmButtonText: '¡Notificar!'

      });


      // Si presionó cancelar
      if (!result.isConfirmed) {
        return;
      }


      // ==========================================
      // ENVIAR CORREOS
      // ==========================================

      const data = {

        fx: 'notificarCalificadosterna',

        d: {
          fid: this.idtema,
          fnombretema: this.nombretema
        },

        dpro: 0,
        dus: 0,
        dcx: 1

      };


      try {

        const res: any = await firstValueFrom(
          this.encuestaserv.enviarcorreosparticipanteterna(data)
        );

        this.dat = res;

        const dataobj = res;

        if (
          dataobj?.data?.success &&
          dataobj.data.estado > 0
        ) {

          // Actualiza estado
          this.notificacionEstadoterna(this.idtema);

          await Swal.fire(
            '¡Notificado!',
            'Se ha notificado a los participantes.',
            'success'
          );

          this.visualizacionDatosGuardados();

        } else {

          await Swal.fire(
            'Información',
            'Los participantes han sido notificados con anterioridad.',
            'info'
          );

        }

      } catch (err) {

        console.error('❌ Error al enviar notificación:', err);

        Swal.fire(
          'Error',
          'No fue posible enviar la notificación.',
          'error'
        );

      }

    }


     verGanador(){
      let idpostulante
      // this.actas=this.actasAux;

        let data: any;

           data = {
           fx: 'verganador',
           d: {"fidTema":this.idtema},
           dpro: 0,
           dus: 0,
           dcx: 1
           };

           this.encuestaserv.verTernaGanadora(data).subscribe(
           res => {
           let dataobjm: any;
           dataobjm = res;

           if (dataobjm.data.success && dataobjm.data.estado > 0)
           {
             "se ejecuto bien hacer algo aqui";
         this.ganador=dataobjm.data.item;

        this.ganadordato1=this.ganador[0].nombres;


        this.ganadordatoN1=this.ganador[0].total_postulante;

       //
        /*this.totalpostulantes=this.users.length;
        for (var i = 0; i <= this.terna.length-1; i++) {
           idpostulante=this.terna[i].tutem_traid_postulante;
          console.log(idpostulante+" "+this.idtema)
        }*/
           }else{
     "se ejecuto mal hacer algo aqui"
    // this.terna=[];
     //this.totalpostulantes=this.users.length;
             }

           }, (err: HttpErrorResponse) => {
              "error general hacer algo aqui no llamo al servidor o un error grave en el servidor"
          if (err.error instanceof Error) {

          } else {

          }
           }
         );



    }




     enviarcorreosGanador(){
      //Consultar ganador
      this.verGanador();;

      Swal.fire({
        title: 'Notificación',
        text: "Desea notificar al participante por correo!"+this.terna,
        html:
    '<h5 style="color: #520B13;"><b>Desea notificar al participantes por correo!</b></h5>'+
    '<table class="table table-bordered"><tbody><tr style="text-align: center;">'+
       ' <td><b>Nombres</b></td>'+
        '<td><b>Nota</b></td></tr><tr>'+

        '<tr style="text-align: center;">'+
        ' <td><b>'+this.ganadordato1+'</b></td>'+
         '<td><b>'+this.ganadordatoN1+'</b></td></tr><tr>'
         ,
        icon: 'success',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        cancelButtonText: 'Cancelar',
        confirmButtonText: 'Notificar!'
        }).then((result) => {
        if (result.isConfirmed) {

      let data: any;

      data = {
      fx: 'notificarCalificadosganador',
      d: {"fid":this.idtema,"fnombretema":this.nombretema},
      dpro: 0,
      dus: 0,
      dcx: 1
      };

      this.encuestaserv.enviarcorreosparticipanteganador(data).subscribe(
      res => {
      let dataobj: any;
      dataobj = res;
      this.dat=dataobj;



      if (dataobj.data.success && dataobj.data.estado > 0)
      {
        this.notificacionEstadoganador(this.idtema);//actualiza estado notificado
        this.notificacionNoganador();

        Swal.fire(
          'Notificado!',
          'Se ha notificado al participante.',
          'success'

          )
          this.consultaporSeleccion();
          this.visualizacionDatosGuardados();

       // this.notificarcorreos(id);//envia correo a estudiantes

        //this.insertarLog(this.CookieService.get('usuario'),id,accion,descrip);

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
    })


    }

    notificacionNoganador(){
      let data: any;

          data = {
          fx: 'notificarNoganador',
          d: {"fid":this.idtema,"fnombretema":this.nombretema},
          dpro: 0,
          dus: 0,
          dcx: 1
          };

          this.encuestaserv.notificarEstadoganador(data).subscribe(
        res => {
          let dataobj: any;
          dataobj = res;


          if (dataobj.data.success && dataobj.data.estado > 0)
          {
            "se ejecuto bien hacer algo aqui";
          //	this.router.navigate(['/listarformularios']);
        //alert(this.idtema)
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

    onClickGuardarObservacion(){

      let fobservacion=(<HTMLInputElement>document.getElementById("txtObservacion_tema")).value;
      let cargah=(<HTMLInputElement>document.getElementById("txt_carga_horariaobs")).value;
      let fechaelabora=(<HTMLInputElement>document.getElementById("txt_fechaelabora")).value;
      let data: any;

          data = {
          fx: 'actualizarobservacion',
          d: {"ftem_observacion":fobservacion,"ftem_cargahoraria":cargah,"ftutem_fechaelabora":fechaelabora,"fid":this.idtema},
          dpro: 0,
          dus: 0,
          dcx: 1
          };

          this.encuestaserv.notificarEstado(data).subscribe(
        res => {
          let dataobj: any;
          dataobj = res;


          if (dataobj.data.success && dataobj.data.estado > 0)
          {
            "se ejecuto bien hacer algo aqui";
          //	this.router.navigate(['/listarformularios']);
        //alert(this.idtema)
        Swal.fire(
          'Actualizado!',
          'Se ingreso correctamente la observación.',
          'success'

          );
          (<HTMLInputElement>document.getElementById("txtObservacion_tema")).value="";
          (<HTMLInputElement>document.getElementById("txt_carga_horariaobs")).value="";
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


     notificacionEstado(id: any){
      this.cargarFechaHora();

      let festado="NOTIFICADO"
      let data: any;

          data = {
          fx: 'actualizarnotificado',
          d: {"festado":festado,"ffechanotifica":this.fecha,"fid":id},
          dpro: 0,
          dus: 0,
          dcx: 1
          };

          this.encuestaserv.notificarEstado(data).subscribe(
        res => {
          let dataobj: any;
          dataobj = res;


          if (dataobj.data.success && dataobj.data.estado > 0)
          {
            "se ejecuto bien hacer algo aqui";
          //	this.router.navigate(['/listarformularios']);
        //alert(this.idtema)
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


    notificacionEstadoterna(id: any){
      this.cargarFechaHora();
      let idpostulante
      for (var i = 0; i <= this.terna.length-1; i++) {
        idpostulante=this.terna[i].tutem_traid_postulante;
     //  console.log(idpostulante+" "+this.idtema)

      let festado="NOTIFICADO"
      let data: any;

          data = {
          fx: 'actualizarnotificadoterna',
          d: {"festado":festado,"ffechanotifica":this.fecha,"fid":id,"ftraid_postulante":idpostulante},
          dpro: 0,
          dus: 0,
          dcx: 1
          };

          this.encuestaserv.notificarEstadoterna(data).subscribe(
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
    }


    notificacionEstadoganador(id: any){
      this.cargarFechaHora();

      let festado="NOTIFICADO"
      let data: any;

          data = {
          fx: 'actualizarnotificadoganador',
          d: {"festado":festado,"ffechanotifica":this.fecha,"fid":id,"ftraid_postulante":this.terna[0].tutem_traid_postulante},
          dpro: 0,
          dus: 0,
          dcx: 1
          };

          this.encuestaserv.notificarEstadoganador(data).subscribe(
        res => {
          let dataobj: any;
          dataobj = res;


          if (dataobj.data.success && dataobj.data.estado > 0)
          {
            "se ejecuto bien hacer algo aqui";
          //	this.router.navigate(['/listarformularios']);
        //alert(this.idtema)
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



     ParticipantesSiNoDoc(valor:any){
      // this.actas=this.actasAux;alert(valor+this.idtema)
      let data: any;

           data = {
           fx: 'verpostulantesIdTemaSiNoDoc',
           d: {"fidTema":this.idtema,"fsinoDoc":valor},
           dpro: 0,
           dus: 0,
           dcx: 1
           };

           this.encuestaserv.getParticipantesIdTematDoc(data).subscribe(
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
     //Cambiar
     ParticipantesSiNoExp(valor:any){
      // this.actas=this.actasAux;alert(valor+this.idtema)
      let data: any;

           data = {
           fx: 'verpostulantesIdTemaSiNoExp',
           d: {"fidTema":this.idtema,"fsinoExp":valor},
           dpro: 0,
           dus: 0,
           dcx: 1
           };

           this.encuestaserv.getParticipantesIdTematDoc(data).subscribe(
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

     ParticipantesSiNoExpDoc(docente:any,experiencia:any){
      // this.actas=this.actasAux;
      let data: any;

           data = {
           fx: 'verpostulantesIdTemaSiNoExpDoc',
           d: {"fidTema":this.idtema,"fsinoDoc":docente,"fsinoExp":experiencia},
           dpro: 0,
           dus: 0,
           dcx: 1
           };

           this.encuestaserv.getParticipantesIdTematDoc(data).subscribe(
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
     verpdfHojaVida(adjunto:any){
      window.open("https://deadv.uta.edu.ec/getfileconvo.php?pdf="+adjunto+"", '_self');
     // window.open("http://educaciononline.uta.edu.ec:8080/DEaDV_Proyectos/convocatoria/2023/1805339627_7_7_2023_HV.pdf")
     }

     totalCalificados: number = 0;
     ParticipantesIdTemat(valor:any){
      // this.actas=this.actasAux;

        let data: any;

           data = {
           fx: 'verpostulantesIdTema',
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
         this.totalCalificados = this.users.filter((u: any) => u.tut_estado === 'CALIFICADO').length;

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
    this.fecha=h+' '+hora;

    }



}
