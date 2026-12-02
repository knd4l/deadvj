import { Component, OnInit } from '@angular/core';
import { EncuestaService } from 'src/app/servicios/encuesta.service';
import { HttpErrorResponse,HttpEventType,HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-reportegeneralnotas',
  templateUrl: './reportegeneralnotas.component.html',
  styleUrls: ['./reportegeneralnotas.component.css']
})
export class ReportegeneralnotasComponent implements OnInit {
  tematicas: any = [];
  users: any = [];
  idtema:any;
  nombretema:any;
  totalpostulantes:any=0;
  constructor(private encuestaserv: EncuestaService) { }

  ngOnInit(): void {
    this.cargarTematicas();
  }

  consultaporSeleccion(){
  var tematica=(<HTMLInputElement>document.getElementById("cmbtematica")).value;
   let splitrol = tematica.split("-");
   this.idtema =splitrol[0];
   this.nombretema=splitrol[1];
   this.ParticipantesIdTemat(this.idtema);

  }
  verReportePDF(idtematica: any){
    window.open("https://deadv.uta.edu.ec/repomanv5/visor.xhtml?prpnm=2023/convocatoria/ReporteGeneralNotas/reporteNotasPostulantes&rpredirect=true&prpeo=pdf&prptit=&cn=mconvocatoria&idtematica="+idtematica+"", "_blank");
	}

  cargarTematicas(){
    let data: any;

		    data = {
		    fx: 'verTodastematicas',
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
        this.tematicas=dataobj.data.item;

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

  ParticipantesIdTemat(valor:any){
    // this.actas=this.actasAux;

      let data: any;

         data = {
         fx: 'verNotaspostulantesIdTema',
         d: {"fidTema":valor},
         dpro: 0,
         dus: 0,
         dcx: 1
         };

         this.encuestaserv.getParticipantesIdTemat(data).subscribe(
         res => {
         let dataobjm: any;
         dataobjm = res;


         if (dataobjm.data.success && dataobjm.data.estado > 0)
         {
           "se ejecuto bien hacer algo aqui";
       this.users=dataobjm.data.item;
       this.totalpostulantes=this.users.length;
         }else{
   "se ejecuto mal hacer algo aqui"
   this.users=[];
   this.totalpostulantes=this.users.length;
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
