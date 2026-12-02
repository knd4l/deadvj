<?php

switch ($view) {
	
	# pago en linea
case 'testservicios':
	echo '{"result":"ok"}';	
    break;
# test
case 'test23':
	echo '{"result":"ok test23"}';	
    break;
# test

case 'verDocumentos':
	//echo '{"result":"ok"}';
	$clsCursos = new classServiciosNotifica();
	$clsCursos->getDocumentospostu($jdata->d);
	echo '{"result":"ok test23"}';	
	break; 	
}

?>