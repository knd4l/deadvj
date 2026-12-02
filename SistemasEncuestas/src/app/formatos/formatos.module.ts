import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { MenuModule } from '../componentes/menu/menu.module';
import { FormatosRoutingModule } from './formatos-routing.module';
import { FormatosLayoutComponent } from './formatos-layout.component';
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

@NgModule({
  declarations: [
    FormatosLayoutComponent,
    CrearcontratoComponent,
    VercontratoComponent,
    FormatounoComponent,
    FormatounoverComponent,
    FormatocincoComponent,
    FormatocincoverComponent,
    FormatoseisComponent,
    FormatoseisverComponent,
    FormatonueveComponent,
    FormatonueveverComponent,
    FormatodiezComponent,
    FormatotreceComponent,
    FormatotreceverComponent,
    FormatotreintaydosComponent,
    FormatotreintaydosverComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgxPaginationModule,
    MenuModule,
    FormatosRoutingModule
  ]
})
export class FormatosModule { }
