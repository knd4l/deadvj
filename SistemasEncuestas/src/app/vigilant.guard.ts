import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { CookieService } from "ngx-cookie-service";
import { RouterLink, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class VigilantGuard implements CanActivate {
  constructor( public router: Router, public CookieService:CookieService) { }
  redirect(flag:boolean): any{
    if(!flag){
      this.router.navigate(['/','ingreso']);
    }
  }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    const cookie=this.CookieService.check('usu_log');
    this.redirect(cookie);
    return true;
  }

}
