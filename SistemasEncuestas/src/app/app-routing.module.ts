import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { EncuestaComponent } from './componentes/encuesta/encuesta.component';
import { IngresoComponent } from './componentes/ingreso/ingreso.component';
import { PerfilComponent } from './componentes/perfil/perfil.component';
import { CalificarpostulanteComponent } from './componentes/calificarpostulante/calificarpostulante.component';
import { AgregarusuarioComponent } from './componentes/agregarusuario/agregarusuario.component';
import { ReportegeneralnotasComponent } from './componentes/reportegeneralnotas/reportegeneralnotas.component';
import { BuscarpostulantesComponent } from './componentes/buscarpostulantes/buscarpostulantes.component';
import { PostularComponent } from './componentes/postular/postular.component';
import { ReportepostulantestematicasComponent } from './componentes/reportepostulantestematicas/reportepostulantestematicas.component';
import { SeguimientoComponent } from './componentes/seguimiento/seguimiento.component';
import { PlanificacionComponent } from './componentes/planificacion/planificacion.component';
const routes: Routes = [
  {path:'',pathMatch:'full', redirectTo:'ingreso'},
  {path:'ingreso', component:IngresoComponent},
  {path:'postularme', component:EncuestaComponent},
  {path:'postular', component:PostularComponent},
  {path:'perfil', component:PerfilComponent},
  {path:'agregarusuario', component:AgregarusuarioComponent},
  {path:'calificar', component:CalificarpostulanteComponent},
  {path:'reportegeneral', component:ReportegeneralnotasComponent},
  {path:'buscarpostulante', component:BuscarpostulantesComponent},
  {path:'tematicaspostulantes', component:ReportepostulantestematicasComponent},
  {path:'seguimiento', component:SeguimientoComponent},
  {path:'planificacion', component:PlanificacionComponent},
  {path:'', loadChildren: () => import('./formatos/formatos.module').then(module => module.FormatosModule)},
  {path:'**', redirectTo:'ingreso'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes),
    HttpClientModule],
  exports: [RouterModule]
})
export class AppRoutingModule { }
