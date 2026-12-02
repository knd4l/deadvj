import { Component, OnInit } from '@angular/core';
import { EncuestaService } from 'src/app/servicios/encuesta.service';
import { HttpErrorResponse,HttpEventType,HttpClient } from '@angular/common/http';
import Swal from 'sweetalert2';
import { CookieService } from "ngx-cookie-service";
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-agregarusuario',
  templateUrl: './agregarusuario.component.html',
  styleUrls: ['./agregarusuario.component.css']
})
export class AgregarusuarioComponent implements OnInit {

  constructor(public CookieService:CookieService,private encuestaserv: EncuestaService,private http: HttpClient,public router: Router) { }
  usuarioLogeado: any = [];
  ideLogeado:any;
  tipodocu:any='Seleccionar';
  encPassword: any;
  usuarioscedula: any = [];
  fecha: any;
  usuarioscorreo: any = [];
  //para registro
  contraseValidaRegistro:any=0;
  esletraMin:any=0;
  esletraMay:any=0;
  esnumero:any=0;
  escaracter:any=0;
  esdiezval:any=0;

  valoresPalabra: any = [];
  roles: any = [];
  ngOnInit(): void {
    this.ideLogeado=this.CookieService.get('usuario');
   if(this.ideLogeado==""){
    this.router.navigate(['/','ingreso']);


  }else{
    this.palabraEncriptar();
    this.checkLogeado();
    this.cargarRoles();
  }
  }

    tipousuario(valor:any){
      let rol=(<HTMLInputElement>document.getElementById("cbx_Rol")).value;

    }


      cargarRoles(){
        let data: any;

            data = {
            fx: 'vertodosroles',
            d: {},
            dpro: 0,
            dus: 0,
            dcx: 1
            };

            this.encuestaserv.getRoles(data).subscribe(
              res => {
            let dataobj: any;
            dataobj = res;


            if (dataobj.data.success && dataobj.data.estado > 0)
            {
            "se ejecuto bien hacer algo aqui";
            this.roles=dataobj.data.item;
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
     cancelar(){
      this.router.navigate(['/','postularme']);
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
       // alert("no es valido")
      }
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
      var usuariorol=(<HTMLInputElement>document.getElementById("cbx_Rol")).value;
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
         // this.enviarcorreoCuentaNueva(correo,contraseReg);
          Swal.fire({
            icon: 'success',
            title: 'Usuario Registrado',
            showDenyButton: false,
            showConfirmButton: true,
            text: 'Sus credenciales fueron enviadas a su correo',
            confirmButtonText: `Aceptar`
          });
          this.cancelar();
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
