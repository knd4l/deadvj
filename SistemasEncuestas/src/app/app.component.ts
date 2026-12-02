import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CookieService } from "ngx-cookie-service";
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'SistemasEncuestas';
  archivo = {
    nombre: null,
    nombreArchivo: null,
    base64textString: null
  }
  ideLogeado:any;
  constructor(public CookieService:CookieService,public router: Router) { }
  ngOnInit(): void {
    this.ideLogeado=this.CookieService.get('usuario');
   if(this.ideLogeado==""){
    this.router.navigate(['/','ingreso']);
  }
  }
}
