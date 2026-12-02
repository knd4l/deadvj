import { Component, OnInit } from '@angular/core';
import { EncuestaService } from 'src/app/servicios/encuesta.service';
import { HttpErrorResponse,HttpEventType,HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-reportepostulantestematicas',
  templateUrl: './reportepostulantestematicas.component.html',
  styleUrls: ['./reportepostulantestematicas.component.css']
})
export class ReportepostulantestematicasComponent implements OnInit {
  tematicasanios: any = [];
  postulantes: any = [];
  idtema:any;
  nombretema:any;
  totalpostulantes:any=0;
  fechainicio:any;
  fechafin:any;
  pages: number=0;
  arriba:any;
  abajo:any;
  constructor(private encuestaserv: EncuestaService) { }

  ngOnInit(): void {
  this.veranios();
  }


  veranios(){
    let data: any;

		    data = {
		    fx: 'vertematicasAnios',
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
        this.tematicasanios=dataobj.data.item;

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

  consultaporSeleccion(){
    this.fechainicio=(<HTMLInputElement>document.getElementById("txt_desde")).value;
    this.fechafin=(<HTMLInputElement>document.getElementById("txt_hasta")).value;
    if(this.fechainicio.toString()== "" || this.fechafin.toString()== "" ){
      this.arriba=0;
      this.abajo=0;
    }else{
      this.arriba=1;
    this.abajo=1;
    }

   this.ParticipantesTemat(this.fechainicio,this.fechafin);

  }

  ParticipantesTemat(inicio:any,fin:any){
    // this.actas=this.actasAux;

      let data: any;

         data = {
         fx: 'vertematicasPostulantes',
         d: {"ffechainicio":inicio,"ffechafin":fin},
         dpro: 0,
         dus: 0,
         dcx: 1
         };

         this.encuestaserv.getParticipantesTemat(data).subscribe(
         res => {
         let dataobjm: any;
         dataobjm = res;


         if (dataobjm.data.success && dataobjm.data.estado > 0)
         {
           "se ejecuto bien hacer algo aqui";
       this.postulantes=dataobjm.data.item;
       this.totalpostulantes=this.postulantes.length;
         }else{
   "se ejecuto mal hacer algo aqui"
   this.postulantes=[];
   this.totalpostulantes=this.postulantes.length;
           }

         }, (err: HttpErrorResponse) => {
            "error general hacer algo aqui no llamo al servidor o un error grave en el servidor"
        if (err.error instanceof Error) {

        } else {

        }
         }
       );



  }

  verReportePDF(){

    this.fechainicio=(<HTMLInputElement>document.getElementById("txt_desde")).value;
    this.fechafin=(<HTMLInputElement>document.getElementById("txt_hasta")).value;
    window.open("https://deadv.uta.edu.ec/repomanv5/visor.xhtml?prpnm=2023/convocatoria/ReportePostulantesTematicas/ReportePostulantesTematicas&rpredirect=true&prpeo=pdf&prptit=&cn=mconvocatoria&fechainicio="+this.fechainicio+"&fechafin="+this.fechafin+"", "_blank");
	}

}
