import { Component, OnInit } from '@angular/core';
import { EncuestaService } from 'src/app/servicios/encuesta.service';
import { HttpErrorResponse,HttpEventType,HttpClient } from '@angular/common/http';
import Swal from 'sweetalert2';
import { CookieService } from "ngx-cookie-service";
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';

import { map, catchError } from "rxjs/operators";
import { throwError } from "rxjs";

@Component({
  selector: 'app-encuesta',
  templateUrl: './encuesta.component.html',
  styleUrls: ['./encuesta.component.css']
})
export class EncuestaComponent implements OnInit {
  archivo = {
    nombre: null,
    nombreArchivo: {},
    base64textString: {}
  };
  archivoP = {
    nombreP: null,
    nombreArchivoP: {},
    base64textStringP: {}
  };
  archivoV = {
    nombreV: null,
    nombreArchivoV: {},
    base64textStringV: {}
  };
  archivoguardar:any="";
  archivoguardarPre:any="";
  archivoguardarVirt:any="";
  anio:any;
  aniopost:any;
  categorias: any = [];
  codigocategoria:any;
  modulos:any=[];
  tematicaInv:any=[];
  usuarioscedula: any = [];
  usuarioscorreo: any = [];
  roles: any = [];
  ipAddress: any;
  fecha: any;
  tipodocu:any=0;
  mivalor:any;
  public navegador:any;
  valoresPalabra: any = [];
  constructor(public CookieService:CookieService,private encuestaserv: EncuestaService,private http: HttpClient,public router: Router) { }
  usuarios: any = [];
  tematicas: any = [];
  tematicasEspecificas: any = [];
  tematicasTics: any = [];
  tematicasInvestigacion: any = [];
  tematicasSalud: any = [];
  tematicasGerencial: any = [];
  element = false;
  elementTematicas = true;
  elementDatos = false;
  elementHojaVida = false;
  elementResumen = false;

  //visualizar Virtual-Presencial
  archivoVirtual = false;
  archivopresencial = false;

  //Subida Virtual-Presencial-hoja de vida
  archivoSubidoVirtual = false;
  archivoSubidopresencial = false;
  archivoSubidoHV = false;

  progress:any;
  ideLogeado:any;
  usuarioLogeado: any = [];
//valores
ftra_tipo_documento:any="Tipo de documento...";
  ftra_cedula:any;
  ftra_nombres:any;
  ftra_apellidos:any;
  ftra_ciudad:any;
  ftra_fecha_nacimiento:any;
  ftra_correo:any;
	ftra_celular:any;
  ftra_titulo_tercer:any;
  ftra_titulo_cuarto:any;
  ftra_titulo_adicional:any;
  ftra_docente:any;
  ftra_experiencia_capacitacion:any;
  ftra_tiempo_experiencia:any;
  tra_tipotutorPV:any;
  tra_expCap:any;


  //estudiantes array tabla
	public fieldArray: Array<any> = [];
	public newAttribute: any = {};
  public fieldArray1: Array<any> = [];

  public fieldArraySel: Array<any> = [];
	public newAttributeSel: any = {};
  public postulacionesAnteriores: any = [];

  ngOnInit(): void {
   this.ideLogeado=this.CookieService.get('usuario');
   if(this.ideLogeado==""){
    this.router.navigate(['/','ingreso']);
  }else{
    this.cargarTematicas();
   this.cargarTematicasEspecificas();
   this.cargarTematicasInvestigacion();
   this.cargarTematicasTics();
   this.cargarTematicasSalud();
   this.cargarTematicasGerencial();
   this.cargarFechaHora();
   this.checkLogeado();
   this.mostrar();


  }
  this.verpostulaciones();

  }





  mostrar(){
    (<HTMLInputElement>document.getElementById("layoutSidenav")).style.display = 'block';
    (<HTMLInputElement>document.getElementById("sidebarToggle")).style.display = 'block';

  }


     //PARA SUBIR CERTIFICADOS CLASES PRESENCIALES
     seleccionarArchivoVirt(event:any) {
      var files = event.target.files;
      var file = files[0];
      var tipoarchivo=file.type;
      var separado=tipoarchivo.split("/");
      var tipo=separado[1];
      if(tipo=='pdf'){
      this.archivo.nombreArchivo = this.ftra_cedula+'_'+this.anio+'_Virtual'+'.'+tipo;
      this.archivoguardarVirt=this.ftra_cedula+'_'+this.anio+'_Virtual'+'.'+tipo;

      if(files && file) {
        var reader = new FileReader();
        reader.onload = this._handleReaderLoadedPre.bind(this);
        reader.readAsBinaryString(file);
      }
    }else{
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'El archivo debe ser en formato PDF!',
        denyButtonText: `Aceptar`
      });
      (<HTMLInputElement>document.getElementById("txtfile_virt")).value="";
    }
    }

    _handleReaderLoadedVirt(readerEvent:any) {
      let binaryString = readerEvent.target.result;
    if(this.archivo==null){}else{
      this.archivo.base64textString =btoa(binaryString);}
    }
    uploadVirt() {

      this.encuestaserv.uploadFilePre(this.archivo).subscribe(
        datos => {

            console.log('mensaje'+datos);
            this.archivoSubidoVirtual=true;

        }
      );
    }//FIN DE SUBIDA CERTIFICADOS CLASES PRESENCIALES

    //PARA SUBIR CERTIFICADOS CLASES PRESENCIALES
    seleccionarArchivoPres(event:any) {
      var files = event.target.files;
      var file = files[0];
      var tipoarchivo=file.type;
      var separado=tipoarchivo.split("/");
      var tipo=separado[1];
      if(tipo=='pdf'){
      this.archivo.nombreArchivo = this.ftra_cedula+'_'+this.anio+'_Presencial'+'.'+tipo;
      this.archivoguardarPre=this.ftra_cedula+'_'+this.anio+'_Presencial'+'.'+tipo;

      if(files && file) {
        var reader = new FileReader();
        reader.onload = this._handleReaderLoadedPre.bind(this);
        reader.readAsBinaryString(file);
      }
    }else{
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'El archivo debe ser en formato PDF!',
        denyButtonText: `Aceptar`
      });
      (<HTMLInputElement>document.getElementById("txtfile_pre")).value="";
    }
    }

    _handleReaderLoadedPre(readerEvent:any) {
      let binaryString = readerEvent.target.result;
    if(this.archivo==null){}else{
      this.archivo.base64textString =btoa(binaryString);}
    }
    uploadPre() {

      this.encuestaserv.uploadFilePre(this.archivo).subscribe(
        datos => {

            console.log('mensaje'+datos);
            this.archivoSubidopresencial=true;

        }
      );
    }//FIN DE SUBIDA CERTIFICADOS CLASES PRESENCIALES


  //PARA SUBIR HOJA DE VIDA
  seleccionarArchivo(event:any) {
    var files = event.target.files;
    var file = files[0];
    var tipoarchivo=file.type;

    var separado=tipoarchivo.split("/");
    var tipo=separado[1];
    if(tipo=='pdf'){
      this.archivo.nombreArchivo = this.ftra_cedula+'_'+this.anio+'_HV'+'.'+tipo;
    this.archivoguardar=this.ftra_cedula+'_'+this.anio+'_HV'+'.'+tipo;

    if(files && file) {
      var reader = new FileReader();
      reader.onload = this._handleReaderLoaded.bind(this);
      reader.readAsBinaryString(file);
    }
    }else{
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'El archivo debe ser en formato PDF!',
        denyButtonText: `Aceptar`
      });
      (<HTMLInputElement>document.getElementById("txtfile_hv")).value="";
    }

  }

  _handleReaderLoaded(readerEvent:any) {
    let binaryString = readerEvent.target.result;
  if(this.archivo==null){}else{
    this.archivo.base64textString =btoa(binaryString);}
  }
  upload() {

    this.encuestaserv.uploadFile(this.archivo).subscribe(
      datos => {

          console.log('mensaje'+datos);
          this.archivoSubidoHV=true;

      }
    );
  }//FIN DE SUBIDA HOJA DE VIDA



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
      this.ftra_tipo_documento=this.usuarioLogeado[0].tratipo;
      this.ftra_cedula = this.usuarioLogeado[0].traidentificacion;
      this.ftra_nombres = this.usuarioLogeado[0].tranombres;
      this.ftra_apellidos = this.usuarioLogeado[0].traapellidos;
      //this.ftra_ciudad = (<HTMLInputElement>document.getElementById("txt_ciudad")).value;
      this.ftra_fecha_nacimiento = this.usuarioLogeado[0].trafechanacimiento;
      this.ftra_correo = this.usuarioLogeado[0].tracorreo;
      this.ftra_celular = this.usuarioLogeado[0].tratelefono;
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


valoresTomados(){
  this.ftra_tipo_documento=(<HTMLInputElement>document.getElementById("cbx_tipodoc")).value;
  this.ftra_cedula = (<HTMLInputElement>document.getElementById("txt_cedula")).value;
  this.ftra_nombres = (<HTMLInputElement>document.getElementById("txt_nombres")).value;
  this.ftra_apellidos = (<HTMLInputElement>document.getElementById("txt_apellidos")).value;
  this.ftra_ciudad = (<HTMLInputElement>document.getElementById("txt_ciudad")).value;
  this.ftra_fecha_nacimiento = (<HTMLInputElement>document.getElementById("txt_fecha_nac")).value;
  this.ftra_correo = (<HTMLInputElement>document.getElementById("txt_correo")).value;
  this.ftra_celular = (<HTMLInputElement>document.getElementById("txt_telefono")).value;
  this.ftra_titulo_tercer = (<HTMLInputElement>document.getElementById("txt_tercernivel")).value;
  this.ftra_titulo_cuarto = (<HTMLInputElement>document.getElementById("txt_cuartonivel")).value;
  this.ftra_titulo_adicional = (<HTMLInputElement>document.getElementById("txt_titu_adicional")).value;
  this.tra_tipotutorPV = (<HTMLInputElement>document.getElementById("cbx_tutor_dependencia")).value;
  this.ftra_docente = (<HTMLInputElement>document.getElementById("cbx_docente")).value;
  this.ftra_experiencia_capacitacion = (<HTMLInputElement>document.getElementById("cbx_experiencia")).value;
  this.ftra_tiempo_experiencia = (<HTMLInputElement>document.getElementById("txt_anios_exp")).value;

  if (this.ftra_cedula.toString() == "") {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      showDenyButton: true,
      showConfirmButton: false,
      text: 'Ingresar la cédula!',
      denyButtonText: `Aceptar`
    });
    this.elementDatos= true;
    this.elementHojaVida=false;
    this.elementTematicas=false;
  }else if(this.ftra_nombres.toString() == "") {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      showDenyButton: true,
      showConfirmButton: false,
      text: 'Ingresar el nombre!',
      denyButtonText: `Aceptar`
    });

    this.elementDatos= true;
    this.elementHojaVida=false;
    this.elementTematicas=false;
  }else if (this.ftra_apellidos.toString() == "") {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      showDenyButton: true,
      showConfirmButton: false,
      text: 'Ingresar los apellidos!',
      denyButtonText: `Aceptar`
    });
    this.elementDatos= true;
    this.elementHojaVida=false;
    this.elementTematicas=false;
  }else if (this.ftra_ciudad.toString() == "") {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      showDenyButton: true,
      showConfirmButton: false,
      text: 'Ingresar la ciudad',
      denyButtonText: `Aceptar`
    });
    this.elementDatos= true;
    this.elementHojaVida=false;
    this.elementTematicas=false;
  }
  else if (this.ftra_fecha_nacimiento.toString() == "") {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      showDenyButton: true,
      showConfirmButton: false,
      text: 'Ingresar la fecha de nacimiento',
      denyButtonText: `Aceptar`
    });
    this.elementDatos= true;
    this.elementHojaVida=false;
    this.elementTematicas=false;
  }else if (this.ftra_correo.toString() == "") {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      showDenyButton: true,
      showConfirmButton: false,
      text: 'Ingresar el correo',
      denyButtonText: `Aceptar`
    });
    this.elementDatos= true;
    this.elementHojaVida=false;
    this.elementTematicas=false;
  }else if (this.ftra_celular.toString() == "") {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      showDenyButton: true,
      showConfirmButton: false,
      text: 'Ingresar su celular',
      denyButtonText: `Aceptar`
    });
    this.elementDatos= true;
    this.elementHojaVida=false;
    this.elementTematicas=false;
  }
  else if (this.ftra_titulo_tercer.toString() == "") {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      showDenyButton: true,
      showConfirmButton: false,
      text: 'Ingresar su titulo de tercer nivel',
      denyButtonText: `Aceptar`
    });
    this.elementDatos= true;
    this.elementHojaVida=false;
    this.elementTematicas=false;
  }else if (this.ftra_titulo_cuarto.toString() == "") {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      showDenyButton: true,
      showConfirmButton: false,
      text: 'Ingresar su titulo de cuarto nivel',
      denyButtonText: `Aceptar`
    });
    this.elementDatos= true;
    this.elementHojaVida=false;
    this.elementTematicas=false;
  }


}


valoresRecuperados(){

  this.ftra_tipo_documento=(<HTMLInputElement>document.getElementById("cbx_tipodoc")).value;
  this.ftra_cedula = (<HTMLInputElement>document.getElementById("txt_cedula")).value;
  this.ftra_nombres = (<HTMLInputElement>document.getElementById("txt_nombres")).value;
  this.ftra_apellidos = (<HTMLInputElement>document.getElementById("txt_apellidos")).value;
  this.ftra_ciudad = (<HTMLInputElement>document.getElementById("txt_ciudad")).value;
  this.ftra_fecha_nacimiento = (<HTMLInputElement>document.getElementById("txt_fecha_nac")).value;
  this.ftra_correo = (<HTMLInputElement>document.getElementById("txt_correo")).value;
  this.ftra_celular = (<HTMLInputElement>document.getElementById("txt_telefono")).value;
  this.ftra_titulo_tercer = (<HTMLInputElement>document.getElementById("txt_tercernivel")).value;
  this.ftra_titulo_cuarto = (<HTMLInputElement>document.getElementById("txt_cuartonivel")).value;
  this.ftra_titulo_adicional = (<HTMLInputElement>document.getElementById("txt_titu_adicional")).value;
  this.ftra_docente = (<HTMLInputElement>document.getElementById("cbx_docente")).value;
  this.tra_tipotutorPV = (<HTMLInputElement>document.getElementById("cbx_tutor_dependencia")).value;
  this.ftra_experiencia_capacitacion = (<HTMLInputElement>document.getElementById("cbx_experiencia")).value;
  this.ftra_tiempo_experiencia = (<HTMLInputElement>document.getElementById("txt_anios_exp")).value;



}
finalizar(){
  this.elementResumen=false;
  this.elementHojaVida=false;
  this.router.navigate(['perfil']);

}

verificarDatos(){
  if(this.archivoSubidoHV==true){
  const swalWithBootstrapButtons = Swal.mixin({
    customClass: {
      confirmButton: 'btn btn-success',
      cancelButton: 'btn btn-danger'
    },
    buttonsStyling: false
  })
  Swal.fire({
		title: 'Finalizar y enviar',
		text: "Desea enviar su postulación!",
		icon: 'success',
		showCancelButton: true,
		customClass: {
			confirmButton: 'btn btn-success',
			cancelButton: 'btn btn-danger'
		  },
		cancelButtonColor: '#d33',
		confirmButtonText: 'Si, postularme!',
		cancelButtonText: 'No, revisar!',
    reverseButtons: true

	  }).then((result) => {
		if (result.isConfirmed) {
      this.guardarPostulante();

      swalWithBootstrapButtons.fire(
        'Guardado!',
        'Su postulación ha sido enviada con éxito.',
        'success'
      )
      this.elementResumen=true;
      this.elementHojaVida=false;

    }})
  }else{
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      showDenyButton: true,
      showConfirmButton: false,
      text: 'Ingrese su Hoja de vida',
      denyButtonText: `Aceptar`
    });
  }
}

  guardarPostulante(){


    let data: any;

		    data = {
           fx:"insertarpostulantes","d":{"ftra_tipo":this.ftra_tipo_documento,"ftra_cedula":this.ftra_cedula,"ftra_nombres":this.ftra_nombres,
          "ftra_apellidos":this.ftra_apellidos,"ftra_fecha_nacimiento":this.ftra_fecha_nacimiento,"ftra_ciudad":this.ftra_ciudad,
          "ftra_correo":this.ftra_correo,"ftra_celular":this.ftra_celular,"ftra_titulo_tercer":this.ftra_titulo_tercer,
          "ftra_titulo_cuarto":this.ftra_titulo_cuarto,"ftra_titulo_adicional":this.ftra_titulo_adicional,
          "ftra_docente":this.ftra_docente,"ftra_relacion":this.tra_tipotutorPV,"ftra_tematica":"["+this.fieldArray1+"]",
          "ftra_experiencia_capacitacion":this.ftra_experiencia_capacitacion,"ftra_tiempo_experiencia":this.ftra_tiempo_experiencia,"ftra_adjunto":this.archivoguardar,"ftra_fecha_registro":this.fecha
        },
		    dpro: 0,
		    dus: 0,
		    dcx: 1
		    };
		    this.encuestaserv.guardarPostulante(data).subscribe(
          res => {
		    let dataobj: any;
		    dataobj = res;
		    if (dataobj.data.success && dataobj.data.estado > 0)
		    {
          if(this.archivoguardar!=""){
            this.guardarPostulanteDocumento(dataobj.data.rcount);
          }
          if(this.archivoSubidopresencial==true){
          this.guardarPostulanteDocumentoPres(dataobj.data.rcount);
          }
          if(this.archivoSubidoVirtual==true){
            this.guardarPostulanteDocumentoVirt(dataobj.data.rcount);
          }
          this.guardarPostulanteTematicas(dataobj.data.rcount);//Aqui aumentar el id de creacio para verificar
				"se ejecuto bien hacer algo aqui";
		/*  Swal.fire({
			position: 'center',
			icon: 'success',
			title: 'Guardado',
			text: "Bienvenid@, su postulacion se ha guardado con exito",
			showConfirmButton: false,
			timer: 2500
		  })
     // location.href="https://deadv.uta.edu.ec/";
*/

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

guardarPostulanteDocumento(id_postulacion:any){

  let data: any;

      data = {
        fx:"insertarpostulantesdocumentos","d":{"ftra_adjunto":this.archivoguardar,"ftra_fecha_registro":this.fecha,"ftra_cedula":this.ftra_cedula,"ftutem_traid_postulante":id_postulacion
      },
      dpro: 0,
      dus: 0,
      dcx: 1
      };
      this.encuestaserv.guardarTutorDocumentos(data).subscribe(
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

guardarPostulanteDocumentoPres(id_postulacion:any){


  let data: any;

      data = {
        fx:"insertarpostulantesdocumentos","d":{"ftra_adjunto":this.archivoguardarPre,"ftra_fecha_registro":this.fecha,"ftra_cedula":this.ftra_cedula,"ftutem_traid_postulante":id_postulacion
      },
      dpro: 0,
      dus: 0,
      dcx: 1
      };
      this.encuestaserv.guardarTutorDocumentos(data).subscribe(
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

guardarPostulanteDocumentoVirt(id_postulacion: any){


  let data: any;

      data = {
        fx:"insertarpostulantesdocumentos","d":{"ftra_adjunto":this.archivoguardarVirt,"ftra_fecha_registro":this.fecha,"ftra_cedula":this.ftra_cedula,"ftutem_traid_postulante":id_postulacion
      },
      dpro: 0,
      dus: 0,
      dcx: 1
      };
      this.encuestaserv.guardarTutorDocumentos(data).subscribe(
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

vertematicasAnteriores(){

}
verpostulaciones(){

  let data: any;

       data = {
       fx: 'vertematicaspostuladas',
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
     this.postulacionesAnteriores=dataobjm.data.item;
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
tematicasPostulanteAplicables(){

//ver si ya postulo en esa tematica
  for (let i = 0; i < this.fieldArray.length; i++) {
  for (let j = 0; j < this.postulacionesAnteriores.length; j++) {
    if(this.fieldArray[i]==this.postulacionesAnteriores[j].tratem_codigo){
      this.fieldArray.splice(i, 1);
}
  }

}

}

guardarPostulanteTematicas(id_postulacion:any){
  this.tematicasPostulanteAplicables();
  for (let i = 0; i < this.fieldArray.length; i++) {

    //ver si ya postulo en esa tematica

  let data: any;

      data = {
        fx:"insertarpostulantestematicas","d":{"ftra_cedula":this.ftra_cedula,"ftem_codigo":this.fieldArray[i],"ftutem_fecha_registro":this.fecha,"ftutem_traid_postulante":id_postulacion
      },
      dpro: 0,
      dus: 0,
      dcx: 1
      };
      this.encuestaserv.guardarTutorDocumentos(data).subscribe(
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

  cargarTematicas(){
    let data: any;

		    data = {
		    fx: 'vertematicas',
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

  cargarTematicasEspecificas(){
    let data: any;

		    data = {
		    fx: 'vertematicasespecificas',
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
        this.tematicasEspecificas=dataobj.data.item;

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

  tematicasChecked(values:any,valores:any):boolean {

    for (let index = 0; index < valores.length; index++) {
      if(valores[index] == values.temid)
      {
        return true;
      }

    }

    return false;

  }

  Checkpresencial(values:any):boolean {
    if (values.target.checked)
     {
      this.archivopresencial=true;
        return true;
      }


      this.archivopresencial=false;
    return false;
   // alert(values.target.checked)
    this.archivopresencial=true;

  }

  Checkvirtual(values:any):boolean {
    if (values.target.checked)
     {
      this.archivoVirtual=true;
        return true;
      }


      this.archivoVirtual=false;
    return false;
   // alert(values.target.checked)
    this.archivopresencial=true;

  }


  tematicasSeleccionadas(values:any,valores:any):void {

    if (values.target.checked)
     {
       var valores=values.target.value;
       var separadoSel=valores.split(".");
      this.fieldArray.push(separadoSel[0]);
      this.fieldArraySel.push(separadoSel[1]);

  }else{
    var valores=values.target.value;
       var separadoSel=valores.split(".");
    for (let i = 0; i < this.fieldArray.length; i++) {

      if(this.fieldArray[i]==separadoSel[0]){
        this.fieldArray.splice(i, 1);
        this.fieldArraySel.splice(i, 1);
      }

    }


  }
  this.tematicaInv= this.fieldArray

}

  showData() {
    return (this.element = true);
  }
  hideData() {
    return (this.element = false);
  }

  //pagina 1
  showInformacionPersonal() {
    this.elementDatos = true;
    this.elementTematicas = false;
    this.quitarComillas();
    this.valoresTomados();
   // this.valoresRecuperados()



  }
//pagina 2
  showHojaVida() {
    this.elementDatos = false;
    this.elementHojaVida = true;
    this.valoresTomados();


  }
  hidePersonalAtras() {
    this.elementDatos = false;
    this.elementTematicas = true;
    this.valoresRecuperados();


  }
  //pagina 3
  hideHojaVidaAtras() {
    this.elementDatos = true;
    this.elementHojaVida = false;

  }


quitarComillas() {
  let arraySinComas = this.fieldArray.map( elemento => elemento.split(', ')).flat()
  this.fieldArray1 = arraySinComas.map( elemento => parseFloat(elemento))

}


  cargarTematicasTics(){
    let data: any;

		    data = {
		    fx: 'vertematicastics',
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
        this.tematicasTics=dataobj.data.item;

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

  cargarTematicasInvestigacion(){
    let data: any;

		    data = {
		    fx: 'vertematicasinvestigacion',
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
        this.tematicasInvestigacion=dataobj.data.item;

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

  cargarTematicasSalud(){
    let data: any;

		    data = {
		    fx: 'vertematicassalud',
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
        this.tematicasSalud=dataobj.data.item;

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
  cargarTematicasGerencial(){
    let data: any;

		    data = {
		    fx: 'vertematicasgerencial',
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
        this.tematicasGerencial=dataobj.data.item;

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
  tipotutor(valor:any){
    this.tra_tipotutorPV=valor;
    }
    tipoExperienciaCap(valor:any){
      this.tra_expCap=valor;
     // (<HTMLInputElement>document.getElementById("txt_cedula")).value="";
      }

  tipodocumento(valor:any){
    this.tipodocu=valor;
   // (<HTMLInputElement>document.getElementById("txt_cedula")).value="";
    }

    checkCedula(evt:any){
      if(this.tipodocu.toString()== "Seleccionar" || this.tipodocu.toString()== 0){
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          showDenyButton: true,
          showConfirmButton: false,
          text: 'Seleccione el tipo de identificación!',
          denyButtonText: `Aceptar`
          });
          (<HTMLInputElement>document.getElementById("txt_cedula")).value="";
          this.limpiar();
      }
    }

    checkUsuarios(evt: any){
      let value = (<HTMLInputElement>document.getElementById("txt_cedula")).value;

      let data: any;

          data = {
          fx: 'verusuariocedula',
          d: {"fid":value},
          dpro: 0,
          dus: 0,
          dcx: 1
          };

          this.encuestaserv.getDatosId(data).subscribe(
            res => {
          let dataobj: any;
          dataobj = res;


          if (dataobj.data.success && dataobj.data.estado > 0)
          {
          "se ejecuto bien hacer algo aqui";
          this.usuarios=dataobj.data.item;
          (<HTMLInputElement>document.getElementById("inputnombres")).value=this.usuarios[0].nombres;
          (<HTMLInputElement>document.getElementById("inputcorreoi")).value=this.usuarios[0].correo;
          (<HTMLInputElement>document.getElementById("inputtelefono")).value=this.usuarios[0].telefono;
          (<HTMLInputElement>document.getElementById("inputid")).value=this.usuarios[0].id;



    }else{
        //  (<HTMLInputElement>document.getElementById("crearUsuario")).style.display="block";
         // this.limpiar();
        //	this.fieldArraydoce.splice(0, 1);
        //	this.fieldArrayEst.splice(0, 1);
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
    limpiar(){
      (<HTMLInputElement>document.getElementById("txt_fecha_nac")).value="";
      (<HTMLInputElement>document.getElementById("txt_nombres")).value="";
      (<HTMLInputElement>document.getElementById("txt_apellidos")).value="";
      (<HTMLInputElement>document.getElementById("txt_telefono")).value="";
      (<HTMLInputElement>document.getElementById("txt_correo")).value="";
      (<HTMLInputElement>document.getElementById("txt_ciudad")).value="";
      (<HTMLInputElement>document.getElementById("txt_docente")).value="";
      }

    onFocusOutEvent(event: any){
      var documento = (<HTMLInputElement>document.getElementById("cbx_tipodoc")).value;
      var cedulaN = (<HTMLInputElement>document.getElementById("txt_cedula")).value;

      if (this.tipodocu.toString() == "Cedula") {
        let valor=(event.target.value);
        if(valor.length<10){
          Swal.fire({
            icon: 'error',
            title: 'Oops...',
            showDenyButton: true,
            showConfirmButton: false,
            text: 'Ingresar identificación correcta!',
            denyButtonText: `Aceptar`
          });
        }else{
          //  this.validarCedula(cedulaN);

            if(this.validarCedula(cedulaN)){
           let data: any;

               data = {
               fx: 'verdatosid',
               d: {"fid":cedulaN},
               dpro: 0,
               dus: 0,
               dcx: 1
               };

               this.encuestaserv.getDatosId(data).subscribe(
                 res => {
               let dataobj: any;
               dataobj = res;


               if (dataobj.data.success && dataobj.data.estado > 0)
               {
               "se ejecuto bien hacer algo aqui";

                this.usuarios=dataobj.data.item;
                (<HTMLInputElement>document.getElementById("cbx_tipodoc")).value=this.usuarios[0].tratipo;
                (<HTMLInputElement>document.getElementById("txt_cedula")).value=this.usuarios[0].tracedula;
                (<HTMLInputElement>document.getElementById("txt_nombres")).value=this.usuarios[0].tranombres;
                (<HTMLInputElement>document.getElementById("txt_correo")).value=this.usuarios[0].tracorreo;
                (<HTMLInputElement>document.getElementById("txt_telefono")).value=this.usuarios[0].tracelular;
                (<HTMLInputElement>document.getElementById("txt_apellidos")).value=this.usuarios[0].traapellidos;
                (<HTMLInputElement>document.getElementById("txt_ciudad")).value=this.usuarios[0].traciudad;
                (<HTMLInputElement>document.getElementById("txt_fecha_nac")).value=this.usuarios[0].trafechanacimiento;
                (<HTMLInputElement>document.getElementById("cbx_docente")).value=this.usuarios[0].tradocente;
                (<HTMLInputElement>document.getElementById("cbx_tutor_dependencia")).value=this.usuarios[0].tra_relacion;
                (<HTMLInputElement>document.getElementById("txt_tercernivel")).value=this.usuarios[0].tratitulo_tercer;
                (<HTMLInputElement>document.getElementById("txt_cuartonivel")).value=this.usuarios[0].tratitulo_cuarto;
                (<HTMLInputElement>document.getElementById("txt_titu_adicional")).value=this.usuarios[0].tratitulo_adicional;
                (<HTMLInputElement>document.getElementById("cbx_experiencia")).value=this.usuarios[0].traexperiencia_capacitacion;
                (<HTMLInputElement>document.getElementById("txt_anios_exp")).value=this.usuarios[0].tratiempo_experiencia;
                //this.tra_tipotutorPV=this.usuarios[0].tradocente;


               //swal( "Oops" ,  "Something went wrong!" ,  "error" );

               }else{
               this.limpiar();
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
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              showDenyButton: true,
              showConfirmButton: false,
              text: 'La identificación ingresada no es correcta!',
              denyButtonText: `Aceptar`
              });
              (<HTMLInputElement>document.getElementById("txt_cedula")).value="";
          }
          }//no es cedula
        }//else para pasaporte
        else{
          let data: any;

               data = {
               fx: 'verdatosid',
               d: {"fid":cedulaN},
               dpro: 0,
               dus: 0,
               dcx: 1
               };

               this.encuestaserv.getDatosId(data).subscribe(
                 res => {
               let dataobj: any;
               dataobj = res;


               if (dataobj.data.success && dataobj.data.estado > 0)
               {
               "se ejecuto bien hacer algo aqui";

                this.usuarios=dataobj.data.item;
                (<HTMLInputElement>document.getElementById("txt_nombres")).value=this.usuarios[0].tranombres;
               // (<HTMLInputElement>document.getElementById("txt_correo")).value=this.usuarios[0].correo;
               // (<HTMLInputElement>document.getElementById("txt_telefono")).value=this.usuarios[0].telefono;
                (<HTMLInputElement>document.getElementById("txt_apellidos")).value=this.usuarios[0].traapellidos;
               }else{
              // this.limpiar();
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




      validarNombre(evt: any){
        let value = (<HTMLInputElement>document.getElementById("txt_nombres")).value;

      for (let char of value) {
        var NUMERO_REGEX = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ /s]*$/;
        if(!NUMERO_REGEX.test(char)){
          Swal.fire({
            icon: 'error',
            title: 'Oops...',
            showDenyButton: true,
            showConfirmButton: false,
            text: 'Ingrese solo letras!',
            denyButtonText: `Aceptar`
            });
          var re = char.toUpperCase();
          var newstr = value.replace(re, "");
          (<HTMLInputElement>document.getElementById("txt_nombres")).value=newstr;
        }

      }

      }
      validarApellido(evt: any){
        let value = (<HTMLInputElement>document.getElementById("txt_apellidos")).value;
      for (let char of value) {
        var NUMERO_REGEX = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ /s]*$/;
        if(!NUMERO_REGEX.test(char)){
          (char);
          Swal.fire({
            icon: 'error',
            title: 'Oops...',
            showDenyButton: true,
            showConfirmButton: false,
            text: 'Ingrese solo letras!',
            denyButtonText: `Aceptar`
            });
          var re = char;
          var newstr = value.replace(re, "");
          (<HTMLInputElement>document.getElementById("txt_apellidos")).value=newstr;
        }
      }
      }
      validarTelefono(evt: any){
        let value = (<HTMLInputElement>document.getElementById("txt_telefono")).value;
        for (let char of value) {
          var NUMERO_REGEX = /[0-9]/;
          if(!NUMERO_REGEX.test(char)){
            (char);
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              showDenyButton: true,
              showConfirmButton: false,
              text: 'Ingrese solo números!',
              denyButtonText: `Aceptar`
              });
            var re = char;
            var newstr = value.replace(re, "");
            (<HTMLInputElement>document.getElementById("txt_telefono")).value=newstr;
          }
        }
      }

      GuardarUsuario(){
        var cedulaN = (<HTMLInputElement>document.getElementById("txt_cedula")).value;
        var nombres = (<HTMLInputElement>document.getElementById("txt_nombres")).value;
        var apellidos = (<HTMLInputElement>document.getElementById("txt_apellidos")).value;
        var telefono = (<HTMLInputElement>document.getElementById("txt_telefono")).value;
        var correo = (<HTMLInputElement>document.getElementById("txt_correoins")).value;
        var rol = (<HTMLInputElement>document.getElementById("cbx_Rol")).value;
        var usu = (<HTMLInputElement>document.getElementById("txt_usu")).value;
        var contra = (<HTMLInputElement>document.getElementById("txt_contrase")).value;
        const originalString = correo;
    const splitcorreo = originalString.split("@");
    var basecorreo="uta.edu.ec";
    const rolstring = rol;
    let splitrol = rolstring.split("-");
    if(splitrol[0]=='0' || splitrol[0]=='1' || splitrol[0]=='3'){
      usu=correo;
      contra=cedulaN;
      }
    if (cedulaN.toString() == "") {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'Ingresar identificacion!',
        denyButtonText: `Aceptar`
      });
    } else if (rol.toString() == "") {

      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'Seleccione un rol!',
        denyButtonText: `Aceptar`
      });
    }else if (nombres.toString() == "") {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'Ingresar los nombres!',
        denyButtonText: `Aceptar`
      });
    } else if (apellidos.toString() == "") {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'Ingresar los apellidos!',
        denyButtonText: `Aceptar`
      });
    } else if (correo.toString() == "") {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'Ingresar el correo !',
        denyButtonText: `Aceptar`
      });
    }else if (splitcorreo[1] != basecorreo) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'Ingrese correo institucional!',
        denyButtonText: `Aceptar`
      });
    }else
      if (usu.toString() == "") {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          showDenyButton: true,
          showConfirmButton: false,
          text: 'Ingresar el usuario !',
          denyButtonText: `Aceptar`
        });
      }else if (contra.toString() == "") {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          showDenyButton: true,
          showConfirmButton: false,
          text: 'Ingrese la contraseña!',
          denyButtonText: `Aceptar`
        });
      }
    else{
        let data: any;

            data = {
            fx: 'insertarusuario',
            d: {"identificacion":cedulaN,"apellidos":apellidos, "nombres":nombres,"telefono":telefono,
            "correo":correo,"rolid":splitrol[0],"contra":contra,"usu":usu},
            dpro: 0,
            dus: 0,
            dcx: 1
            };

            this.encuestaserv.guardarPostulante(data).subscribe(
              res => {
            let dataobj: any;
            dataobj = res;


            if (dataobj.data.success && dataobj.data.estado > 0)
            {
            "se ejecuto bien hacer algo aqui";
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
      }


  cargarcategorias(){

    let data: any;

		    data = {
		    fx: 'vercategorias',
		    d: {},
		    dpro: 0,
		    dus: 0,
		    dcx: 1
		    };

		    this.encuestaserv.getcategorias(data).subscribe(
          res => {
		    let dataobj: any;
		    dataobj = res;


		    if (dataobj.data.success && dataobj.data.estado > 0)
		    {
				"se ejecuto bien hacer algo aqui";
        this.categorias=dataobj.data.item;
       // (this.facultades);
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
  categoriaSeleccionada(valor:any){
    this.codigocategoria=valor;
    this.cargarmodulosID(this.codigocategoria);

  }
  cargarmodulosID(valor:any){

    let data: any;

        data = {
        fx: 'vercategoriasid',
        d: {"fid":valor},
        dpro: 0,
        dus: 0,
        dcx: 1
        };

        this.encuestaserv.getmodulos(data).subscribe(
          res => {
        let dataobj: any;
        dataobj = res;


        if (dataobj.data.success && dataobj.data.estado > 0)
        {
        "se ejecuto bien hacer algo aqui";
        this.modulos=dataobj.data.item;
    //(<HTMLInputElement>document.getElementById("cbx_Programa")).style.display="block";
        }else{
          this.modulos=[];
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



  validarCedula(cedula: any) {

    if (cedula.length === 10) {

      // Obtenemos el digito de la region que sonlos dos primeros digitos
      const digitoRegion = cedula.substring(0, 2);

      // Pregunto si la region existe ecuador se divide en 24 regiones
      if (digitoRegion >= String(0) && digitoRegion <= String(24)) {

        // Extraigo el ultimo digito
        const ultimoDigito = Number(cedula.substring(9, 10));

        // Agrupo todos los pares y los sumo
        const pares = Number(cedula.substring(1, 2)) + Number(cedula.substring(3, 4)) + Number(cedula.substring(5, 6)) + Number(cedula.substring(7, 8));

        // Agrupo los impares, los multiplico por un factor de 2, si la resultante es > que 9 le restamos el 9 a la resultante
        let numeroUno: any = cedula.substring(0, 1);
        numeroUno = (numeroUno * 2);
        if (numeroUno > 9) {
          numeroUno = (numeroUno - 9);
        }

        let numeroTres: any = cedula.substring(2, 3);
        numeroTres = (numeroTres * 2);
        if (numeroTres > 9) {
          numeroTres = (numeroTres - 9);
        }

        let numeroCinco: any = cedula.substring(4, 5);
        numeroCinco = (numeroCinco * 2);
        if (numeroCinco > 9) {
          numeroCinco = (numeroCinco - 9);
        }

        let numeroSiete: any = cedula.substring(6, 7);
        numeroSiete = (numeroSiete * 2);
        if (numeroSiete > 9) {
          numeroSiete = (numeroSiete - 9);
        }

        let numeroNueve: any = cedula.substring(8, 9);
        numeroNueve = (numeroNueve * 2);
        if (numeroNueve > 9) {
          numeroNueve = (numeroNueve - 9);
        }

        const impares = numeroUno + numeroTres + numeroCinco + numeroSiete + numeroNueve;

        // Suma total
        const sumaTotal = (pares + impares);

        // extraemos el primero digito
        const primerDigitoSuma = String(sumaTotal).substring(0, 1);

        // Obtenemos la decena inmediata
        const decena = (Number(primerDigitoSuma) + 1) * 10;

        // Obtenemos la resta de la decena inmediata - la suma_total esto nos da el digito validador
        let digitoValidador = decena - sumaTotal;

        // Si el digito validador es = a 10 toma el valor de 0
        if (digitoValidador === 10) {
          digitoValidador = 0;
        }

        // Validamos que el digito validador sea igual al de la cedula
        if (digitoValidador === ultimoDigito) {
          return true;
        } else {
          return false;
        }

      } else {
        // imprimimos en consola si la region no pertenece
        return false;
      }
    } else {
      // Imprimimos en consola si la cedula tiene mas o menos de 10 digitos



      return false;
    }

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
