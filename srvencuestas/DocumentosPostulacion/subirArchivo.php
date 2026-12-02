<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_FILES['archivo'])) {
    header('Content-Type: application/json; charset=utf-8');

    $file = $_FILES['archivo'];
    if ($file['error'] !== UPLOAD_ERR_OK) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Error al cargar el archivo.']);
        exit;
    }

    if (strtolower(pathinfo($file['name'], PATHINFO_EXTENSION)) !== 'pdf') {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Solo se permiten archivos PDF.']);
        exit;
    }

    $uploadsDir = __DIR__ . DIRECTORY_SEPARATOR . 'uploads';
    if (!is_dir($uploadsDir) && !mkdir($uploadsDir, 0775, true)) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'No se pudo preparar el directorio de archivos.']);
        exit;
    }

    $originalName = basename($file['name']);
    $safeName = preg_replace('/[^A-Za-z0-9._-]/', '_', $originalName);
    $storedName = uniqid('formato_', true) . '_' . $safeName;
    $targetPath = $uploadsDir . DIRECTORY_SEPARATOR . $storedName;

    if (!move_uploaded_file($file['tmp_name'], $targetPath)) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'No se pudo guardar el archivo.']);
        exit;
    }

    echo json_encode([
        'success' => true,
        'message' => 'Archivo subido correctamente.',
        'file' => [
            'name' => $originalName,
            'path' => 'uploads/' . rawurlencode($storedName),
            'size' => $file['size']
        ]
    ]);
    exit;
}

    header('Access-Control-Allow-Origin: *');
    header("Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept");
    
    $json = file_get_contents('php://input'); // RECIBE EL JSON DE ANGULAR
    
    $params = json_decode($json); // DECODIFICA EL JSON Y LO GUARADA EN LA VARIABLE
    
    $nombre = $params->nombre;
    $nombreArchivo = $params->nombreArchivo;
    $archivo = $params->base64textString;
    $archivo = base64_decode($archivo);
    //$filePath = "/xampp/htdocs/srvencuestas/DocumentosPostulacion/".$nombreArchivo;
    $filePath = "/var/www/files/ConvocatoriaTutor/2023/".$nombreArchivo;//$_SERVER['DOCUMENT_ROOT']."/PruebasAngular/".$nombreArchivo;
    file_put_contents($filePath, $archivo);
    
    
    class Result {}
    // GENERA LOS DATOS DE RESPUESTA
    $response = new Result();
    
    $response->resultado = 'OK';
    $response->mensaje = 'SE SUBIO EXITOSAMENTE';
    return $response    ;
    
    header('Content-Type: application/json');
    echo json_encode($response); // MUESTRA EL JSON GENERADO */
    
?>
