import { Component, OnInit } from '@angular/core';
import { CookieService } from "ngx-cookie-service";
import { EncuestaService } from 'src/app/servicios/encuesta.service';
import { HttpErrorResponse } from '@angular/common/http';
import { RouterLink, Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {
  usuariolog: string='';
 usuarioLogeado: any = [];
 usuarioLogJson: any = [];
 usuariosAc: any=[];
  idlogeado: string='';
  rollogeado: number=0;
  nombresUsuario: any='';
  ftra_nombresL: any='';
  rol_usuario:any;
  constructor(public CookieService:CookieService,private encuestaserv: EncuestaService,public encuestaService: EncuestaService,public router: Router) { }

  ngOnInit(): void {
    this.idlogeado=this.CookieService.get('usuario');
   if(this.idlogeado==""){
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
         d: {"fid":this.idlogeado},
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
        this.ftra_nombresL = this.usuarioLogeado[0].tranombres+' '+this.usuarioLogeado[0].traapellidos;
        this.rol_usuario=(this.CookieService.get('rol_usuario'));
        //this.rol_usuario=this.usuarioLogeado[0].rolusuario;
        //this.ftra_ciudad = (<HTMLInputElement>document.getElementById("txt_ciudad")).value;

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

  mostrar(){
    (<HTMLInputElement>document.getElementById("sidenavAccordion")).style.display = 'block';
    (<HTMLInputElement>document.getElementById("sidebarToggle")).style.display = 'block';
   (<HTMLInputElement>document.getElementById("sidebarSalir")).style.display = 'block';

  }

  logout() {

    Swal.fire({
     title: 'Salir del sistema',
     text: "Desea del sistema trabaja con nosotros!",
     icon: 'error',
     showCancelButton: true,
     customClass: {
       confirmButton: 'btn btn-success',
       cancelButton: 'btn btn-danger'
       },
     cancelButtonColor: '#d33',
     confirmButtonColor:'#f26522',
     confirmButtonText: 'Si, salir!',
     cancelButtonText: 'Cancelar'
     }).then((result) => {
     if (result.isConfirmed) {
     this.CookieService.set('usuario',"");
     this.CookieService.set('usu_log',"");
     this.CookieService.set('rol_usuario',"");
     this.router.navigate(['/','ingreso']);
     }else{
       this.router.navigate(['/','encuesta']);
     }
     })

 }

}
