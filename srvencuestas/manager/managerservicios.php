<?php

switch ($view) {
	
	# pago en linea
case 'testservicios':
	echo '{"result":"ok"}';	
    break;
# test
case 'test2':
	echo '{"result":"ok test2"}';	
    break;
# test
case 'vertematicas':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->getTematicasDocencia();
	break;
case 'vertematicasespecificas':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->getTematicasEspecificas();
	break;
case 'vertematicastics':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->getTematicasTics();
	break;
case 'vertematicasinvestigacion':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->getTematicasInvestigacion();
	break;
case 'vertematicassalud':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->getTematicasSalud();
	break;
case 'vertematicasgerencial':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->getTematicasGerencial();
	break;
case 'vertematicasinvpostular':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->getTematicasInvPostular();
	break;
case 'verdatosid':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->getDatosID($jdata->d);
	break;
case 'verPostulantesid':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->getPostulantesID($jdata->d);
	break;
case 'verTematicasPostulanteid':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->getTematicasPostulantesID($jdata->d);
	break;
case 'verdatosLogeadoid':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->getDatosLogID($jdata->d);
	break;
case 'vertematicaspostuladas':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->getTematicasPostuladas($jdata->d);
	break;
//insertar
case 'insertarpostulantes':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->insertParticipanteTematica($jdata->d);
	break;
case 'insertarpostulantesdocumentos':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->insertTutorDoumento($jdata->d);
	break;
case 'insertarpostulantestematicas':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->insertTutorTematicas($jdata->d);
	break;
case 'insertarusuario':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->insertUsuario($jdata->d);
	break;
case 'insertarcalificacion':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->insertCalificacion($jdata->d);
	break;

case 'encriptar':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->getPalabraSecreta();
	break;
case 'loginusuario':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->getUsuariosLogin($jdata->d);
	break;
case 'verusuariocedula':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->getUsuariosCedula($jdata->d);
	break;
case 'verusuariocorreo':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->getUsuariosCorreo($jdata->d);
	break;
case 'vertodosroles':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->getRoles($jdata->d);
	break;
case 'verTodastematicas':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->getTematicas($jdata->d);
	break;
//correos contraseña
case 'enviarcorreosContra':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->correoContrasenia($jdata->d);
	break;

case 'enviarcorreosCuenta':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->correoCuenta($jdata->d);
	break;
case 'enviarcorreosCuentaRecuperada':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->correoCuentaRecuperada($jdata->d);
	break;
case 'enviarcorreoNuevaCuenta':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->correoCuentaNueva($jdata->d);
	break;
//Actualizar
case 'actualizarContrasenia':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->actualizarContrasenia($jdata->d);
	break;
case 'actualizarEstadoCalificado':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->actualizarEstadoCalificado($jdata->d);
	break;
case 'actualizarEstadoRecalificado':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->actualizarEstadoRecalificar($jdata->d);
	break;
case 'actualizarRecalificacion':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->actualizarRecalificacion($jdata->d);
	break;

//listar postulantes por tematicas

case 'verNotaspostulantesIdTema':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->verNotapostulantesIdTema($jdata->d);
	break;
case 'verUsuariosCedulaApeCorreo':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->UsuariosCedulaApeCorreo($jdata->d);
	break;	
case 'buscarpostulantesIdTema':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->buscarpostulantesIdTema($jdata->d);
	break; 
case 'verpostulantesIdTema':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->verpostulantesIdTema($jdata->d);
	break;   
case 'verpostulantesIdTemaSiNoDoc':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->verpostulantesIdTemaSiNoDoc($jdata->d);
	break; 
case 'verpostulantesIdTemaSiNoExp':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->verpostulantesIdTemaSiNoExp($jdata->d);
	break; 
case 'verpostulantesIdTemaSiNoExpDoc':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->verpostulantesIdTemaSiNoExpDoc($jdata->d);
	break; 	
case 'verpostulantescedulaCodigo':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->getverpostulantescedulaCodigo($jdata->d);
	break; 
case 'verNotapostulantescedulaCodigo':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->getNotapostulantescedulaCodigo($jdata->d);
	break;

case 'actualizarnotificado':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->actualizarnotificado($jdata->d);
	break;
case 'actualizarobservacion':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->actualizarobservacion($jdata->d);
	break;
case 'actualizarnotificadoterna':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->actualizarnotificadoterna($jdata->d);
	break;
case 'actualizarnotificadoganador':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->actualizarnotificadoganador($jdata->d);
	break;
case 'notificarCalificados':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->notificarCalificados($jdata->d);
	break; 		
case 'notificarCalificadosterna':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->notificarCalificadosterna($jdata->d);
	break; 	
case 'notificarCalificadosganador':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->notificarCalificadosganador($jdata->d);
	break; 
case 'notificarNoganador':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->notificarNoganador($jdata->d);
	break;
case 'notificarEntrevista':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->notificarEntrevista($jdata->d);
	break;	
case 'notificarEnvio':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->notificarEnvio($jdata->d);
	break;
case 'verterna':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->verterna($jdata->d);
	break; 
case 'verganador':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->verganador($jdata->d);
	break; 	
case 'verfechasnotificadas':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->verfechasnotificadas($jdata->d);
	break;
case 'verdatosobservacion':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->verDatosObservacion($jdata->d);
	break;
case 'verDocumentospos':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->getDocumentospostulantes($jdata->d);
	break; 	
case 'vertematicasAnios':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->getTematicasAnios();
	break;	
case 'vertematicasPostulantes':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->getTematicasPostulantes($jdata->d);
	break;
case 'verpostulantesIdTemaSeguimiento':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->verpostulantesIdTemaSeguimiento($jdata->d);
	break;
case 'verpostulantesIdTemaPlanificacion':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->verpostulantesIdTemaPlanificacion($jdata->d);
	break;
case 'actualizarnotificadoentrevista':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->actualizarnotificadoentrevista($jdata->d);
	break;
case 'actualizarenvio':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->actualizarEnvio($jdata->d);
	break;
case 'actualizarenviohasta':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->actualizarEnvioHasta($jdata->d);
	break;
case 'actualizardevolucion':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->actualizarDevolucion($jdata->d);
	break;
case 'actualizarseguimiento':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->actualizarSeguimiento($jdata->d);
	break;
case 'actualizarnotaentrevista':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->actualizarnotaentrevista($jdata->d);
	break;
case 'actualizarnotasentrevistahv':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->actualizarnotasentrevistahv($jdata->d);
	break;
case 'actualizarnotashvRecalf':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosEjemplos();
	$clsCursos->actualizarnotashvRecalf($jdata->d);
	break;
}



?>