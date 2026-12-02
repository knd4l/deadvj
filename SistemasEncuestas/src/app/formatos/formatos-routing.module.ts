import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CrearcontratoComponent } from '../componentes/crearcontrato/crearcontrato.component';
import { VercontratoComponent } from '../componentes/vercontrato/vercontrato.component';
import { FormatounoComponent } from '../componentes/formatouno/formatouno.component';
import { FormatounoverComponent } from '../componentes/formatounover/formatounover.component';
import { FormatocincoComponent } from '../componentes/formatocinco/formatocinco.component';
import { FormatocincoverComponent } from '../componentes/formatocincover/formatocincover.component';
import { FormatoseisComponent } from '../componentes/formatoseis/formatoseis.component';
import { FormatoseisverComponent } from '../componentes/formatoseisver/formatoseisver.component';
import { FormatonueveComponent } from '../componentes/formatonueve/formatonueve.component';
import { FormatonueveverComponent } from '../componentes/formatonuevever/formatonuevever.component';
import { FormatodiezComponent } from '../componentes/formatodiez/formatodiez.component';
import { FormatotreceComponent } from '../componentes/formatotrece/formatotrece.component';
import { FormatotreceverComponent } from '../componentes/formatotrecever/formatotrecever.component';
import { FormatotreintaydosComponent } from '../componentes/formatotreintaydos/formatotreintaydos.component';
import { FormatotreintaydosverComponent } from '../componentes/formatotreintaydosver/formatotreintaydosver.component';
import { FormatosLayoutComponent } from './formatos-layout.component';

const routes: Routes = [
  {
    path: '',
    component: FormatosLayoutComponent,
    children: [
      { path: 'crearcontrato', component: CrearcontratoComponent },
      { path: 'vercontrato', component: VercontratoComponent },
      { path: 'formatouno', component: FormatounoComponent },
      { path: 'verformatouno', component: FormatounoverComponent },
      { path: 'formatocinco', component: FormatocincoComponent },
      { path: 'verformatocinco', component: FormatocincoverComponent },
      { path: 'formatoseis', component: FormatoseisComponent },
      { path: 'verformatoseis', component: FormatoseisverComponent },
      { path: 'formatonueve', component: FormatonueveComponent },
      { path: 'verformatonueve', component: FormatonueveverComponent },
      { path: 'formatodiez', component: FormatodiezComponent },
      { path: 'formatotrece', component: FormatotreceComponent },
      { path: 'verformatotrece', component: FormatotreceverComponent },
      { path: 'formatotreintaydos', component: FormatotreintaydosComponent },
      { path: 'verformatotreintaydos', component: FormatotreintaydosverComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FormatosRoutingModule { }
