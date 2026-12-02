<?php

include 'appconfig.php';

include_once PAGE_URL . '/class/config.php';
include_once PAGE_URL . '/class/exception_object.php';
include_once PAGE_URL . '/Database/databasev2.php';
include_once PAGE_URL . '/class/servicios/classServiciosEjemplos.php';
include_once PAGE_URL . '/class/servicios/classServiciosNotifica.php';
include_once PAGE_URL . '/class/servicios/classServiciosFormatos.php';
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Origin, Content-Type, X-Auth-Token');
header('Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept');
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

if (isset($_SERVER['HTTP_ORIGIN'])) {
	header("Access-Control-Allow-Origin: {$_SERVER['HTTP_ORIGIN']}");
	header('Access-Control-Allow-Credentials: true');
	header('Access-Control-Max-Age: 86400');
}


if (isset($_SERVER['HTTP_ACCESS_CONTROL_REQUEST_METHOD'])) {
	header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
}

if (isset($_SERVER['HTTP_ACCESS_CONTROL_REQUEST_HEADERS'])) {
	header("Access-Control-Allow-Headers: {$_SERVER['HTTP_ACCESS_CONTROL_REQUEST_HEADERS']}");
}

$json = file_get_contents('php://input');
$jdata = json_decode($json);
$accion = "nada";
$view = "no identificado";



if (!isset($jdata)) {
	$jdata = new stdClass();
	$jdata->fx = 'no identificado';
	$view = isset($jdata->fx) ? $jdata->fx : "no identificado";
} else {
	$view = isset($jdata->fx) ? $jdata->fx : "no identificado";
	$accion = isset($jdata->alid) ? $jdata->alid : "no identificado";
}

// echo $view;

if ($view == "no identificado" || $view == "none") {
	// include './template/head.php';
	echo '<section class="section container-fluid section-wide">
    <h1 class="page-header">Ingreso al Sistema Restringido</h1>
    <div class="clearfix"></div>
              <div class="row center">
                   <div class="">
                      <div class="login-card"><img src="template/images/default.png" class="img-circle profile-img-card" />
                          <p class="profile-name-card"> </p>
                          ';
	echo 'Advertencia no esta autorizado para ver el recurso solicitado<br>';
	echo '<button href="http://educaciononline.uta.edu.ec/">DEaDV</button>';
	echo '
                  </div>
              </div>
          </div>
  </section>';
	// include './template/pie.php';
} else {

	$opsamples = array(
		'test' => True,	
        'gtdtalstalumnos' => TRUE	
	);

	$opmanagerservicio = array(
		'vertematicas' => true,
		'vertematicasespecificas' => true,
		'vertematicastics' => true,
		'vertematicasinvestigacion' => true,
		'vertematicassalud' => true,
		'vertematicasgerencial' => true,
		'vertematicasinvpostular' => true,
		'verdatosid' => true,
		'insertarpostulantes' => true,
		'insertarpostulantesdocumentos'=> true,
		'insertarpostulantestematicas'=> true,
		'verusuariocedula'=> true,
		'verusuariocorreo'=> true,
		'insertarusuario'=> true,
		'insertarcalificacion'=> true,
		'loginusuario'=>true,
		'enviarcorreosContra'=>true,
		'enviarcorreosCuenta'=>true,
		'enviarcorreosCuentaRecuperada'=>true,
		'enviarcorreoNuevaCuenta'=>true,
		'encriptar'=> true,
		'actualizarContrasenia' =>true,
		'actualizarEstadoCalificado' =>true,
		'verdatosLogeadoid'=> true,
		'verTodastematicas'=> true,
		'verpostulantesIdTema'=> true,
		'verpostulantesIdTemaSiNoDoc'=> true,
		'verpostulantesIdTemaSiNoExp'=> true,
		'verpostulantesIdTemaSiNoExpDoc'=> true,
		'verpostulantescedulaCodigo'=> true,
		'verNotapostulantescedulaCodigo'=> true,
		'vertodosroles'=> true,
		'verNotaspostulantesIdTema'=> true,	
		'buscarpostulantesIdTema'=> true,
		'verPostulantesid' => true,
		'verTematicasPostulanteid' => true,
		'verUsuariosCedulaApeCorreo' => true,
		'actualizarEstadoRecalificado'=> true,
		'actualizarRecalificacion'=> true,
		'vertematicaspostuladas'=> true,
		'actualizarnotificado'=> true,
		'actualizarnotificadoterna'=> true,
		'actualizarnotificadoganador'=> true,
		'notificarCalificados'=> true,
		'notificarCalificadosterna'=> true,
		'notificarCalificadosganador'=> true,
		'notificarEntrevista'=> true,
		'notificarEnvio'=> true,
		'verterna'=> true,
		'verganador'=> true,
		'verfechasnotificadas'=> true,
		'verdatosobservacion'=> true,
		'verDocumentospos'=> true,
		'vertematicasAnios'=> true,
		'vertematicasPostulantes'=> true,
		'verpostulantesIdTemaSeguimiento'=> true,
		'verpostulantesIdTemaPlanificacion'=> true,
		'actualizarnotificadoentrevista'=> true,
		'actualizarnotaentrevista'=> true,
		'actualizarnotasentrevistahv'=> true,
		'actualizarobservacion'=> true,
		'actualizarnotashvRecalf'=> true,
		'actualizarenvio'=> true,
		'actualizarenviohasta'=> true,
		'actualizardevolucion'=> true,
		'actualizarseguimiento'=> true,
		'notificarNoganador'=> true
	);
	$opnotificar = array(
		'verDocumentos'=> true,
		'test23'=> true
	);
	$opformatos = array(
		'loginusuario'=>true,
		'tipocapacitacion'=>true,
		'modalidadcapacitacion'=>true,
		'verformato1' => True,
		'insertformato1'=>true,
		'inserttemtentativas'=>true,
		'insertinsttentativas'=>true,
		'insertconsecuencia'=>true,
		'getformato1Reporte'=>true,
		'insertCursoDefinido'=>true,
		'getformato1PorCodigo'=>true,
		'insertformato6'=>true,
		'getformato6'=>true,
		'getformato6Reporte'=>true,
		'getformato1CursoDefinido'=>true,
		'getformato6PorFormato1'=>true,
		'updateformato6'=>true,
		'insertformato9'=>true,
		'getformato9'=>true,
		'getdirectores'=>true,
		'getautoridades'=>true,
		'insertformato13'=>true,
		'getformato13'=>true,
		'gettiposmedioformato13'=>true,
		'insertformato5'=>true,
		'getformato5'=>true,
		'getusuariosformato5'=>true,
		'getusuariosformato32'=>true,
		'getlicenciasformato10'=>true,
		'insertformato10'=>true,
		'updateformato10'=>true,
		'getformato10'=>true,
		'insertformato32'=>true,
		'getformato32'=>true
	);

	$bview = false;

	if (isset($opsamples[$view])) {
		include_once PAGE_URL . 'manager/sample.php';
		$bview = true;
	} elseif (isset($opmanagerservicio[$view])) {
		 //echo "1";
		include_once PAGE_URL . 'manager/managerservicios.php';
		$bview = true;
	}elseif (isset($opnotificar[$view])) {
		 //echo "1";
		include_once PAGE_URL . 'manager/managernotifica.php';
		$bview = true;
	}elseif (isset($opformatos[$view])) {
		//echo "1";
	   include_once PAGE_URL . 'manager/managerformatos.php';
	   $bview = true;
   }
	 else{
		if ($bview == false) {
			$resultados = new stdClass();
			$resultados->data = new stdClass();
			$resultados->data->success = false;
			$resultados->data->estado = 6666;
			$resultados->data->message = "No se ha encontrado el recurso solicitado";
			header('Content-type: application/json');
			echo json_encode($resultados);
		}

	}

}

?>

