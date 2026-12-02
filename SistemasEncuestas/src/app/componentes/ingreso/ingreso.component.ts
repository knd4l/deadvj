import { Component, OnInit } from '@angular/core';
import { DeviceInfo,DeviceDetectorService } from 'ngx-device-detector';
import Swal from 'sweetalert2';
import { EncuestaService } from 'src/app/servicios/encuesta.service';
import { HttpErrorResponse,HttpEventType,HttpClient } from '@angular/common/http';
import { Router,RouterModule  } from '@angular/router';
import { flatMap } from 'rxjs';
import { CookieService } from "ngx-cookie-service";

@Component({
  selector: 'app-ingreso',
  templateUrl: './ingreso.component.html',
  styleUrls: ['./ingreso.component.css']
})
export class IngresoComponent implements OnInit {
  usuario: any='';
  ip: any='';
  contrasena:any='';
  ipAddress: any;
  fecha: any;
  deviceInfo : any;
  public navegador:any;
  codecheck: any;
  usuarioLogin:any= [];
  correorecupera: any='';
  contraseActual:any;
  //para registro
  contraseValidaRegistro:any=0;
  esletraMin:any=0;
  esletraMay:any=0;
  esnumero:any=0;
  escaracter:any=0;
  esdiezval:any=0;

  //para cambio de contraseña
  contraseValidaCambio:any=0;
  esletraMinCamb:any=0;
  esletraMayCamb:any=0;
  esnumeroCamb:any=0;
  escaracterCamb:any=0;
  esdiezvalCamb:any=0;

  elementInicio = true;
  elementLogin = false;
  elementOlvide = false;
  elementRegistro = false;
  elementverificacion = false;
  elementcontrasenia = false;
  tipodocu:any='Seleccionar';
  usuarioscedula: any = [];
  usuarioscorreo: any = [];
  usuarioscorreoRec: any = [];

  encPassword: any;
  numeroAleatorio: any;
  valoresPalabra: any = [];
  contraseña_recuperacion:any='';

  tematicasIn: any = [];
  tematicasEspecificasIn: any = [];
  tematicasTicsIn: any = [];
  tematicasInvestigacionIn: any = [];
  tematicasSalIn: any = [];
  tematicasGerIn: any = [];

  constructor(private deviceService: DeviceDetectorService, public CookieService:CookieService,private encuestaserv: EncuestaService,private http: HttpClient, public router: Router) { }

  ngOnInit(): void {
    this.deviceInfo=this.deviceService.getDeviceInfo();
    this.palabraEncriptar();
    this.ocultar();
    this.cargarTematicas();
    this.cargarTematicasEspecificas();
   this.cargarTematicasInvestigacion();
   this.cargarTematicasTics();
   this.cargarTematicasSalud();
   this.cargarTematicasGerencial();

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
        this.tematicasTicsIn=dataobj.data.item;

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
        this.tematicasInvestigacionIn=dataobj.data.item;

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
        this.tematicasEspecificasIn=dataobj.data.item;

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
        this.tematicasIn=dataobj.data.item;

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
        this.tematicasSalIn=dataobj.data.item;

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
        this.tematicasGerIn=dataobj.data.item;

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
  loginUsuario(){
    this.router.navigate(['postularme']);
    //this.router.navigate(['/', 'encuesta'])

  }
  repetirContrasenia(){
    //alert("Recuperar")
    this.elementOlvide=false;
    this.elementLogin=false;
    this.elementRegistro=false;
    this.elementverificacion=false;
    this.elementcontrasenia=true;
  }
  recuperarUsuario(){
    //alert("Recuperar")
    this.elementOlvide=true;
    this.elementLogin=false;
    this.elementRegistro=false;
  }

  registrarUsuario(){
    this.elementLogin=false;
    this.elementRegistro=true;
  }
  regresarLogin(){
    this.elementLogin=true;
    this.elementRegistro=false;
    this.elementOlvide=false;
    this.elementverificacion=false;
  }
  irLogin(){
    this.elementLogin=true;
    this.elementRegistro=false;
    this.elementOlvide=false;
    this.elementverificacion=false;
    this.elementInicio=false;
  }

  generaContra() {

    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789$#&';
    const charactersLength = characters.length;
    for (let i = 0; i < 12; i++) {
      this.contraseña_recuperacion += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
   // alert(this.contraseña_recuperacion)

}
  ocultar(){
   // (<HTMLInputElement>document.getElementById("layoutSidenav")).style.display = 'none';
    (<HTMLInputElement>document.getElementById("sidebarToggle")).style.display = 'none';

  }
  entrarUsuario(){
    let contrasenaAct = (<HTMLInputElement>document.getElementById("txt_contra_actual")).value;
    let contrasenaNueva = (<HTMLInputElement>document.getElementById("txt_contrasenanueva")).value;
    let contrasenaNuevaRep = (<HTMLInputElement>document.getElementById("txt_contrasenaotranueva")).value;
    if(contrasenaAct!=this.contraseActual){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'La contraseña actual no coincide!',
        denyButtonText: `Aceptar`
      });
    }else if(contrasenaNueva!=contrasenaNuevaRep){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'Las contraseñas no coinciden!',
        denyButtonText: `Aceptar`
      });
    }else if (this.contraseValidaCambio != 1) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'Ingrese una contraseña valida!',
        html:
    '<h5 style="color: #f27474;"><b>La contraseña debe contener:</b></h5>'+
    '<h7 style="text-align: left;"><b>&check;</b> Números.<br>' +
    '<b>&#x221A;</b> Letras mayúsculas y minúsculas.<br>'+
    '<b>&check;</b> Caracteres especiales.<br>'+
    '<b>&check;</b> Mínimo 10 dígitos.</h7>',
        denyButtonText: `Aceptar`
      });
    }else{
      this.actualizarcontrase(contrasenaNueva,0,this.usuarioLogin[0].nombresUsuario);
      this.enviarcorreoCuentaRecupera(this.usuarioLogin[0].nombresUsuario,this.usuarioLogin[0].nombresUsuario,contrasenaNueva);
     // this.CookieService.set('usuario',this.usuarioLogin[0].identificacion);
     //   this.CookieService.set('usu_log',this.usuarioLogin[0].nombresUsuario);
        Swal.fire({
          icon: 'success',
          title: 'Cambio de contraseña',
          showDenyButton: false,
          showConfirmButton: true,
          text: 'Bienvenido el cambio de su contraseña se realizó con éxito.',
          confirmButtonText: `Aceptar`
        });
        this.elementcontrasenia=false;
        this.regresarLogin();


    }
  }

  logearUsuario(){
    let usuario = (<HTMLInputElement>document.getElementById("txt_usuario")).value;
    let contrasena = (<HTMLInputElement>document.getElementById("txt_contrasena")).value;
    //let codigo = (<HTMLInputElement>document.getElementById("txt_codigo")).value;
    let data: any;

        data = {
        fx: 'loginusuario',
        d: {"fnombreUsuario":usuario,"fpasswordUsuario":contrasena,"fpalabrasecreta":this.encPassword},
        dpro: 0,
        dus: 0,
        dcx: 1
        };

        this.encuestaserv.getUsuarioLogin(data).subscribe(
          res => {
        let dataobj: any;
        dataobj = res;


        if (dataobj.data.success && dataobj.data.estado > 0)
        {
        "se ejecuto bien hacer algo aqui";
        this.usuarioLogin=dataobj.data.item;
        this.contraseActual=this.usuarioLogin[0].passwordUsuario
        if(this.usuarioLogin[0].restableceUsuario==1){
          this.repetirContrasenia();
        }else{
        this.CookieService.set('usuario',this.usuarioLogin[0].identificacion);
        this.CookieService.set('usu_log',this.usuarioLogin[0].nombresUsuario);
        this.CookieService.set('rol_usuario',this.usuarioLogin[0].rolusuario);
        this.router.navigate(['postularme']);
      }
        }else{
          this.confirmar();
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

    confirmar() {

      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'Usuario suspendido o credenciales incorrectas!',
        denyButtonText: `Aceptar`
      });
      (<HTMLInputElement>document.getElementById("txt_usuario")).value="";
      (<HTMLInputElement>document.getElementById("txt_contrasena")).value="";
    }

  palabraEncriptar(){
    let data: any;

        data = {
        fx: 'encriptar',
        d: {},
        dpro: 0,
        dus: 0,
        dcx: 1
        };

        this.encuestaserv.getPalabra(data).subscribe(
        res => {
        let dataobjm: any;
        dataobjm = res;
        if (dataobjm.data.success && dataobjm.data.estado > 0)
        {
          "se ejecuto bien hacer algo aqui";
      this.valoresPalabra=dataobjm.data.item;
      this.encPassword=this.valoresPalabra[0].palabrasecreta;
      //alert(this.encPassword)
//poner el codigo en insertar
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
  registrarUsuarioSistema(){

    var cedulaN = (<HTMLInputElement>document.getElementById("txt_cedula")).value;
    var nombres = (<HTMLInputElement>document.getElementById("txt_nombres")).value;
    var apellidos = (<HTMLInputElement>document.getElementById("txt_apellidos")).value;
    var telefono = (<HTMLInputElement>document.getElementById("txt_telefono")).value;
    var correo = (<HTMLInputElement>document.getElementById("txt_correo")).value;
    var genero = (<HTMLInputElement>document.getElementById("cbx_genero")).value;
    var fechanacimiento = (<HTMLInputElement>document.getElementById("txt_fecha_nac")).value;
    var contraseReg = (<HTMLInputElement>document.getElementById("txt_contraRegi")).value;
    var contraseRegVer = (<HTMLInputElement>document.getElementById("txt_contraRegiVeri")).value;
    var usuariorol=3;
    //var usu = (<HTMLInputElement>document.getElementById("txt_usu")).value;
    //var contra = (<HTMLInputElement>document.getElementById("txt_contrase")).value;


if (cedulaN.toString() == "") {
  Swal.fire({
    icon: 'error',
    title: 'Oops...',
    showDenyButton: true,
    showConfirmButton: false,
    text: 'Ingresar identificacion!',
    denyButtonText: `Aceptar`
  });
} else if (nombres.toString() == "") {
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
}else if (genero.toString() == "") {

  Swal.fire({
    icon: 'error',
    title: 'Oops...',
    showDenyButton: true,
    showConfirmButton: false,
    text: 'Seleccione un genero!',
    denyButtonText: `Aceptar`
  });
}else if (fechanacimiento.toString()=="") {
  Swal.fire({
    icon: 'error',
    title: 'Oops...',
    showDenyButton: true,
    showConfirmButton: false,
    text: 'Ingrese su fecha de nacimiento!',
    denyButtonText: `Aceptar`
  });
}else
  if (contraseReg != contraseRegVer) {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      showDenyButton: true,
      showConfirmButton: false,
      text: 'Las contraseñas no coinciden !',
      denyButtonText: `Aceptar`
    });
  }else if (this.contraseValidaRegistro != 1) {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      showDenyButton: true,
      showConfirmButton: false,
      text: 'Ingrese una contraseña valida!',
      html:
    '<h5 style="color: #f27474;"><b>La contraseña debe contener:</b></h5>'+
    '<h7 style="text-align: left;"><b>&check;</b> Números.<br>' +
    '<b>&#x221A;</b> Letras mayúsculas y minúsculas.<br>'+
    '<b>&check;</b> Caracteres especiales.<br>'+
    '<b>&check;</b> Mínimo 10 dígitos.</h7>',
      denyButtonText: `Aceptar`
    });
  }
else{
    let data: any;

		    data = {
		    fx: 'insertarusuario',
		    d: {"fxtipo_documento":this.tipodocu,"fxidentificacion":cedulaN,"fxnombres":nombres,
        "fxapellidos":apellidos,"fxcorreo":correo,"fxtelefono":telefono,"fxgenero":genero,"fxfecha_nacimiento":fechanacimiento,
        "fxnombre_usuario":correo,"fxcontrasenia":contraseReg,"fxpalabrasecreta":this.encPassword,"fxusuariorol":usuariorol
      },

		    dpro: 0,
		    dus: 0,
		    dcx: 1
		    };

		    this.encuestaserv.guardarUsuario(data).subscribe(
          res => {
		    let dataobj: any;
		    dataobj = res;


		    if (dataobj.data.success && dataobj.data.estado > 0)
		    {
				"se ejecuto bien hacer algo aqui";
				/*this.limpiar();

        this.insertarLog(this.CookieService.get('usuario'),dataobj.data.rcount);
        this.router.navigate(['/listarusuarios']);*/
        this.enviarcorreoCuentaNueva(correo,contraseReg);
        Swal.fire({
          icon: 'success',
          title: 'Usuario Registrado',
          showDenyButton: false,
          showConfirmButton: true,
          text: 'Sus credenciales fueron enviadas a su correo',
          confirmButtonText: `Aceptar`
        });
        this.regresarLogin();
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

  enviarcorreos(fxcorreo: any,fxcodigo:any){

		let data: any;

		data = {
		fx: 'enviarcorreosContra',
		d: {"fcorreo":fxcorreo,"fcodigo":fxcodigo},
		dpro: 0,
		dus: 0,
		dcx: 1
		};

		this.encuestaserv.enviarcorreosrecupera(data).subscribe(
	  res => {
		let dataobj: any;
		dataobj = res;
		(dataobj)

		if (dataobj.data.success && dataobj.data.estado > 0)
		{

			//alert("se envio")
			"se ejecuto bien hacer algo aqui";

			}else{
      //  alert("no se envio")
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

  enviarcorreoCuenta(fxcorreo: any,fxusuario:any,fxcontrasenia:any){

		let data: any;

		data = {
		fx: 'enviarcorreosCuenta',
		d: {"fcorreo":fxcorreo,"fusuario":fxusuario,"fcontraseña":fxcontrasenia},
		dpro: 0,
		dus: 0,
		dcx: 1
		};

		this.encuestaserv.enviarcorreoscuenta(data).subscribe(
	  res => {
		let dataobj: any;
		dataobj = res;
		(dataobj)

		if (dataobj.data.success && dataobj.data.estado > 0)
		{

			//alert("se envio")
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

  enviarcorreoCuentaRecupera(fxcorreo: any,fxusuario:any,fxcontrasenia:any){

		let data: any;

		data = {
		fx: 'enviarcorreosCuentaRecuperada',
		d: {"fcorreo":fxcorreo,"fusuario":fxusuario,"fcontraseña":fxcontrasenia},
		dpro: 0,
		dus: 0,
		dcx: 1
		};

		this.encuestaserv.enviarcorreoscuenta(data).subscribe(
	  res => {
		let dataobj: any;
		dataobj = res;
		(dataobj)

		if (dataobj.data.success && dataobj.data.estado > 0)
		{

			//alert("se envio")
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

  enviarcorreoCuentaNueva(fxcorreo: any,fxcontrasenia:any){
		let data: any;

		data = {
		fx: 'enviarcorreoNuevaCuenta',
		d: {"fcorreo":fxcorreo,"fcontrase":fxcontrasenia},
		dpro: 0,
		dus: 0,
		dcx: 1
		};

		this.encuestaserv.enviarcorreoscuentaNueva(data).subscribe(
	  res => {
		let dataobj: any;
		dataobj = res;

		if (dataobj.data.success && dataobj.data.estado > 0)
		{

			//alert("se envio")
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


  checkCorreoRecupera(){
    var correo = (<HTMLInputElement>document.getElementById("txt_correoR")).value;
    let data: any;

        data = {
        fx: 'verusuariocorreo',
        d: {"fid":correo,"fxpalabrasecreta":this.encPassword},
        dpro: 0,
        dus: 0,
        dcx: 1
        };

        this.encuestaserv.getUsuarioCorreo(data).subscribe(
          res => {
        let dataobj: any;
        dataobj = res;


        if (dataobj.data.success && dataobj.data.estado > 0)
        {
        "se ejecuto bien hacer algo aqui";

        //(<HTMLInputElement>document.getElementById("txt_correo")).value="";
        this.usuarioscorreoRec=dataobj.data.item[0].correo;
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
  actualizarcontrase(contrasenia:any,restablece:any,correo:any){
      let data: any;
          data = {
          fx: 'actualizarContrasenia',
          d: {"fxcontrasenia":contrasenia,"fxpalabraclave":this.encPassword, "fxrestablece":restablece,"fxcorreo":correo},
          dpro: 0,
          dus: 0,
          dcx: 1
          };

          this.encuestaserv.actualizarContra(data).subscribe(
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

  validarCodigos(){
    let codigoescrito = (<HTMLInputElement>document.getElementById("txt_codigo")).value;
    if(this.numeroAleatorio==codigoescrito){
      this.generaContra();
      this.actualizarcontrase(this.contraseña_recuperacion,1,this.usuarioscorreoRec);
      this.enviarcorreoCuenta(this.usuarioscorreoRec,this.usuarioscorreoRec,this.contraseña_recuperacion);
      Swal.fire({
        icon: 'success',
        title: 'Credenciales',
        text: 'Sus credenciales fueron enviadas a su correo: '+this.usuarioscorreoRec,
        timer: 3500
      });
      this.regresarLogin();
    }else{
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'Revise el código en su correo para recuperar su cuenta.',
        denyButtonText: `Aceptar`
      });
    }

  }

  recuperarUsuarioSistema(){
    //swall (Te enviaremos un código a tu correo electrónico)
    this.correorecupera = (<HTMLInputElement>document.getElementById("txt_correoR")).value;
    if (this.correorecupera.toString() == "") {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'Ingresar el correo para recuperar su cuenta!',
        denyButtonText: `Aceptar`
      });
    } else if (this.usuarioscorreoRec.toString() != this.correorecupera.toString()) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        showDenyButton: true,
        showConfirmButton: false,
        text: 'El correo no existe en nuestros registros',
        denyButtonText: `Aceptar`
        });
    }else{
    this.numeroAleatorio= Math.floor(Math.random() * 1000000);
    this.enviarcorreos(this.correorecupera,this.numeroAleatorio);
    this.elementverificacion=true;
    this.elementLogin=false;
    this.elementRegistro=false;
    this.elementOlvide=false;
    }

  }



  tipodocumento(valor:any){


    this.tipodocu=valor;

    (<HTMLInputElement>document.getElementById("txt_cedula")).value="";

    }


    checkCedula(evt:any){
      if(this.tipodocu.toString()== "Seleccionar"){
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          showDenyButton: true,
          showConfirmButton: false,
          text: 'Seleccione el tipo de identificación!',
          denyButtonText: `Aceptar`
          });
          (<HTMLInputElement>document.getElementById("txt_cedula")).value="";
      }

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
               fx: 'verusuariocedula',
               d: {"fid":cedulaN,"fxpalabrasecreta":this.encPassword},
               dpro: 0,
               dus: 0,
               dcx: 1
               };

               this.encuestaserv.getUsuarioCedula(data).subscribe(
                 res => {
               let dataobj: any;
               dataobj = res;


               if (dataobj.data.success && dataobj.data.estado > 0)
               {
               "se ejecuto bien hacer algo aqui";
               Swal.fire({
                icon: 'error',
                title: 'Oops...',
                showDenyButton: true,
                showConfirmButton: false,
                text: 'La identificación ya ha sido registrada!',
                denyButtonText: `Aceptar`
                });
               //swal( "Oops" ,  "Something went wrong!" ,  "error" );
               (<HTMLInputElement>document.getElementById("txt_cedula")).value="";
               this.usuarioscedula=dataobj.data.item;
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
               fx: 'verusuariocedula',
               d: {"fid":cedulaN},
               dpro: 0,
               dus: 0,
               dcx: 1
               };

               this.encuestaserv.getUsuarioCedula(data).subscribe(
                 res => {
               let dataobj: any;
               dataobj = res;


               if (dataobj.data.success && dataobj.data.estado > 0)
               {
               "se ejecuto bien hacer algo aqui";
               Swal.fire({
                icon: 'error',
                title: 'Oops...',
                showDenyButton: true,
                showConfirmButton: false,
                text: 'La identificación ya ha sido registrada!',
                denyButtonText: `Aceptar`
                });
               //swal( "Oops" ,  "Something went wrong!" ,  "error" );
               (<HTMLInputElement>document.getElementById("txt_cedula")).value="";
               this.usuarioscedula=dataobj.data.item;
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

   validarContrasena(evt: any){


  let value = (<HTMLInputElement>document.getElementById("txt_contraRegi")).value;

  for (let char of value) {
    //alert(char)
    var NUMERO_REGEX_LetraMin = /^[a-záéíóúñ /s]*$/;
    var NUMERO_REGEX_LetraMay = /^[A-ZÁÉÍÓÚÑ /s]*$/;
    var NUMERO_REGEX_numero = /[0-9]/;
    if(NUMERO_REGEX_LetraMin.test(char)){
   this.esletraMin=1;
   //alert("es letra: "+char);
   }else if(NUMERO_REGEX_LetraMay.test(char)){
    this.esletraMay=1;
   // alert("es numero: "+char);
   }else if(NUMERO_REGEX_numero.test(char)){
    this.esnumero=1;
  // alert("es numero: "+char);
  }else{
    this.escaracter=1;
   // alert("es otro caracter: "+char);
   }
  }
  if(this.escaracter==1 && this.esletraMin==1 && this.esletraMay==1 && this.esnumero==1 && value.length>=10){
    this.contraseValidaRegistro=1;
    this.esdiezval=1;
    //alert("es valida: "+this.contraseValidaRegistro)
  }else{
    this.contraseValidaRegistro=0;
  }
}

validarContrasenaRecupera(evt: any){


  let value = (<HTMLInputElement>document.getElementById("txt_contrasenanueva")).value;

  for (let char of value) {
    //alert(char)
    var NUMERO_REGEX_LetraMinCamb = /^[a-záéíóúñ /s]*$/;
    var NUMERO_REGEX_LetraMayCamb = /^[A-ZÁÉÍÓÚÑ /s]*$/;
    var NUMERO_REGEX_numeroCamb = /[0-9]/;
    if(NUMERO_REGEX_LetraMinCamb.test(char)){
   this.esletraMinCamb=1;
   //alert("es letra: "+char);
   }else if(NUMERO_REGEX_LetraMayCamb.test(char)){
    this.esletraMayCamb=1;
   // alert("es numero: "+char);
   }else if(NUMERO_REGEX_numeroCamb.test(char)){
    this.esnumeroCamb=1;
  // alert("es numero: "+char);
  }else{
    this.escaracterCamb=1;
   // alert("es otro caracter: "+char);
   }
  }
  if(this.escaracterCamb==1 && this.esletraMinCamb==1 && this.esletraMayCamb==1 && this.esnumeroCamb==1 && value.length>=10){
    this.contraseValidaCambio=1;
    this.esdiezvalCamb=1;
    //alert("es valida: "+this.contraseValidaRegistro)
  }else{
    this.contraseValidaCambio=0;
   // alert("no es valido")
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

  checkContrase(){
    var contrase = (<HTMLInputElement>document.getElementById("txt_contraRegi")).value;
    var repcontrase = (<HTMLInputElement>document.getElementById("txt_contraRegiVeri")).value;
    if(contrase==repcontrase){
     // alert("Son iguales");
    }else{
     // alert("no son iguales");
      (<HTMLInputElement>document.getElementById("txt_contraRegiVeri")).value="";
    }
  }


  checkCorreo(){
    var correo = (<HTMLInputElement>document.getElementById("txt_correo")).value;
    let data: any;

        data = {
        fx: 'verusuariocorreo',
        d: {"fid":correo,"fxpalabrasecreta":this.encPassword},
        dpro: 0,
        dus: 0,
        dcx: 1
        };

        this.encuestaserv.getUsuarioCorreo(data).subscribe(
          res => {
        let dataobj: any;
        dataobj = res;


        if (dataobj.data.success && dataobj.data.estado > 0)
        {
        "se ejecuto bien hacer algo aqui";
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          showDenyButton: true,
          showConfirmButton: false,
          text: 'El correo ya ha sido registrado!',
          denyButtonText: `Aceptar`
          });
        (<HTMLInputElement>document.getElementById("txt_correo")).value="";
        this.usuarioscorreo=dataobj.data.item;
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
  this.fecha=h+' '+hora;


  }
}
