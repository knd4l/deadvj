import { Component, OnInit } from '@angular/core';
import { EncuestaService } from 'src/app/servicios/encuesta.service';
import { HttpErrorResponse,HttpEventType,HttpClient } from '@angular/common/http';
import Swal from 'sweetalert2';
import { CookieService } from "ngx-cookie-service";
import { RouterLink, Router } from '@angular/router';
@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.css']
})
export class PerfilComponent implements OnInit {
  //valores
  ftra_tipo_documento:any="Tipo de documento...";
  ftra_cedula:any;
  ftra_nombres:any;
  ftra_apellidos:any;
  ftra_ciudad:any;
  ftra_fecha_nacimiento:any;
  ftra_correo:any;
  ftra_celular:any;
  usuarioLogeado: any = [];
  ideLogeado:any;
  constructor(public CookieService:CookieService,private encuestaserv: EncuestaService,private http: HttpClient,public router: Router) { }

  ngOnInit(): void {
      this.ideLogeado=this.CookieService.get('usuario');
    if(this.ideLogeado==""){
      this.router.navigate(['/','ingreso']);
    }else{
      this.checkLogeado();
    }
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

}
