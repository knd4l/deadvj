import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { EncuestaService } from './servicios/encuesta.service';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { EncuestaComponent } from './componentes/encuesta/encuesta.component';
import { NavComponent } from './componentes/nav/nav.component';
import { CookieService } from 'ngx-cookie-service';

import { FormsModule } from '@angular/forms';
import {HttpClientModule} from '@angular/common/http';
//import { IngresoComponent } from './componentes/ingreso/ingreso.component';
import { IngresoComponent } from './componentes/ingreso/ingreso.component';
import { MenuModule } from './componentes/menu/menu.module';
import { PerfilComponent } from './componentes/perfil/perfil.component';
import { CalificarpostulanteComponent } from './componentes/calificarpostulante/calificarpostulante.component';
import { AgregarusuarioComponent } from './componentes/agregarusuario/agregarusuario.component';
import { ReportegeneralnotasComponent } from './componentes/reportegeneralnotas/reportegeneralnotas.component';
import { BuscarpostulantesComponent } from './componentes/buscarpostulantes/buscarpostulantes.component';
import { PostularComponent } from './componentes/postular/postular.component';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';
import { ReportepostulantestematicasComponent } from './componentes/reportepostulantestematicas/reportepostulantestematicas.component';
import { SeguimientoComponent } from './componentes/seguimiento/seguimiento.component';
import { ReporteseguimientoComponent } from './componentes/reporteseguimiento/reporteseguimiento.component';
import { EntrevistaComponent } from './componentes/entrevista/entrevista.component';
import { PlanificacionComponent } from './componentes/planificacion/planificacion.component';
@NgModule({
  declarations: [
    AppComponent,
    EncuestaComponent,
    NavComponent,
    IngresoComponent,
    PerfilComponent,
    CalificarpostulanteComponent,
    AgregarusuarioComponent,
    ReportegeneralnotasComponent,
    BuscarpostulantesComponent,
    PostularComponent,
    ReportepostulantestematicasComponent,
    SeguimientoComponent,
    ReporteseguimientoComponent,
    EntrevistaComponent,
    PlanificacionComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MenuModule,
    HttpClientModule,
    NgxPaginationModule,
    FormsModule
  ],
  providers: [EncuestaService,CookieService,{ provide: LocationStrategy, useClass: HashLocationStrategy }],
  bootstrap: [AppComponent]
})
export class AppModule { }
