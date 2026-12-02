<?php

include_once PAGE_URL . '/class/config.php';
include_once PAGE_URL . '/class/exception_object.php';
include_once PAGE_URL . '/Database/databasev2.php';
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;
class classServiciosEjemplos
{
    private $estado;
    private $utils;

    private $database = DB_NAME;
    private $hosts    = DB_HOST;
    private $us       = DB_USER;
    private $pw       = DB_PASS;
    private $isHTML = true;
  
    function __construct()
    {
      // $this->utils = new Utils();
    }

    public function getDatabase(){ return $this->database; }
    public function getHosts(){ return $this->hosts; }
    public function getUsuario(){ return $this->us; }
    public function getPassword(){ return $this->pw; }
    public function setDatabase($database=DB_NAME){ $this->database = $database; }
    public function setHosts($hosts=DB_HOST){ $this->hosts = $hosts; }
    public function setUsuario($usuario=DB_NAME){ $this->us = $usuario; }
    public function setPassword($password=DB_PASS){ $this->pw = $password; }

    public function getHtml(){ return $this->isHTML; }
    public function setHtml($value=false){ $this->isHTML = $value;}

    public function setConexion($database=DB_NAME,$hosts=DB_HOST,$usuario=DB_NAME,$password=DB_PASS)
    {
      $this->database = $database; 
      $this->hosts = $hosts; 
      $this->us = $usuario; 
      $this->pw = $password;
    }

    public function test()
    {
     // echo "<br>class prueba: " . $this->database; 
     // echo "<br>class prueba: " . $this->hosts; 
     // echo "<br>class prueba: " . $this->us; 
     // echo "<br>class prueba: " . $this->pw; 
    }

    public function getEstado()
    {
      return $this->estado;
    }

    public function getInitDatabase()
    {
      $r=null;
      try {
        $dbc = new Database();
        $dbc->setHost($this->hosts);
        $dbc->setUserName($this->us);
        $dbc->setPassWord($this->pw);
        $dbc->initDatabase($this->database);

        if($dbc->getEstado()->codigo == 0  )
        {
          $r=$dbc;
        }else{
          $r=null;
          $this->estado = $dbc->getEstado();  
        }
      } catch (Exception $e) {
         $r=null;
         $this->estado = new Exception_Object(1001001,'No es posible conectarse a la fuente de datos, error al crear el objeto');
      }
      return $dbc;
    }

/////////////////////////////////////////////
public function getcategorias(){

      try {

         // $utilscod = new ClsDEaDVUtilFx();

        
        $result = array();
        $dataa = new stdClass();
        $dataa->n = 'No registrado';

        $get_Dataa = "select id, name,idnumber from mdl_course_categories ";
        
        $dbc = $this->getInitDatabase(); //new Database();        

        if($dbc->getEstado()->codigo == 0  )
        {

          $dbc->query($get_Dataa);

          $dbc->execute();         

          $tabla = $dbc->getTabla();

            if ($dbc->rowCount()>0) {

            foreach ($tabla as $row) {
                $item = new stdClass();
                                                
                 $item->id = ($row['id']);
                 $item->nombre = ($row['name']);
                 $item->idnumero = ($row['idnumber']);
                 

                $result[] = $item;
            }
            $this->estado = new Exception_Object(1,'');
               $this->estado->setLastID(1);

          }else{
            $item = new stdClass();
                 $item->id = 0;
                 $item->nombre = 'NO HAY REGISTROS';
                 $item->idnumero = 'NO HAY REGISTROS';            

            $result[] = $item;
            $this->estado = new Exception_Object(-1,'');
               $this->estado->setLastID(-1);
          }             
        
        }else{
            $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
            $this->estado->setLastID(-2);
        }

 try{
  $dbc->closeAll();
  }catch(Exception $e){
 }

        } catch (Exception $e) {
var_dump($e);
           $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
           $this->estado->setLastID(-3);
        }

        $resultados = new stdClass();
        $resultados->data =  new stdClass();

        $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
        $resultados->data->message = $this->estado->getMessage();
        $resultados->data->estado = $this->estado->getCode();
        $resultados->data->item = $result;
                
        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 
    }

    //////////////SELECCIONAR TODOS////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
public function getDatosLogID($filtros){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "SELECT
    USUARIO_ID,USUARIO_TIPO_DOCUMENTO,USUARIO_IDENTIFICACION,USUARIO_NOMBRES,
    USUARIO_APELLIDOS,USUARIO_CORREO,USUARIO_TELEFONO,USUARIO_GENERO, USUARIO_FECHA_NACIMIENTO
   FROM convocatoria_usuarios WHERE USUARIO_IDENTIFICACION=:fid and USUARIO_ESTADO=1;";
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);
       $dbc->bind(":fid",$filtros->fid);
      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
            $item = new stdClass();
                                            
             $item->traid = ($row['USUARIO_ID']);
             $item->tratipo = ($row['USUARIO_TIPO_DOCUMENTO']);
             $item->traidentificacion = ($row['USUARIO_IDENTIFICACION']);
             $item->tranombres = ($row['USUARIO_NOMBRES']);   
             $item->traapellidos = ($row['USUARIO_APELLIDOS']);
             $item->tracorreo = ($row['USUARIO_CORREO']);   
             $item->tratelefono = ($row['USUARIO_TELEFONO']);
             $item->tragenero = ($row['USUARIO_GENERO']); 
             $item->trafechanacimiento = ($row['USUARIO_FECHA_NACIMIENTO']);  
  
            $result[] = $item;
        }
        $this->estado = new Exception_Object(1,'');
           $this->estado->setLastID(1);

      }else{
        $item = new stdClass();
             $item->traid = 0;
             $item->tratipo = 'NO HAY REGISTROS'; 
             $item->traidentificacion = 'NO HAY REGISTROS'; 
             $item->tranombres = 'NO HAY REGISTROS';
             $item->traapellidos = 'NO HAY REGISTROS'; 
             $item->trafechanacimiento = 'NO HAY REGISTROS';   
             $item->tracorreo = 'NO HAY REGISTROS';   
             $item->tratelefono = 'NO HAY REGISTROS'; 
             $item->tragenero = 'NO HAY REGISTROS';             
        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
            
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}

//////////////SELECCIONAR TODOS////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
public function getTematicasPostulantesID($filtros){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "SELECT tt.tra_cedula,tt.tem_codigo,tc.tem_nombre FROM 
    tutor_tematicas tt, tematicas_convocatoria tc WHERE tt.tutem_traid_postulante=:traid and tt.tem_codigo=tc.tem_codigo;";
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);
       $dbc->bind(":traid",$filtros->fid);
      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
            $item = new stdClass();
             $item->tracedula = ($row['tra_cedula']);
             $item->tratem_codigo = ($row['tem_codigo']);
             $item->tratem_nombre = ($row['tem_nombre']);  
            $result[] = $item;
        }
        $this->estado = new Exception_Object(1,'');
           $this->estado->setLastID(1);

      }else{
        $item = new stdClass();
             $item->tracedula = 'NO HAY REGISTROS'; 
             $item->tratem_codigo = 'NO HAY REGISTROS';
             $item->tratem_nombre = 'NO HAY REGISTROS';            
        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
            
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}

//////////////SELECCIONAR TODOS////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
public function getPostulantesID($filtros){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "SELECT tra_cedula,CONCAT(tra_apellidos,' ',tra_nombres) as tra_nombres,tra_fecha_registro ,
    tra_titulo_tercer,tra_titulo_cuarto, tra_titulo_adicional, tra_docente,tra_relacion,tra_experiencia_capacitacion,tra_tiempo_experiencia 
    from convocatoria_tutor where tra_id=:traid;";
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);
       $dbc->bind(":traid",$filtros->fid);
      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
            $item = new stdClass();
             $item->tracedula = ($row['tra_cedula']);
             $item->tranombres = ($row['tra_nombres']); 
             $item->tradocente = ($row['tra_docente']);
             $item->trarelacion = ($row['tra_relacion']);
             $item->tra_fecha_registro = ($row['tra_fecha_registro']);
             $item->tratitulo_tercer = ($row['tra_titulo_tercer']);   
             $item->tratitulo_cuarto = ($row['tra_titulo_cuarto']);
             $item->traexperiencia_capacitacion = ($row['tra_experiencia_capacitacion']); 
             $item->tratitulo_adicional = ($row['tra_titulo_adicional']);  
             $item->tratiempo_experiencia = ($row['tra_tiempo_experiencia']);   
            $result[] = $item;
        }
        $this->estado = new Exception_Object(1,'');
           $this->estado->setLastID(1);

      }else{
        $item = new stdClass();
             $item->tracedula = 'NO HAY REGISTROS'; 
             $item->tranombres = 'NO HAY REGISTROS';
             $item->tradocente = 'NO HAY REGISTROS'; 
             $item->trarelacion = 'NO HAY REGISTROS';
             $item->tra_fecha_registro = 'NO HAY REGISTROS';   
             $item->tratitulo_tercer = 'NO HAY REGISTROS';   
             $item->tratitulo_cuarto = 'NO HAY REGISTROS'; 
             $item->tratitulo_adicional = 'NO HAY REGISTROS';  
             $item->traexperiencia_capacitacion = 'NO HAY REGISTROS';  
             $item->tratiempo_experiencia = 'NO HAY REGISTROS';           
        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
            
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}

//////////////SELECCIONAR TODOS////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
public function getDatosID($filtros){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "SELECT * FROM convocatoria_tutor WHERE tra_cedula=:traid;";
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);
       $dbc->bind(":traid",$filtros->fid);
      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
            $item = new stdClass();
                                            
             $item->traid = ($row['tra_id']);
             $item->tratipo = ($row['tra_tipo']);
             $item->tracedula = ($row['tra_cedula']);
             $item->tranombres = ($row['tra_nombres']);   
             $item->traapellidos = ($row['tra_apellidos']);
             $item->tracorreo = ($row['tra_correo']);   
             $item->tracelular = ($row['tra_celular']);
             $item->traciudad = ($row['tra_ciudad']);   
             $item->tradocente = ($row['tra_docente']);
             $item->tra_relacion = ($row['tra_relacion']);
             $item->trafechanacimiento = ($row['tra_fecha_nacimiento']);
             $item->tratitulo_tercer = ($row['tra_titulo_tercer']);   
             $item->tratitulo_cuarto = ($row['tra_titulo_cuarto']);
             $item->traexperiencia_capacitacion = ($row['tra_experiencia_capacitacion']); 
             $item->tratitulo_adicional = ($row['tra_titulo_adicional']);  
             $item->tratiempo_experiencia = ($row['tra_tiempo_experiencia']);   
            $result[] = $item;
        }
        $this->estado = new Exception_Object(1,'');
           $this->estado->setLastID(1);

      }else{
        $item = new stdClass();
             $item->traid = 0;
             $item->tracedula = 'NO HAY REGISTROS'; 
             $item->tranombres = 'NO HAY REGISTROS';
             $item->traapellidos = 'NO HAY REGISTROS'; 
             $item->trafechanacimiento = 'NO HAY REGISTROS';   
             $item->tratitulo_tercer = 'NO HAY REGISTROS';   
             $item->tratitulo_cuarto = 'NO HAY REGISTROS'; 
             $item->tratitulo_adicional = 'NO HAY REGISTROS';    
             $item->tratiempo_experiencia = 'NO HAY REGISTROS';           
        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
            
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}

  ///////////////////Todos los temas//////////////////////////
public function getTematicasDocencia(){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "SELECT tem_codigo,tem_nombre,tem_estado,tem_descripcion FROM tematicas_convocatoria WHERE tem_estado=1 and tem_area_codigo=1";
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);

      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
            $item = new stdClass();
            $item->temid = ($row['tem_codigo']);                              
             $item->temnombre = ($row['tem_nombre']);
             $item->temestado = ($row['tem_estado']);
             $item->temdescripcion = ($row['tem_descripcion']);
             

            $result[] = $item;
        }
        $this->estado = new Exception_Object(1,'');
           $this->estado->setLastID(1);

      }else{
        $item = new stdClass();
              $item->temid = 'NO HAY REGISTROS'; 
             $item->temnombre = 'NO HAY REGISTROS'; 
             $item->temestado = 'NO HAY REGISTROS'; 
             $item->temdescripcion = 'NO HAY REGISTROS';

        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
            
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}

 ///////////////////Todos los temas//////////////////////////
 public function getTematicasPostuladas($filtros){
  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "SELECT tem_codigo FROM tutor_tematicas where tra_cedula=:traid;";
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);
       $dbc->bind(":traid",$filtros->fid);
      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
            $item = new stdClass();
             $item->tratem_codigo = ($row['tem_codigo']);
            $result[] = $item;
        }
        $this->estado = new Exception_Object(1,'');
           $this->estado->setLastID(1);

      }else{
        $item = new stdClass();
             $item->tratem_codigo = 'NO HAY REGISTROS';           
        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
            
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}


  ///////////////////Todos los temas//////////////////////////
  public function getTematicasEspecificas(){

    try {
  
       // $utilscod = new ClsDEaDVUtilFx();
  
      
      $result = array();
      $dataa = new stdClass();
      $dataa->n = 'No registrado';
  
      $get_Dataa = "SELECT tem_codigo,tem_nombre,tem_estado,tem_descripcion FROM tematicas_convocatoria WHERE tem_estado=1 and tem_area_codigo=2";
      
      $dbc = $this->getInitDatabase(); //new Database();        
  
      if($dbc->getEstado()->codigo == 0  )
      {
  
        $dbc->query($get_Dataa);
  
        $dbc->execute();         
  
        $tabla = $dbc->getTabla();
  
          if ($dbc->rowCount()>0) {
  
          foreach ($tabla as $row) {
              $item = new stdClass();
              $item->temid = ($row['tem_codigo']);                              
               $item->temnombre = ($row['tem_nombre']);
               $item->temestado = ($row['tem_estado']);
               $item->temdescripcion = ($row['tem_descripcion']);
               
  
              $result[] = $item;
          }
          $this->estado = new Exception_Object(1,'');
             $this->estado->setLastID(1);
  
        }else{
          $item = new stdClass();
                $item->temid = 'NO HAY REGISTROS'; 
               $item->temnombre = 'NO HAY REGISTROS'; 
               $item->temestado = 'NO HAY REGISTROS'; 
               $item->temdescripcion = 'NO HAY REGISTROS';
  
          $result[] = $item;
          $this->estado = new Exception_Object(-1,'');
             $this->estado->setLastID(-1);
        }             
      
      }else{
          $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
          $this->estado->setLastID(-2);
      }
  
  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }
  
      } catch (Exception $e) {
  var_dump($e);
         $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
         $this->estado->setLastID(-3);
      }
  
      $resultados = new stdClass();
      $resultados->data =  new stdClass();
  
      $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
      $resultados->data->message = $this->estado->getMessage();
      $resultados->data->estado = $this->estado->getCode();
      $resultados->data->item = $result;
              
      try {
        if ($this->isHTML == true) {
          header('Content-type: application/json');
          echo json_encode($resultados);
        }else{
          return $resultados;
        }
      } catch (Exception $e) {
        if ($this->isHTML == true) {
          header('Content-type: application/json');
         // echo json_encode($e);
        }else{
          return $e;
        }          
      } 
  }

    ///////////////////Todos los temas//////////////////////////
public function getTematicasTics(){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "SELECT tem_codigo,tem_nombre,tem_estado,tem_descripcion FROM tematicas_convocatoria WHERE tem_estado=1 and tem_area_codigo=3";
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);

      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
            $item = new stdClass();
            $item->temid = ($row['tem_codigo']);                              
             $item->temnombre = ($row['tem_nombre']);
             $item->temestado = ($row['tem_estado']);
             $item->temdescripcion = ($row['tem_descripcion']);
             

            $result[] = $item;
        }
        $this->estado = new Exception_Object(1,'');
           $this->estado->setLastID(1);

      }else{
        $item = new stdClass();
              $item->temid = 'NO HAY REGISTROS'; 
             $item->temnombre = 'NO HAY REGISTROS'; 
             $item->temestado = 'NO HAY REGISTROS'; 
             $item->temdescripcion = 'NO HAY REGISTROS';

        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
            
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}


//salud//
///////////////////Todos los temas//////////////////////////
public function getTematicasSalud(){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "SELECT tem_codigo,tem_nombre,tem_estado,tem_descripcion FROM tematicas_convocatoria WHERE tem_estado=1 and tem_area_codigo=5";
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);

      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
            $item = new stdClass();
            $item->temid = ($row['tem_codigo']);                              
             $item->temnombre = ($row['tem_nombre']);
             $item->temestado = ($row['tem_estado']);
             $item->temdescripcion = ($row['tem_descripcion']);
             

            $result[] = $item;
        }
        $this->estado = new Exception_Object(1,'');
           $this->estado->setLastID(1);

      }else{
        $item = new stdClass();
              $item->temid = 'NO HAY REGISTROS'; 
             $item->temnombre = 'NO HAY REGISTROS'; 
             $item->temestado = 'NO HAY REGISTROS'; 
             $item->temdescripcion = 'NO HAY REGISTROS';

        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
            
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}


//gerencial//

  ///////////////////Todos los temas//////////////////////////
  public function getTematicasGerencial(){

    try {
  
       // $utilscod = new ClsDEaDVUtilFx();
  
      
      $result = array();
      $dataa = new stdClass();
      $dataa->n = 'No registrado';
  
      $get_Dataa = "SELECT tem_codigo,tem_nombre,tem_estado,tem_descripcion FROM tematicas_convocatoria WHERE tem_estado=1 and tem_area_codigo=6";
      
      $dbc = $this->getInitDatabase(); //new Database();        
  
      if($dbc->getEstado()->codigo == 0  )
      {
  
        $dbc->query($get_Dataa);
  
        $dbc->execute();         
  
        $tabla = $dbc->getTabla();
  
          if ($dbc->rowCount()>0) {
  
          foreach ($tabla as $row) {
              $item = new stdClass();
              $item->temid = ($row['tem_codigo']);                              
               $item->temnombre = ($row['tem_nombre']);
               $item->temestado = ($row['tem_estado']);
               $item->temdescripcion = ($row['tem_descripcion']);
               
  
              $result[] = $item;
          }
          $this->estado = new Exception_Object(1,'');
             $this->estado->setLastID(1);
  
        }else{
          $item = new stdClass();
                $item->temid = 'NO HAY REGISTROS'; 
               $item->temnombre = 'NO HAY REGISTROS'; 
               $item->temestado = 'NO HAY REGISTROS'; 
               $item->temdescripcion = 'NO HAY REGISTROS';
  
          $result[] = $item;
          $this->estado = new Exception_Object(-1,'');
             $this->estado->setLastID(-1);
        }             
      
      }else{
          $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
          $this->estado->setLastID(-2);
      }
  
  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }
  
      } catch (Exception $e) {
  var_dump($e);
         $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
         $this->estado->setLastID(-3);
      }
  
      $resultados = new stdClass();
      $resultados->data =  new stdClass();
  
      $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
      $resultados->data->message = $this->estado->getMessage();
      $resultados->data->estado = $this->estado->getCode();
      $resultados->data->item = $result;
              
      try {
        if ($this->isHTML == true) {
          header('Content-type: application/json');
          echo json_encode($resultados);
        }else{
          return $resultados;
        }
      } catch (Exception $e) {
        if ($this->isHTML == true) {
          header('Content-type: application/json');
         // echo json_encode($e);
        }else{
          return $e;
        }          
      } 
  }


  ///////////////////Todos los temas//////////////////////////
  public function getTematicasInvPostular(){

    try {
  
       // $utilscod = new ClsDEaDVUtilFx();
  
      
      $result = array();
      $dataa = new stdClass();
      $dataa->n = 'No registrado';
  
      $get_Dataa = "SELECT tem_codigo,tem_nombre,tem_estado,tem_descripcion FROM tematicas_convocatoria WHERE tem_calificar=1 and tem_area_codigo=4";
      
      $dbc = $this->getInitDatabase(); //new Database();        
  
      if($dbc->getEstado()->codigo == 0  )
      {
  
        $dbc->query($get_Dataa);
  
        $dbc->execute();         
  
        $tabla = $dbc->getTabla();
  
          if ($dbc->rowCount()>0) {
  
          foreach ($tabla as $row) {
              $item = new stdClass();
              $item->temid = ($row['tem_codigo']);                              
               $item->temnombre = ($row['tem_nombre']);
               $item->temestado = ($row['tem_estado']);
               $item->temdescripcion = ($row['tem_descripcion']);
               
  
              $result[] = $item;
          }
          $this->estado = new Exception_Object(1,'');
             $this->estado->setLastID(1);
  
        }else{
          $item = new stdClass();
                $item->temid = 'NO HAY REGISTROS'; 
               $item->temnombre = 'NO HAY REGISTROS'; 
               $item->temestado = 'NO HAY REGISTROS'; 
               $item->temdescripcion = 'NO HAY REGISTROS';
  
          $result[] = $item;
          $this->estado = new Exception_Object(-1,'');
             $this->estado->setLastID(-1);
        }             
      
      }else{
          $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
          $this->estado->setLastID(-2);
      }
  
  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }
  
      } catch (Exception $e) {
  var_dump($e);
         $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
         $this->estado->setLastID(-3);
      }
  
      $resultados = new stdClass();
      $resultados->data =  new stdClass();
  
      $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
      $resultados->data->message = $this->estado->getMessage();
      $resultados->data->estado = $this->estado->getCode();
      $resultados->data->item = $result;
              
      try {
        if ($this->isHTML == true) {
          header('Content-type: application/json');
          echo json_encode($resultados);
        }else{
          return $resultados;
        }
      } catch (Exception $e) {
        if ($this->isHTML == true) {
          header('Content-type: application/json');
         // echo json_encode($e);
        }else{
          return $e;
        }          
      } 
  }

  ///////////////////Todos los temas//////////////////////////
  public function getTematicasInvestigacion(){

    try {
  
       // $utilscod = new ClsDEaDVUtilFx();
  
      
      $result = array();
      $dataa = new stdClass();
      $dataa->n = 'No registrado';
  
      $get_Dataa = "SELECT tem_codigo,tem_nombre,tem_estado,tem_descripcion FROM tematicas_convocatoria WHERE tem_estado=1 and tem_area_codigo=4";
      
      $dbc = $this->getInitDatabase(); //new Database();        
  
      if($dbc->getEstado()->codigo == 0  )
      {
  
        $dbc->query($get_Dataa);
  
        $dbc->execute();         
  
        $tabla = $dbc->getTabla();
  
          if ($dbc->rowCount()>0) {
  
          foreach ($tabla as $row) {
              $item = new stdClass();
              $item->temid = ($row['tem_codigo']);                              
               $item->temnombre = ($row['tem_nombre']);
               $item->temestado = ($row['tem_estado']);
               $item->temdescripcion = ($row['tem_descripcion']);
               
  
              $result[] = $item;
          }
          $this->estado = new Exception_Object(1,'');
             $this->estado->setLastID(1);
  
        }else{
          $item = new stdClass();
                $item->temid = 'NO HAY REGISTROS'; 
               $item->temnombre = 'NO HAY REGISTROS'; 
               $item->temestado = 'NO HAY REGISTROS'; 
               $item->temdescripcion = 'NO HAY REGISTROS';
  
          $result[] = $item;
          $this->estado = new Exception_Object(-1,'');
             $this->estado->setLastID(-1);
        }             
      
      }else{
          $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
          $this->estado->setLastID(-2);
      }
  
  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }
  
      } catch (Exception $e) {
  var_dump($e);
         $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
         $this->estado->setLastID(-3);
      }
  
      $resultados = new stdClass();
      $resultados->data =  new stdClass();
  
      $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
      $resultados->data->message = $this->estado->getMessage();
      $resultados->data->estado = $this->estado->getCode();
      $resultados->data->item = $result;
              
      try {
        if ($this->isHTML == true) {
          header('Content-type: application/json');
          echo json_encode($resultados);
        }else{
          return $resultados;
        }
      } catch (Exception $e) {
        if ($this->isHTML == true) {
          header('Content-type: application/json');
         // echo json_encode($e);
        }else{
          return $e;
        }          
      } 
  }

  
//////////////////INSERTAR participantes tematicas////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
   
public function insertParticipanteTematica($filtros) {
  try
  {

   // $utilscod = new ClsDEaDVUtilFx();

         
   $result = array();
   $dataa = new stdClass();
   $dataa->n = 'No registrado';
   $recordsCount = 0;

   $get_Dataa = "INSERT into convocatoria_tutor (tra_tipo, tra_cedula,tra_nombres,tra_apellidos,tra_fecha_nacimiento,tra_ciudad, tra_correo, tra_celular,
   tra_titulo_tercer,tra_titulo_cuarto,tra_titulo_adicional, tra_docente, tra_relacion, tra_tematica,tra_experiencia_capacitacion,tra_tiempo_experiencia,
   tra_adjunto,tra_fecha_registro) 
    VALUES ( :tra_tipo,:tra_cedula,:tra_nombres,:tra_apellidos,:tra_fecha_nacimiento,:tra_ciudad, :tra_correo, :tra_celular,
  :tra_titulo_tercer,:tra_titulo_cuarto,:tra_titulo_adicional, :tra_docente, :tra_relacion, :tra_tematica,:tra_experiencia_capacitacion,:tra_tiempo_experiencia,
   :tra_adjunto,:tra_fecha_registro );";
   $dbc = $this->getInitDatabase();

   if ($dbc->getEstado()->codigo == 0) {

        $dbc->query($get_Dataa);

            $dbc->bind(":tra_tipo",$filtros->ftra_tipo);
            $dbc->bind(":tra_cedula",$filtros->ftra_cedula);
            $dbc->bind(":tra_nombres",$filtros->ftra_nombres);            
            $dbc->bind(":tra_apellidos",$filtros->ftra_apellidos);
            $dbc->bind(":tra_fecha_nacimiento",$filtros->ftra_fecha_nacimiento);
            $dbc->bind(":tra_ciudad",$filtros->ftra_ciudad);
            $dbc->bind(":tra_correo",$filtros->ftra_correo);
            $dbc->bind(":tra_celular",$filtros->ftra_celular);
            $dbc->bind(":tra_titulo_tercer",$filtros->ftra_titulo_tercer);
            $dbc->bind(":tra_titulo_cuarto",$filtros->ftra_titulo_cuarto);
            $dbc->bind(":tra_titulo_adicional",$filtros->ftra_titulo_adicional);
            $dbc->bind(":tra_docente",$filtros->ftra_docente);
            $dbc->bind(":tra_relacion",$filtros->ftra_relacion);
            $dbc->bind(":tra_tematica",$filtros->ftra_tematica);
            $dbc->bind(":tra_experiencia_capacitacion",$filtros->ftra_experiencia_capacitacion);
            $dbc->bind(":tra_tiempo_experiencia",$filtros->ftra_tiempo_experiencia);
            $dbc->bind(":tra_adjunto",$filtros->ftra_adjunto);
            $dbc->bind(":tra_fecha_registro",$filtros->ftra_fecha_registro);
        $dbc->execute();

        $recordsID = $dbc->lastId();
        $recordsCount= $dbc->lastId();

    // $tabla = $dbc->getTabla();

     $recordsID = $dbc->lastId();

     if ($recordsID > 0) {

       $this->estado = new Exception_Object(10012, 'Se ha grabado correctamente el registro');
       $this->estado->setLastID($recordsID);
      } else {
       # code...
       $this->estado = new Exception_Object(10012, 'No fue posible guardar el registro');
       $this->estado->setLastID(-2);
      }

   } else {
    $this->estado = new Exception_Object(10012, 'No fue posible guardar el registro, vuelva a intentarlo mas tarde.');
    $this->estado->setLastID(-3);
   }

  } catch (Exception $e) {
   var_dump($e);
   $this->estado = new Exception_Object(60012002, 'ha ocurrido un error grave comuniquese con el admnistrador.');
   $this->estado->setLastID(-1);
  }

  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }

  $resultados = new stdClass();
  $resultados->data = new stdClass();

  $resultados->data->success = $this->estado->getLastID() <= -1 ? false : true;
  $resultados->data->message = $this->estado->getMessage();
  $resultados->data->estado = $this->estado->getCode();
  $resultados->data->item = $result;
  $resultados->data->rcount = $recordsCount;
   

        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 

 }


 //////////////////INSERTAR participantes Documetos////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
   
public function insertTutorDoumento($filtros) {
  try
  {

   // $utilscod = new ClsDEaDVUtilFx();

         
   $result = array();
   $dataa = new stdClass();
   $dataa->n = 'No registrado';
   $recordsCount = 0;

   $get_Dataa = "INSERT INTO tutor_documentos(tut_docu_archivo,tut_docu_fecha_registro,tut_docu_docente,tutem_traid_postulante) 
   values( :tra_adjunto,:tra_fecha_registro,:tra_cedula,:tutem_traid_postulante );";
   $dbc = $this->getInitDatabase();

   if ($dbc->getEstado()->codigo == 0) {

        $dbc->query($get_Dataa);
            $dbc->bind(":tra_adjunto",$filtros->ftra_adjunto);
            $dbc->bind(":tra_fecha_registro",$filtros->ftra_fecha_registro);
            $dbc->bind(":tra_cedula",$filtros->ftra_cedula);
            $dbc->bind(":tutem_traid_postulante",$filtros->ftutem_traid_postulante);
        $dbc->execute();

          

    // $tabla = $dbc->getTabla();

     $recordsID = $dbc->lastId();

     if ($recordsID > 0) {

       $this->estado = new Exception_Object(10012, 'Se ha grabado correctamente el registro');
       $this->estado->setLastID($recordsID);
      } else {
       # code...
       $this->estado = new Exception_Object(10012, 'No fue posible guardar el registro');
       $this->estado->setLastID(-2);
      }

   } else {
    $this->estado = new Exception_Object(10012, 'No fue posible guardar el registro, vuelva a intentarlo mas tarde.');
    $this->estado->setLastID(-3);
   }

  } catch (Exception $e) {
   var_dump($e);
   $this->estado = new Exception_Object(60012002, 'ha ocurrido un error grave comuniquese con el admnistrador.');
   $this->estado->setLastID(-1);
  }

  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }

  $resultados = new stdClass();
  $resultados->data = new stdClass();

  $resultados->data->success = $this->estado->getLastID() <= -1 ? false : true;
  $resultados->data->message = $this->estado->getMessage();
  $resultados->data->estado = $this->estado->getCode();
  $resultados->data->item = $result;
  $resultados->data->rcount = $recordsCount;
   

        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 

 }


  //////////////////INSERTAR participantes tematicas seleccionadas////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
   
public function insertTutorTematicas($filtros) {
  try
  {

   // $utilscod = new ClsDEaDVUtilFx();

         
   $result = array();
   $dataa = new stdClass();
   $dataa->n = 'No registrado';
   $recordsCount = 0;

   $get_Dataa = "INSERT INTO tutor_tematicas(tra_cedula,tem_codigo,tutem_fecha_registro,tutem_traid_postulante) values( :tra_cedula, :tem_codigo,:tutem_fecha_registro,:tutem_traid_postulante);";
   $dbc = $this->getInitDatabase();

   if ($dbc->getEstado()->codigo == 0) {

        $dbc->query($get_Dataa);
            $dbc->bind(":tra_cedula",$filtros->ftra_cedula);
            $dbc->bind(":tem_codigo",$filtros->ftem_codigo);
            $dbc->bind(":tutem_fecha_registro",$filtros->ftutem_fecha_registro);
            $dbc->bind(":tutem_traid_postulante",$filtros->ftutem_traid_postulante);
        $dbc->execute();

          

    // $tabla = $dbc->getTabla();

     $recordsID = $dbc->lastId();

     if ($recordsID > 0) {

       $this->estado = new Exception_Object(10012, 'Se ha grabado correctamente el registro');
       $this->estado->setLastID($recordsID);
      } else {
       # code...
       $this->estado = new Exception_Object(10012, 'No fue posible guardar el registro');
       $this->estado->setLastID(-2);
      }

   } else {
    $this->estado = new Exception_Object(10012, 'No fue posible guardar el registro, vuelva a intentarlo mas tarde.');
    $this->estado->setLastID(-3);
   }

  } catch (Exception $e) {
   var_dump($e);
   $this->estado = new Exception_Object(60012002, 'ha ocurrido un error grave comuniquese con el admnistrador.');
   $this->estado->setLastID(-1);
  }

  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }

  $resultados = new stdClass();
  $resultados->data = new stdClass();

  $resultados->data->success = $this->estado->getLastID() <= -1 ? false : true;
  $resultados->data->message = $this->estado->getMessage();
  $resultados->data->estado = $this->estado->getCode();
  $resultados->data->item = $result;
  $resultados->data->rcount = $recordsCount;
   

        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 

 }

 

    //////////////SELECCIONAR Nota POR ID tema////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
public function verNotapostulantesIdTema($filtros){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "(SELECT DATE(NOW()) as fechagenera,ctc.cal_tra_cedula,CONCAT(UPPER(ct.tra_apellidos),' ',UPPER(ct.tra_nombres)) as tra_nombres,ct.tra_celular,ct.tra_correo,ctc.cal_tem_codigo,tc.tem_nombre, ctc.cal_tit_area,ctc.cal_exp_instructor,ctc.cal_exp_plataformas,
    ctc.cal_exp_laboral,ctc.cal_act_area,ctc.cal_carga_hora, ctc.cal_total_postulante, ctc.cal_adic_observacion 
    FROM convocatoria_tutor_calificaciones ctc, tematicas_convocatoria tc, convocatoria_tutor ct where ctc.cal_tem_codigo=tc.tem_codigo and 
    ct.tra_id=tutem_traid_postulante and ctc.cal_tem_codigo=:idTema) UNION (SELECT DATE(NOW()) as fechagenera, tt.tra_cedula as cal_tra_cedula,
    CONCAT(UPPER(ct.tra_apellidos),' ',UPPER(ct.tra_nombres)) as tra_nombres,ct.tra_celular,ct.tra_correo, tt.tem_codigo as cal_tem_codigo,tc.tem_nombre, 'S/C' as cal_tit_area,'S/C' as cal_exp_instructor,'S/C' as cal_exp_plataformas,'S/C' as cal_exp_laboral,'S/C' as cal_act_area,
    '' as cal_carga_hora,'' as cal_total_postulante,'' as cal_adic_observacion from tutor_tematicas tt, convocatoria_tutor ct, tematicas_convocatoria tc WHERE tt.tem_codigo=:idTema and tt.tutem_traid_postulante=ct.tra_id and tt.tem_codigo=tc.tem_codigo and tt.tutem_estado is NULL) ORDER BY cal_total_postulante DESC";
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);
       $dbc->bind(":idTema",$filtros->fidTema); 
      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
            $item = new stdClass();
            $item->fechagenera = ($row['fechagenera']);
               $item->identificacion = ($row['cal_tra_cedula']);
               $item->nombres = ($row['tra_nombres']);
               $item->correo = ($row['tra_correo']); 
               $item->nota_tit_area = ($row['cal_tit_area']);
               $item->nota_exp_instructor = ($row['cal_exp_instructor']); 
               $item->nota_exp_plataformas = ($row['cal_exp_plataformas']); 
               $item->nota_exp_laboral = ($row['cal_exp_laboral']); 
               $item->nota_act_area = ($row['cal_act_area']);
               $item->nota_carga_hora = ($row['cal_carga_hora']);
               $item->nota_total_postulante = ($row['cal_total_postulante']);
               $item->cal_adic_observacion = ($row['cal_adic_observacion']);
            $result[] = $item;
        }
        $this->estado = new Exception_Object(1,'');
           $this->estado->setLastID(1);

      }else{
        $item = new stdClass();
        $item->fechagenera = 'NO HAY REGISTROS';  
        $item->identificacion = 'NO HAY REGISTROS'; 
        $item->nombres = 'NO HAY REGISTROS'; 
        $item->correo = 'NO HAY REGISTROS';  
        $item->nota_tit_area = 'NO HAY REGISTROS'; 
        $item->nota_exp_instructor = 'NO HAY REGISTROS';
        $item->nota_exp_plataformas = 'NO HAY REGISTROS';  
        $item->nota_exp_laboral = 'NO HAY REGISTROS';  
        $item->nota_act_area = 'NO HAY REGISTROS'; 
        $item->nota_carga_hora = 'NO HAY REGISTROS';  
        $item->nota_total_postulante = 'NO HAY REGISTROS'; 
        $item->cal_adic_observacion = 'NO HAY REGISTROS';          
        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
            
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}

//////////////SELECCIONAR POR ID////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
public function UsuariosCedulaApeCorreo($filtros){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "SELECT ct.tra_id, ct.tra_cedula,ct.tra_nombres, ct.tra_apellidos,ct.tra_correo,ct.tra_celular, DATE_FORMAT(ct.tra_fecha_registro, '%d/%m/%Y') as tra_fecha_registro from convocatoria_tutor ct 
    WHERE ct.tra_cedula LIKE '%' :id '%' or ct.tra_nombres LIKE '%' :id '%' or ct.tra_apellidos LIKE '%' :id '%' or ct.tra_correo LIKE '%' :id '%' 
    or ct.tra_ciudad LIKE '%' :id '%' or ct.tra_titulo_tercer LIKE '%' :id '%' or ct.tra_titulo_cuarto LIKE '%' :id '%'";
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);
       $dbc->bind(":id",$filtros->fid);
      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
            $item = new stdClass();
            $item->id = ($row['tra_id']);
               $item->identificacion = ($row['tra_cedula']);
               $item->apellidos = ($row['tra_apellidos']);
               $item->nombres = ($row['tra_nombres']); 
               $item->celular = ($row['tra_celular']);
               $item->correo = ($row['tra_correo']); 
               $item->tut_fecha_registro = ($row['tra_fecha_registro']); 
            $result[] = $item;
        }
        $this->estado = new Exception_Object(1,'');
           $this->estado->setLastID(1);

      }else{
        $item = new stdClass();
        $item->id = 0; 
        $item->identificacion = 'NO HAY REGISTROS'; 
        $item->apellidos = 'NO HAY REGISTROS'; 
        $item->nombres = 'NO HAY REGISTROS';  
        $item->telefono = 'NO HAY REGISTROS'; 
        $item->correo = 'NO HAY REGISTROS';              
        $item->tut_fecha_registro = 'NO HAY REGISTROS';
        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
            
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}

//////////////SELECCIONAR POR ID////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
public function buscarpostulantesIdTema($filtros){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = 'SELECT ct.tra_id,tt.tutem_codigo,DATE_FORMAT(tt.tutem_fecha_registro, "%d/%m/%Y") as tutem_fecha_registro,ct.tra_cedula,ct.tra_nombres,
    ct.tra_apellidos,ct.tra_fecha_nacimiento,ct.tra_celular,ct.tra_correo,ct.tra_adjunto,tt.tutem_estado from tutor_tematicas tt, convocatoria_tutor ct where tt.tem_codigo=:idTema and ct.tra_cedula=tt.tra_cedula;';
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);
       $dbc->bind(":idTema",$filtros->fidTema); 
      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
            $item = new stdClass();
            $item->id = ($row['tra_id']);
            $item->id_tutem_codigo = ($row['tutem_codigo']);
            $item->tut_fecha_registro = ($row['tutem_fecha_registro']);
               $item->identificacion = ($row['tra_cedula']);
               $item->apellidos = ($row['tra_apellidos']);
               $item->nombres = ($row['tra_nombres']); 
               $item->celular = ($row['tra_celular']);
               $item->correo = ($row['tra_correo']); 
               $item->tra_fecha_nacimiento = ($row['tra_fecha_nacimiento']); 
               $item->adjunto = ($row['tra_adjunto']); 
               $item->tut_estado = ($row['tutem_estado']);
            $result[] = $item;
        }
        $this->estado = new Exception_Object(1,'');
           $this->estado->setLastID(1);

      }else{
        $item = new stdClass();
        $item->id = 0; 
        $item->id_tutem_codigo = 'NO HAY REGISTROS';
        $item->tut_fecha_registro = 'NO HAY REGISTROS'; 
        $item->identificacion = 'NO HAY REGISTROS'; 
        $item->apellidos = 'NO HAY REGISTROS'; 
        $item->nombres = 'NO HAY REGISTROS';  
        $item->celular = 'NO HAY REGISTROS'; 
        $item->correo = 'NO HAY REGISTROS';
        $item->tra_fecha_nacimiento = 'NO HAY REGISTROS';  
        $item->adjunto = 'NO HAY REGISTROS';  
        $item->tut_estado = 'NO HAY REGISTROS';           
        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
            
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}

    //////////////SELECCIONAR POR ID////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    public function verpostulantesIdTema($filtros){

      try {
    
         // $utilscod = new ClsDEaDVUtilFx();
    
        
        $result = array();
        $dataa = new stdClass();
        $dataa->n = 'No registrado';
    
        $get_Dataa = 'SELECT tt.tutem_codigo,tt.tutem_fecha_registro,ct.tra_cedula,ct.tra_nombres,
        ct.tra_apellidos,ct.tra_fecha_nacimiento,ct.tra_celular,ct.tra_correo,ct.tra_adjunto,tt.tutem_estado,tt.tutem_recalifica from tutor_tematicas tt, convocatoria_tutor ct where tt.tem_codigo=:idTema and ct.tra_id=tt.tutem_traid_postulante and ct.tra_cedula=tt.tra_cedula;';
        
        $dbc = $this->getInitDatabase(); //new Database();        
    
        if($dbc->getEstado()->codigo == 0  )
        {
    
          $dbc->query($get_Dataa);
           $dbc->bind(":idTema",$filtros->fidTema); 
          $dbc->execute();         
    
          $tabla = $dbc->getTabla();
    
            if ($dbc->rowCount()>0) {
    
            foreach ($tabla as $row) {
                $item = new stdClass();
                $item->id = ($row['tutem_codigo']);
                $item->tut_fecha_registro = ($row['tutem_fecha_registro']);
                   $item->identificacion = ($row['tra_cedula']);
                   $item->apellidos = ($row['tra_apellidos']);
                   $item->nombres = ($row['tra_nombres']); 
                   $item->celular = ($row['tra_celular']);
                   $item->correo = ($row['tra_correo']); 
                   $item->tra_fecha_nacimiento = ($row['tra_fecha_nacimiento']); 
                   $item->adjunto = ($row['tra_adjunto']); 
                   $item->tut_estado = ($row['tutem_estado']);
                   $item->tut_recalifica = ($row['tutem_recalifica']);
                $result[] = $item;
            }
            $this->estado = new Exception_Object(1,'');
               $this->estado->setLastID(1);
    
          }else{
            $item = new stdClass();
            $item->id = 0; 
            $item->tut_fecha_registro = 'NO HAY REGISTROS'; 
            $item->identificacion = 'NO HAY REGISTROS'; 
            $item->apellidos = 'NO HAY REGISTROS'; 
            $item->nombres = 'NO HAY REGISTROS';  
            $item->celular = 'NO HAY REGISTROS'; 
            $item->correo = 'NO HAY REGISTROS';
            $item->tra_fecha_nacimiento = 'NO HAY REGISTROS';  
            $item->adjunto = 'NO HAY REGISTROS';  
            $item->tut_estado = 'NO HAY REGISTROS'; 
            $item->tut_recalifica = 'NO HAY REGISTROS';         
            $result[] = $item;
            $this->estado = new Exception_Object(-1,'');
               $this->estado->setLastID(-1);
          }             
        
        }else{
            $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
            $this->estado->setLastID(-2);
        }
    
    try{
    $dbc->closeAll();
    }catch(Exception $e){
    }
    
        } catch (Exception $e) {
    var_dump($e);
           $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
           $this->estado->setLastID(-3);
        }
    
        $resultados = new stdClass();
        $resultados->data =  new stdClass();
    
        $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
        $resultados->data->message = $this->estado->getMessage();
        $resultados->data->estado = $this->estado->getCode();
        $resultados->data->item = $result;
                
        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 
    }

    //////////////SELECCIONAR POR ID y docente////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    public function verpostulantesIdTemaSiNoDoc($filtros){

      try {
    
         // $utilscod = new ClsDEaDVUtilFx();
    
        
        $result = array();
        $dataa = new stdClass();
        $dataa->n = 'No registrado';
    
        $get_Dataa = 'SELECT tt.tutem_codigo,tt.tutem_fecha_registro,ct.tra_cedula,ct.tra_nombres,
        ct.tra_apellidos,ct.tra_fecha_nacimiento,ct.tra_celular,ct.tra_correo,ct.tra_adjunto,tt.tutem_estado,tt.tutem_recalifica from tutor_tematicas tt, convocatoria_tutor ct 
        where tt.tem_codigo=:idTema and ct.tra_id=tt.tutem_traid_postulante and ct.tra_cedula=tt.tra_cedula and ct.tra_docente=:fsino GROUP BY ct.tra_cedula;';
        
        $dbc = $this->getInitDatabase(); //new Database();        
    
        if($dbc->getEstado()->codigo == 0  )
        {
    
          $dbc->query($get_Dataa);
           $dbc->bind(":idTema",$filtros->fidTema); 
           $dbc->bind(":fsino",$filtros->fsinoDoc); 
          $dbc->execute();         
    
          $tabla = $dbc->getTabla();
    
            if ($dbc->rowCount()>0) {
    
            foreach ($tabla as $row) {
                $item = new stdClass();
                $item->id = ($row['tutem_codigo']);
                $item->tut_fecha_registro = ($row['tutem_fecha_registro']);
                   $item->identificacion = ($row['tra_cedula']);
                   $item->apellidos = ($row['tra_apellidos']);
                   $item->nombres = ($row['tra_nombres']); 
                   $item->celular = ($row['tra_celular']);
                   $item->correo = ($row['tra_correo']); 
                   $item->tra_fecha_nacimiento = ($row['tra_fecha_nacimiento']); 
                   $item->adjunto = ($row['tra_adjunto']); 
                   $item->tut_estado = ($row['tutem_estado']);
                   $item->tut_recalifica = ($row['tutem_recalifica']);
                $result[] = $item;
            }
            $this->estado = new Exception_Object(1,'');
               $this->estado->setLastID(1);
    
          }else{
            $item = new stdClass();
            $item->id = 0; 
            $item->tut_fecha_registro = 'NO HAY REGISTROS'; 
            $item->identificacion = 'NO HAY REGISTROS'; 
            $item->apellidos = 'NO HAY REGISTROS'; 
            $item->nombres = 'NO HAY REGISTROS';  
            $item->celular = 'NO HAY REGISTROS'; 
            $item->correo = 'NO HAY REGISTROS';
            $item->tra_fecha_nacimiento = 'NO HAY REGISTROS';    
            $item->adjunto = 'NO HAY REGISTROS'; 
            $item->tut_estado = 'NO HAY REGISTROS'; 
            $item->tut_recalifica = 'NO HAY REGISTROS';           
            $result[] = $item;
            $this->estado = new Exception_Object(-1,'');
               $this->estado->setLastID(-1);
          }             
        
        }else{
            $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
            $this->estado->setLastID(-2);
        }
    
    try{
    $dbc->closeAll();
    }catch(Exception $e){
    }
    
        } catch (Exception $e) {
    var_dump($e);
           $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
           $this->estado->setLastID(-3);
        }
    
        $resultados = new stdClass();
        $resultados->data =  new stdClass();
    
        $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
        $resultados->data->message = $this->estado->getMessage();
        $resultados->data->estado = $this->estado->getCode();
        $resultados->data->item = $result;
                
        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 
    }

  //////////////SELECCIONAR POR ID y docente////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  public function verpostulantesIdTemaSiNoExp($filtros){

    try {
  
       // $utilscod = new ClsDEaDVUtilFx();
  
      
      $result = array();
      $dataa = new stdClass();
      $dataa->n = 'No registrado';
  
      $get_Dataa = 'SELECT tt.tutem_codigo,tt.tutem_fecha_registro,ct.tra_cedula,ct.tra_nombres,
      ct.tra_apellidos,ct.tra_fecha_nacimiento,ct.tra_celular,ct.tra_correo,ct.tra_adjunto,tt.tutem_estado,tt.tutem_recalifica from tutor_tematicas tt, convocatoria_tutor ct 
      where tt.tem_codigo=:idTema and ct.tra_id=tt.tutem_traid_postulante and ct.tra_cedula=tt.tra_cedula and ct.tra_experiencia_capacitacion=:fsinoExp GROUP BY ct.tra_cedula;';
      
      $dbc = $this->getInitDatabase(); //new Database();        
  
      if($dbc->getEstado()->codigo == 0  )
      {
  
        $dbc->query($get_Dataa);
         $dbc->bind(":idTema",$filtros->fidTema); 
         $dbc->bind(":fsinoExp",$filtros->fsinoExp); 
        $dbc->execute();         
  
        $tabla = $dbc->getTabla();
  
          if ($dbc->rowCount()>0) {
  
          foreach ($tabla as $row) {
              $item = new stdClass();
              $item->id = ($row['tutem_codigo']);
              $item->tut_fecha_registro = ($row['tutem_fecha_registro']);
                 $item->identificacion = ($row['tra_cedula']);
                 $item->apellidos = ($row['tra_apellidos']);
                 $item->nombres = ($row['tra_nombres']); 
                 $item->celular = ($row['tra_celular']);
                 $item->correo = ($row['tra_correo']); 
                 $item->tra_fecha_nacimiento = ($row['tra_fecha_nacimiento']); 
                 $item->adjunto = ($row['tra_adjunto']); 
                 $item->tut_estado = ($row['tutem_estado']);
                 $item->tut_recalifica = ($row['tutem_recalifica']);
              $result[] = $item;
          }
          $this->estado = new Exception_Object(1,'');
             $this->estado->setLastID(1);
  
        }else{
          $item = new stdClass();
          $item->id = 0; 
          $item->tut_fecha_registro = 'NO HAY REGISTROS'; 
          $item->identificacion = 'NO HAY REGISTROS'; 
          $item->apellidos = 'NO HAY REGISTROS'; 
          $item->nombres = 'NO HAY REGISTROS';  
          $item->celular = 'NO HAY REGISTROS'; 
          $item->correo = 'NO HAY REGISTROS';
          $item->tra_fecha_nacimiento = 'NO HAY REGISTROS'; 
          $item->adjunto = 'NO HAY REGISTROS';    
          $item->tut_estado = 'NO HAY REGISTROS';
          $item->tut_recalifica = 'NO HAY REGISTROS';            
          $result[] = $item;
          $this->estado = new Exception_Object(-1,'');
             $this->estado->setLastID(-1);
        }             
      
      }else{
          $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
          $this->estado->setLastID(-2);
      }
  
  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }
  
      } catch (Exception $e) {
  var_dump($e);
         $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
         $this->estado->setLastID(-3);
      }
  
      $resultados = new stdClass();
      $resultados->data =  new stdClass();
  
      $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
      $resultados->data->message = $this->estado->getMessage();
      $resultados->data->estado = $this->estado->getCode();
      $resultados->data->item = $result;
              
      try {
        if ($this->isHTML == true) {
          header('Content-type: application/json');
          echo json_encode($resultados);
        }else{
          return $resultados;
        }
      } catch (Exception $e) {
        if ($this->isHTML == true) {
          header('Content-type: application/json');
         // echo json_encode($e);
        }else{
          return $e;
        }          
      } 
  }

  //////////////SELECCIONAR POR ID y docente y experiencia////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  public function verpostulantesIdTemaSiNoExpDoc($filtros){

    try {
  
       // $utilscod = new ClsDEaDVUtilFx();
  
      
      $result = array();
      $dataa = new stdClass();
      $dataa->n = 'No registrado';
  
      $get_Dataa = 'SELECT tt.tutem_codigo,tt.tutem_fecha_registro,ct.tra_cedula,ct.tra_nombres,
      ct.tra_apellidos,ct.tra_fecha_nacimiento,ct.tra_celular,ct.tra_correo,ct.tra_adjunto,tt.tutem_estado,tt.tutem_recalifica from tutor_tematicas tt, convocatoria_tutor ct 
      where tt.tem_codigo=:idTema and ct.tra_id=tt.tutem_traid_postulante and ct.tra_cedula=tt.tra_cedula and ct.tra_docente=:fsino and ct.tra_experiencia_capacitacion=:fsinoExp GROUP BY ct.tra_cedula;';
      
      $dbc = $this->getInitDatabase(); //new Database();        
  
      if($dbc->getEstado()->codigo == 0  )
      {
  
        $dbc->query($get_Dataa);
         $dbc->bind(":idTema",$filtros->fidTema); 
         $dbc->bind(":fsino",$filtros->fsinoDoc); 
         $dbc->bind(":fsinoExp",$filtros->fsinoExp); 
        $dbc->execute();         
  
        $tabla = $dbc->getTabla();
  
          if ($dbc->rowCount()>0) {
  
          foreach ($tabla as $row) {
              $item = new stdClass();
              $item->id = ($row['tutem_codigo']);
              $item->tut_fecha_registro = ($row['tutem_fecha_registro']);
                 $item->identificacion = ($row['tra_cedula']);
                 $item->apellidos = ($row['tra_apellidos']);
                 $item->nombres = ($row['tra_nombres']); 
                 $item->celular = ($row['tra_celular']);
                 $item->correo = ($row['tra_correo']); 
                 $item->tra_fecha_nacimiento = ($row['tra_fecha_nacimiento']);
                 $item->adjunto = ($row['tra_adjunto']); 
                 $item->tut_estado = ($row['tutem_estado']);
                 $item->tut_recalifica = ($row['tutem_recalifica']);
              $result[] = $item;
          }
          $this->estado = new Exception_Object(1,'');
             $this->estado->setLastID(1);
  
        }else{
          $item = new stdClass();
          $item->id = 0; 
          $item->tut_fecha_registro = 'NO HAY REGISTROS'; 
          $item->identificacion = 'NO HAY REGISTROS'; 
          $item->apellidos = 'NO HAY REGISTROS'; 
          $item->nombres = 'NO HAY REGISTROS';  
          $item->celular = 'NO HAY REGISTROS'; 
          $item->correo = 'NO HAY REGISTROS';
          $item->tra_fecha_nacimiento = 'NO HAY REGISTROS';  
          $item->adjunto = 'NO HAY REGISTROS';   
          $item->tut_estado = 'NO HAY REGISTROS';
          $item->tut_recalifica = 'NO HAY REGISTROS';            
          $result[] = $item;
          $this->estado = new Exception_Object(-1,'');
             $this->estado->setLastID(-1);
        }             
      
      }else{
          $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
          $this->estado->setLastID(-2);
      }
  
  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }
  
      } catch (Exception $e) {
  var_dump($e);
         $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
         $this->estado->setLastID(-3);
      }
  
      $resultados = new stdClass();
      $resultados->data =  new stdClass();
  
      $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
      $resultados->data->message = $this->estado->getMessage();
      $resultados->data->estado = $this->estado->getCode();
      $resultados->data->item = $result;
              
      try {
        if ($this->isHTML == true) {
          header('Content-type: application/json');
          echo json_encode($resultados);
        }else{
          return $resultados;
        }
      } catch (Exception $e) {
        if ($this->isHTML == true) {
          header('Content-type: application/json');
         // echo json_encode($e);
        }else{
          return $e;
        }          
      } 
  }
  

    //////////////SELECCIONAR POR ID////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
public function getUsuariosCedula($filtros){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = 'SELECT
    USUARIO_ID,USUARIO_TIPO_DOCUMENTO,USUARIO_IDENTIFICACION,USUARIO_NOMBRES,
    USUARIO_APELLIDOS,USUARIO_CORREO,USUARIO_TELEFONO,USUARIO_NOMBRE_USUARIO,CAST( AES_DECRYPT(USUARIO_CONTRASENIA,:palabrasecreta) AS CHAR(255))  as USUARIO_CONTRASENIA,USUARIO_ESTADO
   FROM convocatoria_usuarios WHERE USUARIO_IDENTIFICACION=:id;';
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);
       $dbc->bind(":id",$filtros->fid);
       $dbc->bind(":palabrasecreta",$filtros->fxpalabrasecreta); 
      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
            $item = new stdClass();
            $item->id = ($row['USUARIO_ID']);
            $item->tipo_identificacion = ($row['USUARIO_TIPO_DOCUMENTO']);
               $item->identificacion = ($row['USUARIO_IDENTIFICACION']);
               $item->apellidos = ($row['USUARIO_NOMBRES']);
               $item->nombres = ($row['USUARIO_APELLIDOS']); 
               $item->telefono = ($row['USUARIO_TELEFONO']);
               $item->correo = ($row['USUARIO_CORREO']); 
               $item->nombre_usu = ($row['USUARIO_NOMBRE_USUARIO']); 
               $item->contrasenia_usu = ($row['USUARIO_CONTRASENIA']);
               $item->estado_usu = ($row['USUARIO_ESTADO']);
            $result[] = $item;
        }
        $this->estado = new Exception_Object(1,'');
           $this->estado->setLastID(1);

      }else{
        $item = new stdClass();
        $item->id = 0; 
        $item->tipo_identificacion = 'NO HAY REGISTROS'; 
        $item->identificacion = 'NO HAY REGISTROS'; 
        $item->apellidos = 'NO HAY REGISTROS'; 
        $item->nombres = 'NO HAY REGISTROS';  
        $item->telefono = 'NO HAY REGISTROS'; 
        $item->correo = 'NO HAY REGISTROS';
        $item->nombre_usu = 'NO HAY REGISTROS';  
        $item->contrasenia_usu = 'NO HAY REGISTROS'; 
        $item->estado_usu = 'NO HAY REGISTROS';              
        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
            
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}
   //////////////SELECCIONAR POR ID////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
public function getverpostulantescedulaCodigo($filtros){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "SELECT ct.tra_cedula,CONCAT(ct.tra_nombres,' ',ct.tra_apellidos) as tra_nombres ,ct.tra_fecha_nacimiento,ct.tra_celular,ct.tra_correo,ct.tra_adjunto,tt.tutem_traid_postulante from tutor_tematicas tt, convocatoria_tutor ct 
    where ct.tra_cedula=tt.tra_cedula and tt.tutem_codigo=:id and tt.tra_cedula=:cedula";
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);
       $dbc->bind(":id",$filtros->fid);
       $dbc->bind(":cedula",$filtros->fxcedula); 
      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
            $item = new stdClass();
               $item->identificacion = ($row['tra_cedula']);
               $item->nombres = ($row['tra_nombres']); 
               $item->celular = ($row['tra_celular']);
               $item->correo = ($row['tra_correo']); 
               $item->adjunto = ($row['tra_adjunto']);
               $item->tutem_traid = ($row['tutem_traid_postulante']);
            $result[] = $item;
        }
        $this->estado = new Exception_Object(1,'');
           $this->estado->setLastID(1);

      }else{
        $item = new stdClass();

        $item->identificacion = 'NO HAY REGISTROS'; 
        $item->nombres = 'NO HAY REGISTROS';  
        $item->celular = 'NO HAY REGISTROS'; 
        $item->correo = 'NO HAY REGISTROS'; 
        $item->adjunto = 'NO HAY REGISTROS';  
        $item->tutem_traid = 'NO HAY REGISTROS';            
        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
            
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}


   //////////////SELECCIONAR POR ID////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
   public function getNotapostulantescedulaCodigo($filtros){

    try {
  
       // $utilscod = new ClsDEaDVUtilFx();
  
      
      $result = array();
      $dataa = new stdClass();
      $dataa->n = 'No registrado';
  
      $get_Dataa ="SELECT ct.tra_cedula,CONCAT(ct.tra_nombres,' ',ct.tra_apellidos) as tra_nombres ,ct.tra_fecha_nacimiento,ct.tra_celular,
      ct.tra_correo,ctc.cal_tit_area,ctc.cal_tit_observacion,ctc.cal_exp_instructor,ctc.cal_exp_inst_observacion,ctc.cal_exp_plataformas,
      ctc.cal_exp_platf_observacion,ctc.cal_exp_laboral,ctc.cal_exp_lab_observacion,ctc.cal_act_area,ctc.cal_act_area_observacion,
      ctc.cal_tutem_fecha_registro,ctc.cal_carga_hora,ctc.cal_total_postulante,tt.tutem_traid_postulante,tt.tutem_nota_final from tutor_tematicas tt, convocatoria_tutor ct ,
      convocatoria_tutor_calificaciones ctc where ct.tra_cedula=tt.tra_cedula and tt.tutem_codigo=:id and ctc.cal_tutem_codigo=:id and tt.tra_cedula=:cedula";
      $dbc = $this->getInitDatabase(); //new Database();        
  
      if($dbc->getEstado()->codigo == 0  )
      {
  
        $dbc->query($get_Dataa);
         $dbc->bind(":id",$filtros->fid);
         $dbc->bind(":cedula",$filtros->fxcedula); 
        $dbc->execute();         
  
        $tabla = $dbc->getTabla();
  
          if ($dbc->rowCount()>0) {
  
          foreach ($tabla as $row) {
              $item = new stdClass();
                 $item->identificacion = ($row['tra_cedula']);
                 $item->nombres = ($row['tra_nombres']); 
                 $item->celular = ($row['tra_celular']);
                 $item->correo = ($row['tra_correo']); 
                 $item->cal_tit_area = ($row['cal_tit_area']);
                 $item->cal_tit_observacion = ($row['cal_tit_observacion']);
                 $item->cal_exp_instructor = ($row['cal_exp_instructor']);
                 $item->cal_exp_inst_observacion = ($row['cal_exp_inst_observacion']);
                 $item->cal_exp_plataformas = ($row['cal_exp_plataformas']);
                 $item->cal_exp_platf_observacion = ($row['cal_exp_platf_observacion']);
                 $item->cal_exp_laboral = ($row['cal_exp_laboral']);
                 $item->cal_exp_lab_observacion = ($row['cal_exp_lab_observacion']);
                 $item->cal_act_area = ($row['cal_act_area']);
                 $item->cal_act_area_observacion = ($row['cal_act_area_observacion']);
                 $item->cal_tutem_fecha_registro = ($row['cal_tutem_fecha_registro']);
                 $item->cal_carga_hora = ($row['cal_carga_hora']);
                 $item->cal_total_postulante = ($row['cal_total_postulante']);
                 $item->tutem_traid_postulante = ($row['tutem_traid_postulante']);
                 $item->tutem_nota_final = ($row['tutem_nota_final']);
              $result[] = $item;
          }
          $this->estado = new Exception_Object(1,'');
             $this->estado->setLastID(1);
  
        }else{
          $item = new stdClass();
  
          $item->identificacion = 'NO HAY REGISTROS'; 
          $item->nombres = 'NO HAY REGISTROS';  
          $item->celular = 'NO HAY REGISTROS'; 
          $item->correo = 'NO HAY REGISTROS'; 
          $item->cal_tit_area = 'NO HAY REGISTROS';  
          $item->cal_tit_observacion = 'NO HAY REGISTROS';
          $item->cal_exp_instructor = 'NO HAY REGISTROS';  
          $item->cal_exp_inst_observacion = 'NO HAY REGISTROS'; 
          $item->cal_exp_plataformas = 'NO HAY REGISTROS'; 
          $item->cal_exp_platf_observacion = 'NO HAY REGISTROS';  
          $item->cal_exp_laboral = 'NO HAY REGISTROS'; 
          $item->cal_exp_lab_observacion = 'NO HAY REGISTROS';  
          $item->cal_act_area = 'NO HAY REGISTROS'; 
          $item->cal_act_area_observacion = 'NO HAY REGISTROS'; 
          $item->cal_tutem_fecha_registro = 'NO HAY REGISTROS';  
          $item->cal_carga_hora = 'NO HAY REGISTROS'; 
          $item->cal_total_postulante = 'NO HAY REGISTROS';           
          $item->tutem_traid_postulante = 'NO HAY REGISTROS'; 
          $result[] = $item;
          $this->estado = new Exception_Object(-1,'');
             $this->estado->setLastID(-1);
        }             
      
      }else{
          $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
          $this->estado->setLastID(-2);
      }
  
  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }
  
      } catch (Exception $e) {
  var_dump($e);
         $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
         $this->estado->setLastID(-3);
      }
  
      $resultados = new stdClass();
      $resultados->data =  new stdClass();
  
      $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
      $resultados->data->message = $this->estado->getMessage();
      $resultados->data->estado = $this->estado->getCode();
      $resultados->data->item = $result;
              
      try {
        if ($this->isHTML == true) {
          header('Content-type: application/json');
          echo json_encode($resultados);
        }else{
          return $resultados;
        }
      } catch (Exception $e) {
        if ($this->isHTML == true) {
          header('Content-type: application/json');
         // echo json_encode($e);
        }else{
          return $e;
        }          
      } 
  }

   
//////////////SELECCIONAR POR ID////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
public function getUsuariosCorreo($filtros){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = 'SELECT
    USUARIO_ID,USUARIO_TIPO_DOCUMENTO,USUARIO_IDENTIFICACION,USUARIO_NOMBRES,
    USUARIO_APELLIDOS,USUARIO_CORREO,USUARIO_TELEFONO,USUARIO_NOMBRE_USUARIO,CAST( AES_DECRYPT(USUARIO_CONTRASENIA,:palabrasecreta) AS CHAR(255))  as USUARIO_CONTRASENIA,USUARIO_ESTADO
   FROM convocatoria_usuarios WHERE USUARIO_CORREO=:correo;';
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);
       $dbc->bind(":correo",$filtros->fid);
       $dbc->bind(":palabrasecreta",$filtros->fxpalabrasecreta); 
      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
            $item = new stdClass();
            $item->id = ($row['USUARIO_ID']);
            $item->tipo_identificacion = ($row['USUARIO_TIPO_DOCUMENTO']);
               $item->identificacion = ($row['USUARIO_IDENTIFICACION']);
               $item->apellidos = ($row['USUARIO_NOMBRES']);
               $item->nombres = ($row['USUARIO_APELLIDOS']); 
               $item->telefono = ($row['USUARIO_TELEFONO']);
               $item->correo = ($row['USUARIO_CORREO']); 
               $item->nombre_usu = ($row['USUARIO_NOMBRE_USUARIO']); 
               $item->contrasenia_usu = ($row['USUARIO_CONTRASENIA']);
               $item->estado_usu = ($row['USUARIO_ESTADO']);
            $result[] = $item;
        }
        $this->estado = new Exception_Object(1,'');
           $this->estado->setLastID(1);

      }else{
        $item = new stdClass();
        $item->id = 0; 
        $item->tipo_identificacion = 'NO HAY REGISTROS'; 
        $item->identificacion = 'NO HAY REGISTROS'; 
        $item->apellidos = 'NO HAY REGISTROS'; 
        $item->nombres = 'NO HAY REGISTROS';  
        $item->telefono = 'NO HAY REGISTROS'; 
        $item->correo = 'NO HAY REGISTROS';
        $item->nombre_usu = 'NO HAY REGISTROS';  
        $item->contrasenia_usu = 'NO HAY REGISTROS'; 
        $item->estado_usu = 'NO HAY REGISTROS';              
        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
            
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}

//////////////////INSERTAR CALIFICACION////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
   
public function insertCalificacion($filtros) {

  try
  {

   // $utilscod = new ClsDEaDVUtilFx();

         
   $result = array();
   $dataa = new stdClass();
   $dataa->n = 'No registrado';
   $recordsCount = 0;

   $get_Dataa = 'INSERT INTO convocatoria_tutor_calificaciones(cal_tutem_codigo,cal_tra_cedula,cal_tem_codigo,tutem_traid_postulante,cal_tit_area,cal_tit_observacion,
   cal_exp_instructor,cal_exp_inst_observacion,cal_exp_plataformas,cal_exp_platf_observacion,cal_exp_laboral,cal_exp_lab_observacion,
   cal_act_area,cal_act_area_observacion,cal_tutem_fecha_registro,cal_carga_hora,cal_total_postulante,cal_adic_observacion,cal_total) VALUES 
   (:cal_tutem_codigo,:cal_tra_cedula,:cal_tem_codigo,:tutem_traid_postulante,:cal_tit_area,:cal_tit_observacion
   ,:cal_exp_instructor,:cal_exp_inst_observacion,:cal_exp_plataformas,:cal_exp_platf_observacion,:cal_exp_laboral,:cal_exp_lab_observacion,
   :cal_act_area,:cal_act_area_observacion,:cal_tutem_fecha_registro,:cal_carga_hora,:cal_total_postulante,:cal_adic_observacion,:cal_total)';
   $dbc = $this->getInitDatabase();

   if ($dbc->getEstado()->codigo == 0) {

        $dbc->query($get_Dataa);
        $dbc->bind(":cal_tutem_codigo",$filtros->fxcal_tutem_codigo);
        $dbc->bind(":cal_tra_cedula",$filtros->fxcal_tra_cedula);
        $dbc->bind(":cal_tem_codigo",$filtros->fxcal_tem_codigo);
        $dbc->bind(":tutem_traid_postulante",$filtros->fxtutem_traid_postulante);
        $dbc->bind(":cal_tit_area",$filtros->fxcal_tit_area);
        $dbc->bind(":cal_tit_observacion",$filtros->fxcal_tit_observacion);
        $dbc->bind(":cal_exp_instructor",$filtros->fxcal_exp_instructor);
        $dbc->bind(":cal_exp_inst_observacion",$filtros->fxcal_exp_inst_observacion);
        $dbc->bind(":cal_exp_plataformas",$filtros->fxcal_exp_plataformas);
        $dbc->bind(":cal_exp_platf_observacion",$filtros->fxcal_exp_platf_observacion);
        $dbc->bind(":cal_exp_laboral",$filtros->fxcal_exp_laboral);
        $dbc->bind(":cal_exp_lab_observacion",$filtros->fxcal_exp_lab_observacion); 
        $dbc->bind(":cal_act_area",$filtros->fxcal_act_area);  
        $dbc->bind(":cal_act_area_observacion",$filtros->fxcal_act_area_observacion); 
        $dbc->bind(":cal_tutem_fecha_registro",$filtros->fxcal_tutem_fecha_registro);  
        $dbc->bind(":cal_carga_hora",$filtros->fxcal_carga_hora); 
        $dbc->bind(":cal_total_postulante",$filtros->fxcal_total_postulante);   
        $dbc->bind(":cal_adic_observacion",$filtros->fxcal_adic_observacion);
        $dbc->bind(":cal_total",$filtros->fxcal_total);     
        $dbc->execute();

          

    // $tabla = $dbc->getTabla();

     $recordsID = $dbc->lastId();

     if ($recordsID > 0) {

       $this->estado = new Exception_Object(10012, 'Se ha grabado correctamente el registro');
       $this->estado->setLastID($recordsID);
      } else {
       # code...
       $this->estado = new Exception_Object(10012, 'No fue posible guardar el registro');
       $this->estado->setLastID(-2);
      }

   } else {
    $this->estado = new Exception_Object(10012, 'No fue posible guardar el registro, vuelva a intentarlo mas tarde.');
    $this->estado->setLastID(-3);
   }

  } catch (Exception $e) {
   var_dump($e);
   $this->estado = new Exception_Object(60012002, 'ha ocurrido un error grave comuniquese con el admnistrador.');
   $this->estado->setLastID(-1);
  }

  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }

  $resultados = new stdClass();
  $resultados->data = new stdClass();

  $resultados->data->success = $this->estado->getLastID() <= -1 ? false : true;
  $resultados->data->message = $this->estado->getMessage();
  $resultados->data->estado = $this->estado->getCode();
  $resultados->data->item = $result;
  $resultados->data->rcount = $recordsCount;
   

        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 

 }

 //////////////////INSERTAR USUARIO////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
   
public function insertUsuario($filtros) {

  try
  {

   // $utilscod = new ClsDEaDVUtilFx();

         
   $result = array();
   $dataa = new stdClass();
   $dataa->n = 'No registrado';
   $recordsCount = 0;

   $get_Dataa = 'INSERT INTO convocatoria_usuarios(USUARIO_TIPO_DOCUMENTO,USUARIO_IDENTIFICACION,USUARIO_NOMBRES,
   USUARIO_APELLIDOS,USUARIO_CORREO,USUARIO_TELEFONO,USUARIO_GENERO,USUARIO_FECHA_NACIMIENTO,USUARIO_NOMBRE_USUARIO,USUARIO_CONTRASENIA,USUARIO_ESTADO,USUARIO_RESTABLECE,USUARIO_ROL) 
   VALUES(:usuario_tipo_documento,:usuario_identificacion,:usuario_nombres,:usuario_apellidos,:usuario_correo
   ,:usuario_telefono,:usuario_genero,:usuario_fecha_nacimiento,:usuario_nombre_usuario,AES_ENCRYPT(:usuario_contrasenia,:palabrasecreta),"1","0",:usuario_rol)';
   $dbc = $this->getInitDatabase();

   if ($dbc->getEstado()->codigo == 0) {

        $dbc->query($get_Dataa);
        $dbc->bind(":usuario_tipo_documento",$filtros->fxtipo_documento);
        $dbc->bind(":usuario_identificacion",$filtros->fxidentificacion);
        $dbc->bind(":usuario_nombres",$filtros->fxnombres);
        $dbc->bind(":usuario_apellidos",$filtros->fxapellidos);
        $dbc->bind(":usuario_correo",$filtros->fxcorreo);
        $dbc->bind(":usuario_telefono",$filtros->fxtelefono);
        $dbc->bind(":usuario_genero",$filtros->fxgenero);
        $dbc->bind(":usuario_fecha_nacimiento",$filtros->fxfecha_nacimiento);
        $dbc->bind(":usuario_nombre_usuario",$filtros->fxnombre_usuario);
        $dbc->bind(":usuario_contrasenia",$filtros->fxcontrasenia);
        $dbc->bind(":palabrasecreta",$filtros->fxpalabrasecreta); 
        $dbc->bind(":usuario_rol",$filtros->fxusuariorol);          
        $dbc->execute();

          

    // $tabla = $dbc->getTabla();

     $recordsID = $dbc->lastId();

     if ($recordsID > 0) {

       $this->estado = new Exception_Object(10012, 'Se ha grabado correctamente el registro');
       $this->estado->setLastID($recordsID);
      } else {
       # code...
       $this->estado = new Exception_Object(10012, 'No fue posible guardar el registro');
       $this->estado->setLastID(-2);
      }

   } else {
    $this->estado = new Exception_Object(10012, 'No fue posible guardar el registro, vuelva a intentarlo mas tarde.');
    $this->estado->setLastID(-3);
   }

  } catch (Exception $e) {
   var_dump($e);
   $this->estado = new Exception_Object(60012002, 'ha ocurrido un error grave comuniquese con el admnistrador.');
   $this->estado->setLastID(-1);
  }

  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }

  $resultados = new stdClass();
  $resultados->data = new stdClass();

  $resultados->data->success = $this->estado->getLastID() <= -1 ? false : true;
  $resultados->data->message = $this->estado->getMessage();
  $resultados->data->estado = $this->estado->getCode();
  $resultados->data->item = $result;
  $resultados->data->rcount = $recordsCount;
   

        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 

 }

 ///////////////////Seleccionar los roles//////////////////////////
public function getRoles(){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "SELECT ROL_ID, ROL_NOMBRE, ROL_ESTADO FROM convocatoria_roles order by ROL_NOMBRE asc";
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);

      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
            $item = new stdClass();
            $item->rolid = ($row['ROL_ID']);                              
             $item->rolnombre = ($row['ROL_NOMBRE']);
             $item->rolestado = ($row['ROL_ESTADO']);
            $result[] = $item;
        }
        $this->estado = new Exception_Object(1,'');
           $this->estado->setLastID(1);

      }else{
        $item = new stdClass();
              $item->rolid = 'NO HAY REGISTROS'; 
             $item->rolnombre = 'NO HAY REGISTROS'; 
             $item->rolestado = 'NO HAY REGISTROS'; 
        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
            
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}


 ///////Palabra secreta para enciptar y desencriptar

public function getPalabraSecreta(){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "SELECT INGRESO_DOMINIO,INGRESO_USUARIO,INGRESO_CLAVE,INGRESO_NOMBRE_PLATAFORMA FROM convocatoria_ingresos WHERE INGRESO_NOMBRE_PLATAFORMA='MAGIC_WORD'";
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);

      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
            $item = new stdClass();
                                            
             $item->plataforma = ($row['INGRESO_NOMBRE_PLATAFORMA']);
             $item->palabrasecreta = ($row['INGRESO_CLAVE']);
            $result[] = $item;
        }
        $this->estado = new Exception_Object(1,'');
           $this->estado->setLastID(1);

      }else{
        $item = new stdClass();
             $item->plataforma = 'NO HAY REGISTROS'; 
             $item->palabrasecreta = 'NO HAY REGISTROS'; 

        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
            
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}

public function getUsuariosLogin($filtros){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "SELECT
    USUARIO_ID,USUARIO_TIPO_DOCUMENTO,USUARIO_IDENTIFICACION,USUARIO_NOMBRES,
    USUARIO_APELLIDOS,USUARIO_CORREO,USUARIO_TELEFONO,USUARIO_NOMBRE_USUARIO,CAST( AES_DECRYPT(USUARIO_CONTRASENIA,:palabrasecreta) AS CHAR(255))  as USUARIO_CONTRASENIA,USUARIO_ESTADO,USUARIO_RESTABLECE,USUARIO_ROL
   FROM convocatoria_usuarios WHERE USUARIO_NOMBRE_USUARIO=:nombreUsuario and CAST( AES_DECRYPT(USUARIO_CONTRASENIA,:palabrasecreta) AS CHAR(255))=:passwordUsuario and USUARIO_ESTADO='1'";

    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);
       $dbc->bind(":nombreUsuario",$filtros->fnombreUsuario);
       $dbc->bind(":passwordUsuario",$filtros->fpasswordUsuario);
       $dbc->bind(":palabrasecreta",$filtros->fpalabrasecreta);
      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
            $item = new stdClass();
            
            $item->ide = ($row['USUARIO_ID']);
            $item->tipo_identificacion = ($row['USUARIO_TIPO_DOCUMENTO']);
            $item->identificacion = ($row['USUARIO_IDENTIFICACION']);
               $item->nombresUsuario = ($row['USUARIO_NOMBRE_USUARIO']); 
               $item->passwordUsuario = ($row['USUARIO_CONTRASENIA']);
               $item->apellidoUsuario = ($row['USUARIO_APELLIDOS']); 
               $item->nombreUsuario = ($row['USUARIO_NOMBRES']); 
               $item->restableceUsuario = ($row['USUARIO_RESTABLECE']);
               $item->rolusuario = ($row['USUARIO_ROL']);
               $result[] = $item;
        }
        $this->estado = new Exception_Object(1,'');
           $this->estado->setLastID(1);

      }else{
        $item = new stdClass();
        $item->ide = 'NO HAY REGISTROS'; 
        $item->tipo_identificacion = 'NO HAY REGISTROS'; 
        $item->identificacion = 'NO HAY REGISTROS'; 
        $item->nombresUsuario = 'NO HAY REGISTROS'; 
        $item->passwordUsuario = 'NO HAY REGISTROS';  
        $item->apellidoUsuario = 'NO HAY REGISTROS';  
        $item->nombreUsuario = 'NO HAY REGISTROS'; 
        $item->restableceUsuario = 'NO HAY REGISTROS';   
        $item->rolusuario = 'NO HAY REGISTROS';        
        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
            
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}


//////////////ENVIAR CORREO CODIGO////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
public function correoContrasenia($filtros){
  
  $result = array();
   // $resultados->data->correosv = $result2;
    require 'PHPMailer/Exception.php';
    require 'PHPMailer/PHPMailer.php';
    require 'PHPMailer/SMTP.php';
    $mail = new PHPMailer(true);
    $get_Dataa = "SELECT INGRESO_DOMINIO,INGRESO_USUARIO,INGRESO_CLAVE,INGRESO_NOMBRE_PLATAFORMA FROM convocatoria_ingresos WHERE INGRESO_NOMBRE_PLATAFORMA='Correo'";
    $dbc = $this->getInitDatabase(); //new Database();      
    $dbc->query($get_Dataa);
    
          $dbc->execute();
          $tabla = $dbc->getTabla();
          
          if ($dbc->rowCount()>0) {

            foreach ($tabla as $row) {
                $item = new stdClass();
                $item->dominio = ($row['INGRESO_DOMINIO']);
                $item->ingresousuario = ($row['INGRESO_USUARIO']);
                $item->ingresoclave = ($row['INGRESO_CLAVE']);
                $item->ingresoplataforma = ($row['INGRESO_NOMBRE_PLATAFORMA']);
               $result[] = $item;
            $this->estado = new Exception_Object(1,'');
            $this->estado->setLastID(1);
          
    try {
        //Server settings
        $mail->SMTPDebug = 0;                      //Enable verbose debug output
        $mail->isSMTP();                                            //Send using SMTP
        $mail->Host       = ($row['INGRESO_DOMINIO']);                     //Set the SMTP server to send through
        $mail->SMTPAuth   = true;                                   //Enable SMTP authentication
        $mail->Username   = ($row['INGRESO_USUARIO']);                     //SMTP username
        $mail->Password   = ($row['INGRESO_CLAVE']);                               //SMTP password
        $mail->SMTPSecure = 'tls';            //Enable implicit TLS encryption
        $mail->Port       = 587;                                    //TCP port to connect to; use 587 if you have set `SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS`
    
        //Recipients
        $mail->setFrom(($row['INGRESO_USUARIO']), 'Notificaciones DEADV');
        $mail->addAddress($filtros->fcorreo);
              
        //Content
        $url="http://posgrados.uta.edu.ec";
        $mail->isHTML(true);                                  //Set email format to HTML
        $mail->Subject = 'DEaDV - Olvido de credenciales';
        $mail->Body    = utf8_decode("<img src='https://deadv.uta.edu.ec/posgrados/formulario/assets/trabajaNOSOTROS.jpg' style='width: 100%; text-align: center !important;'/>
        <br>Estimado Postulante,<br><br> Reciba un cordial saludo, la <b>Dirección de Educación Continua,
         a Distancia y Virtual (DEaDV) de la Universidad Técnica de Ambato, </b>recibimos una solicitud para usar esta dirección de correo electrónico <b>".$filtros->fcorreo."</b> para la recuperación para su cuenta del <b>Sistema Trabaja con Nosotros.</b>
         <br>Ingresa el siguiente código para restablecer la contraseña:<br><h1 style='text-align:center;'> ".$filtros->fcodigo."</h1><br> 
          
          Deseándole siempre el mejor de los éxitos.<br><br>
          <b><i>Porque la educación continua debe ser de calidad...!!!<i></b><br>
          
          ");
        $mail->send();
    } catch (Exception $e) {
        echo "NO se ha enviado el correo: {$mail->ErrorInfo}";
    }
    $resultados = new stdClass();
        $resultados->data =  new stdClass();
    
        $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
        $resultados->data->message = $this->estado->getMessage();
        $resultados->data->estado = $this->estado->getCode();
        $resultados->data->item = $result;

    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}
}
}


//////////////ENVIAR CORREO CODIGO////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
public function correoCuenta($filtros){
  $result = array();
   // $resultados->data->correosv = $result2;
    require 'PHPMailer/Exception.php';
    require 'PHPMailer/PHPMailer.php';
    require 'PHPMailer/SMTP.php';
    $mail = new PHPMailer(true);
    $get_Dataa = "SELECT INGRESO_DOMINIO,INGRESO_USUARIO,INGRESO_CLAVE,INGRESO_NOMBRE_PLATAFORMA FROM convocatoria_ingresos WHERE INGRESO_NOMBRE_PLATAFORMA='Correo'";
    $dbc = $this->getInitDatabase(); //new Database();      
    $dbc->query($get_Dataa);
          $dbc->execute();
          $tabla = $dbc->getTabla();
          if ($dbc->rowCount()>0) {

            foreach ($tabla as $row) {
                $item = new stdClass();
                $item->dominio = ($row['INGRESO_DOMINIO']);
                $item->ingresousuario = ($row['INGRESO_USUARIO']);
                $item->ingresoclave = ($row['INGRESO_CLAVE']);
                $item->ingresoplataforma = ($row['INGRESO_NOMBRE_PLATAFORMA']);
               $result[] = $item;
            $this->estado = new Exception_Object(1,'');
            $this->estado->setLastID(1);
          
    try {
        //Server settings
        $mail->SMTPDebug = 0;                      //Enable verbose debug output
        $mail->isSMTP();                                            //Send using SMTP
        $mail->Host       = ($row['INGRESO_DOMINIO']);                     //Set the SMTP server to send through
        $mail->SMTPAuth   = true;                                   //Enable SMTP authentication
        $mail->Username   = ($row['INGRESO_USUARIO']);                     //SMTP username
        $mail->Password   = ($row['INGRESO_CLAVE']);                               //SMTP password
        $mail->SMTPSecure = 'tls';            //Enable implicit TLS encryption
        $mail->Port       = 587;                                    //TCP port to connect to; use 587 if you have set `SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS`
    
        //Recipients
        $mail->setFrom(($row['INGRESO_USUARIO']), 'Credenciales Sistema Trabaja con Nosotros');
        $mail->addAddress($filtros->fcorreo);
        //$emails=$resultados->data->correos=$result1;    //Add a recipient
        
        /*for($i = 0; $i < count($emails); $i++) {
          $mail->AddAddress($emails[$i]);
        }
        $mail->AddCC('educacionvirtual@uta.edu.ec');
        if($result2 !=[]){
          $mail->AddCC($correosv);
        }*/
        
        //Content
        $url="https://deadv.uta.edu.ec/apps/postulaciones/trabajaconnosotros/";
        $mail->isHTML(true);                                  //Set email format to HTML
        $mail->Subject = 'DEaDV - Credenciales Sistema Trabaja con Nosotros';
        $mail->Body    = utf8_decode("<img src='https://deadv.uta.edu.ec/posgrados/formulario/assets/trabajaNOSOTROS.jpg' style='width: 100%; text-align: center !important;'/>
        <br>Estimado Postulante,<br><br> Reciba un cordial saludo, la <b>Dirección de Educación Continua,
         a Distancia y Virtual (DEaDV) de la Universidad Técnica de Ambato, </b>recibimos una solicitud para usar esta dirección de correo electrónico <b>".$filtros->fcorreo."</b> para la recuperación para su cuenta del <b>Sistema Trabaja con Nosotros.</b>
         <br><br>Su contraseña de acceso temporal, una vez ingresado debera cambiar su contraseña:<br> 
          
          <b>Contraseña: </b>".$filtros->fcontraseña."<br>
          <b><i>Porque la educación continua debe ser de calidad...!!!<i></b><br>
          
          ");
        $mail->send();
    } catch (Exception $e) {
        echo "NO se ha enviado el correo: {$mail->ErrorInfo}";
    }
    $resultados = new stdClass();
        $resultados->data =  new stdClass();
    
        $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
        $resultados->data->message = $this->estado->getMessage();
        $resultados->data->estado = $this->estado->getCode();
        $resultados->data->item = $result;

    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}
}
}


//////////////ENVIAR CORREO CODIGO////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
public function correoCuentaRecuperada($filtros){
  $result = array();
   // $resultados->data->correosv = $result2;
    require 'PHPMailer/Exception.php';
    require 'PHPMailer/PHPMailer.php';
    require 'PHPMailer/SMTP.php';
    $mail = new PHPMailer(true);
    $get_Dataa = "SELECT INGRESO_DOMINIO,INGRESO_USUARIO,INGRESO_CLAVE,INGRESO_NOMBRE_PLATAFORMA FROM convocatoria_ingresos WHERE INGRESO_NOMBRE_PLATAFORMA='Correo'";
    $dbc = $this->getInitDatabase(); //new Database();      
    $dbc->query($get_Dataa);
          $dbc->execute();
          $tabla = $dbc->getTabla();
          if ($dbc->rowCount()>0) {

            foreach ($tabla as $row) {
                $item = new stdClass();
                $item->dominio = ($row['INGRESO_DOMINIO']);
                $item->ingresousuario = ($row['INGRESO_USUARIO']);
                $item->ingresoclave = ($row['INGRESO_CLAVE']);
                $item->ingresoplataforma = ($row['INGRESO_NOMBRE_PLATAFORMA']);
               $result[] = $item;
            $this->estado = new Exception_Object(1,'');
            $this->estado->setLastID(1);
          
    try {
        //Server settings
        $mail->SMTPDebug = 0;                      //Enable verbose debug output
        $mail->isSMTP();                                            //Send using SMTP
        $mail->Host       = ($row['INGRESO_DOMINIO']);                     //Set the SMTP server to send through
        $mail->SMTPAuth   = true;                                   //Enable SMTP authentication
        $mail->Username   = ($row['INGRESO_USUARIO']);                     //SMTP username
        $mail->Password   = ($row['INGRESO_CLAVE']);                               //SMTP password
        $mail->SMTPSecure = 'tls';            //Enable implicit TLS encryption
        $mail->Port       = 587;                                    //TCP port to connect to; use 587 if you have set `SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS`
    
        //Recipients
        $mail->setFrom(($row['INGRESO_USUARIO']), 'Credenciales Sistema Trabaja con Nosotros');
        $mail->addAddress($filtros->fcorreo);
        //$emails=$resultados->data->correos=$result1;    //Add a recipient
        
        /*for($i = 0; $i < count($emails); $i++) {
          $mail->AddAddress($emails[$i]);
        }
        $mail->AddCC('educacionvirtual@uta.edu.ec');
        if($result2 !=[]){
          $mail->AddCC($correosv);
        }*/
        
        //Content
        $url="https://deadv.uta.edu.ec/apps/postulaciones/trabajaconnosotros/";
        $mail->isHTML(true);                                  //Set email format to HTML
        $mail->Subject = 'DEaDV - Credenciales Sistema Trabaja con Nosotros';
        $mail->Body    = utf8_decode("<img src='https://deadv.uta.edu.ec/posgrados/formulario/assets/trabajaNOSOTROS.jpg' style='width: 100%; text-align: center !important;'/>
        <br>Estimado Postulante,<br><br> Reciba un cordial saludo, la <b>Dirección de Educación Continua,
         a Distancia y Virtual (DEaDV) de la Universidad Técnica de Ambato, </b>la recuperación para su cuenta del <b>Sistema Trabaja con Nosotros</b> se ha realizado con éxito.
         <br><br>Sus credenciales de acceso:<br>          
         <b>Usuario: </b>".$filtros->fusuario."<br>
         <br>
          <b><i>Porque la educación continua debe ser de calidad...!!!<i></b><br>
          
          ");
        $mail->send();
    } catch (Exception $e) {
        echo "NO se ha enviado el correo: {$mail->ErrorInfo}";
    }
    $resultados = new stdClass();
        $resultados->data =  new stdClass();
    
        $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
        $resultados->data->message = $this->estado->getMessage();
        $resultados->data->estado = $this->estado->getCode();
        $resultados->data->item = $result;

    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}
}
}

//////////////ENVIAR CORREO CODIGO////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
public function correoCuentaNueva($filtros){
  $result = array();
   // $resultados->data->correosv = $result2;
    require 'PHPMailer/Exception.php';
    require 'PHPMailer/PHPMailer.php';
    require 'PHPMailer/SMTP.php';
    $mail = new PHPMailer(true);
    $get_Dataa = "SELECT INGRESO_DOMINIO,INGRESO_USUARIO,INGRESO_CLAVE,INGRESO_NOMBRE_PLATAFORMA FROM convocatoria_ingresos WHERE INGRESO_NOMBRE_PLATAFORMA='Correo'";
    $dbc = $this->getInitDatabase(); //new Database();      
    $dbc->query($get_Dataa);
          $dbc->execute();
          $tabla = $dbc->getTabla();
          if ($dbc->rowCount()>0) {

            foreach ($tabla as $row) {
                $item = new stdClass();
                $item->dominio = ($row['INGRESO_DOMINIO']);
                $item->ingresousuario = ($row['INGRESO_USUARIO']);
                $item->ingresoclave = ($row['INGRESO_CLAVE']);
                $item->ingresoplataforma = ($row['INGRESO_NOMBRE_PLATAFORMA']);
               $result[] = $item;
            $this->estado = new Exception_Object(1,'');
            $this->estado->setLastID(1);
          
    try {
        //Server settings
        $mail->SMTPDebug = 0;                      //Enable verbose debug output
        $mail->isSMTP();                                            //Send using SMTP
        $mail->Host       = ($row['INGRESO_DOMINIO']);                     //Set the SMTP server to send through
        $mail->SMTPAuth   = true;                                   //Enable SMTP authentication
        $mail->Username   = ($row['INGRESO_USUARIO']);                     //SMTP username
        $mail->Password   = ($row['INGRESO_CLAVE']);                               //SMTP password
        $mail->SMTPSecure = 'tls';            //Enable implicit TLS encryption
        $mail->Port       = 587;                                    //TCP port to connect to; use 587 if you have set `SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS`
    
        //Recipients
        $mail->setFrom(($row['INGRESO_USUARIO']), 'Credenciales Sistema Trabaja con Nosotros');
        $mail->addAddress($filtros->fcorreo);
        //$emails=$resultados->data->correos=$result1;    //Add a recipient
        
        /*for($i = 0; $i < count($emails); $i++) {
          $mail->AddAddress($emails[$i]);
        }
        $mail->AddCC('educacionvirtual@uta.edu.ec');
        if($result2 !=[]){
          $mail->AddCC($correosv);
        }*/
        
        //Content
        $url="https://deadv.uta.edu.ec/apps/postulaciones/trabajaconnosotros/";
        $mail->isHTML(true);                                  //Set email format to HTML
        $mail->Subject = 'DEaDV - Credenciales Sistema Trabaja con Nosotros';
        $mail->Body    = utf8_decode("<img src='https://deadv.uta.edu.ec/posgrados/formulario/assets/trabajaNOSOTROS.jpg' style='width: 100%; text-align: center !important;'/>
        <br>Estimado Postulante,<br><br> Reciba un cordial saludo, la <b>Dirección de Educación Continua,
         a Distancia y Virtual (DEaDV) de la Universidad Técnica de Ambato, </b>le informamos que su proceso de registro se realizó con éxito. <br>Recuerde el uso de la cuenta de usuario y contraseña entregada es de su responsabilidad en el <b>Sistema Trabaja con Nosotros.</b>
         <br><br>Su credencial de acceso:<br>        
         <b>Usuario: </b>".$filtros->fcorreo."<br>
          <br>
          <b><i>Porque la educación continua debe ser de calidad...!!!<i></b><br>
          
          ");
        $mail->send();
    } catch (Exception $e) {
        echo "NO se ha enviado el correo: {$mail->ErrorInfo}";
    }
    $resultados = new stdClass();
        $resultados->data =  new stdClass();
    
        $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
        $resultados->data->message = $this->estado->getMessage();
        $resultados->data->estado = $this->estado->getCode();
        $resultados->data->item = $result;

    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}
}
}

//////////////////ACTUALIZAR Contraseña y usuario_recupera////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
   
public function actualizarContrasenia($filtros) {
  try
  {

   // $utilscod = new ClsDEaDVUtilFx();

         
   $result = array();
   $dataa = new stdClass();
   $dataa->n = 'No registrado';
   $recordsCount = 0;


   $get_Dataa = "UPDATE
   convocatoria_usuarios
   SET
   USUARIO_CONTRASENIA=AES_ENCRYPT(:fxcontrasenia,:fxpalabraclave),
   USUARIO_RESTABLECE=:fxrestablece
   WHERE USUARIO_CORREO=:fxcorreo";


   $dbc = $this->getInitDatabase();

   if ($dbc->getEstado()->codigo == 0) {

        $dbc->query($get_Dataa);

        $dbc->bind(":fxcontrasenia",$filtros->fxcontrasenia);
        $dbc->bind(":fxpalabraclave",$filtros->fxpalabraclave);
        $dbc->bind(":fxrestablece",$filtros->fxrestablece);
        $dbc->bind(":fxcorreo",$filtros->fxcorreo);
        $dbc->execute();

    // $tabla = $dbc->getTabla();

     $recordsID = $dbc->lastId();

     if ($recordsID == 0) {

       $this->estado = new Exception_Object(10012, 'Se ha actualizado correctamente el registro');
       $this->estado->setLastID($recordsID);
      } else {
       # code...
       echo($recordsID);
       $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro');
       $this->estado->setLastID(-2);
      }

   } else {
    $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro, vuelva a intentarlo mas tarde.');
    $this->estado->setLastID(-3);
   }

  } catch (Exception $e) {
   var_dump($e);
   $this->estado = new Exception_Object(60012002, 'ha ocurrido un error grave comuniquese con el admnistrador.');
   $this->estado->setLastID(-1);
  }

  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }

  $resultados = new stdClass();
  $resultados->data = new stdClass();

  $resultados->data->success = $this->estado->getLastID() <= -1 ? false : true;
  $resultados->data->message = $this->estado->getMessage();
  $resultados->data->estado = $this->estado->getCode();
  $resultados->data->item = $result;
  $resultados->data->rcount = $recordsCount;
   

        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 

 }

 //////////////////ACTUALIZAR NOTIFICADO////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
   
public function actualizarnotificado($filtros) {
  try
  {

   // $utilscod = new ClsDEaDVUtilFx();

         
   $result = array();
   $dataa = new stdClass();
   $dataa->n = 'No registrado';
   $recordsCount = 0;

   $get_Dataa = "UPDATE tutor_tematicas 
   SET tutem_notificado=:estado, 
   tutem_fechanotificado=:fecha_notifica 
   WHERE tem_codigo=:idtema and tutem_notificado IS NULL";
   
  
   $dbc = $this->getInitDatabase();

   if ($dbc->getEstado()->codigo == 0) {

        $dbc->query($get_Dataa);

            $dbc->bind(":estado",$filtros->festado);
            $dbc->bind(":fecha_notifica",$filtros->ffechanotifica);
            $dbc->bind(":idtema",$filtros->fid);
        $dbc->execute();

    // $tabla = $dbc->getTabla();

     $recordsID = $dbc->lastId();

     if ($recordsID == 0) {

       $this->estado = new Exception_Object(10012, 'Se ha actualizado correctamente el registro');
       $this->estado->setLastID($recordsID);
      } else {
       # code...
       echo($recordsID);
       $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro');
       $this->estado->setLastID(-2);
      }

   } else {
    $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro, vuelva a intentarlo mas tarde.');
    $this->estado->setLastID(-3);
   }

  } catch (Exception $e) {
   var_dump($e);
   $this->estado = new Exception_Object(60012002, 'ha ocurrido un error grave comuniquese con el admnistrador.');
   $this->estado->setLastID(-1);
  }

  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }

  $resultados = new stdClass();
  $resultados->data = new stdClass();

  $resultados->data->success = $this->estado->getLastID() <= -1 ? false : true;
  $resultados->data->message = $this->estado->getMessage();
  $resultados->data->estado = $this->estado->getCode();
  $resultados->data->item = $result;
  $resultados->data->rcount = $recordsCount;
   

        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 

 }



 //////////////////ACTUALIZAR NOTIFICADO////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
   
public function actualizarobservacion($filtros) {
  try
  {

   // $utilscod = new ClsDEaDVUtilFx();

         
   $result = array();
   $dataa = new stdClass();
   $dataa->n = 'No registrado';
   $recordsCount = 0;

   $get_Dataa = "UPDATE tematicas_convocatoria 
   SET tem_observacion=:tem_observacion,
   tem_cargahoraria=:tem_cargahoraria,
   tutem_fechaelabora=:tutem_fechaelabora 
   WHERE tem_codigo=:idtema";
   
  
   $dbc = $this->getInitDatabase();

   if ($dbc->getEstado()->codigo == 0) {

        $dbc->query($get_Dataa);
            $dbc->bind(":tem_observacion",$filtros->ftem_observacion);
            $dbc->bind(":tem_cargahoraria",$filtros->ftem_cargahoraria);
            $dbc->bind(":tutem_fechaelabora",$filtros->ftutem_fechaelabora);
            $dbc->bind(":idtema",$filtros->fid);
        $dbc->execute();

    // $tabla = $dbc->getTabla();

     $recordsID = $dbc->lastId();

     if ($recordsID == 0) {

       $this->estado = new Exception_Object(10012, 'Se ha actualizado correctamente el registro');
       $this->estado->setLastID($recordsID);
      } else {
       # code...
       echo($recordsID);
       $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro');
       $this->estado->setLastID(-2);
      }

   } else {
    $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro, vuelva a intentarlo mas tarde.');
    $this->estado->setLastID(-3);
   }

  } catch (Exception $e) {
   var_dump($e);
   $this->estado = new Exception_Object(60012002, 'ha ocurrido un error grave comuniquese con el admnistrador.');
   $this->estado->setLastID(-1);
  }

  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }

  $resultados = new stdClass();
  $resultados->data = new stdClass();

  $resultados->data->success = $this->estado->getLastID() <= -1 ? false : true;
  $resultados->data->message = $this->estado->getMessage();
  $resultados->data->estado = $this->estado->getCode();
  $resultados->data->item = $result;
  $resultados->data->rcount = $recordsCount;
   

        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 

 }


 //////////////////ACTUALIZAR NOTIFICADO////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
   
public function actualizarnotificadoterna($filtros) {
  try
  {

   // $utilscod = new ClsDEaDVUtilFx();

         
   $result = array();
   $dataa = new stdClass();
   $dataa->n = 'No registrado';
   $recordsCount = 0;

   $get_Dataa = "UPDATE tutor_tematicas 
   SET tutem_notificado_terna=:estado, 
   tutem_fechanotificado_terna=:fecha_notifica 
   WHERE tem_codigo=:idtema and tutem_traid_postulante=:traid_postulante and tutem_fechanotificado_terna IS NULL";
   
  
   $dbc = $this->getInitDatabase();

   if ($dbc->getEstado()->codigo == 0) {

        $dbc->query($get_Dataa);

            $dbc->bind(":estado",$filtros->festado);
            $dbc->bind(":fecha_notifica",$filtros->ffechanotifica);
            $dbc->bind(":idtema",$filtros->fid);
            $dbc->bind(":traid_postulante",$filtros->ftraid_postulante);
        $dbc->execute();

    // $tabla = $dbc->getTabla();

     $recordsID = $dbc->lastId();

     if ($recordsID == 0) {

       $this->estado = new Exception_Object(10012, 'Se ha actualizado correctamente el registro');
       $this->estado->setLastID($recordsID);
      } else {
       # code...
       echo($recordsID);
       $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro');
       $this->estado->setLastID(-2);
      }

   } else {
    $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro, vuelva a intentarlo mas tarde.');
    $this->estado->setLastID(-3);
   }

  } catch (Exception $e) {
   var_dump($e);
   $this->estado = new Exception_Object(60012002, 'ha ocurrido un error grave comuniquese con el admnistrador.');
   $this->estado->setLastID(-1);
  }

  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }

  $resultados = new stdClass();
  $resultados->data = new stdClass();

  $resultados->data->success = $this->estado->getLastID() <= -1 ? false : true;
  $resultados->data->message = $this->estado->getMessage();
  $resultados->data->estado = $this->estado->getCode();
  $resultados->data->item = $result;
  $resultados->data->rcount = $recordsCount;
   

        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 

 }


  //////////////////ACTUALIZAR NOTIFICADO GANADOR////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
   
public function actualizarnotificadoganador($filtros) {
  try
  {

   // $utilscod = new ClsDEaDVUtilFx();

         
   $result = array();
   $dataa = new stdClass();
   $dataa->n = 'No registrado';
   $recordsCount = 0;

   $get_Dataa = "UPDATE tutor_tematicas 
   SET tutem_notificado_finales=:estado, 
   tutem_fechanotificado_finales=:fecha_notifica 
   WHERE tem_codigo=:idtema and tutem_traid_postulante=:traid_postulante and tutem_fechanotificado_finales IS NULL";
   
  
   $dbc = $this->getInitDatabase();

   if ($dbc->getEstado()->codigo == 0) {

        $dbc->query($get_Dataa);

            $dbc->bind(":estado",$filtros->festado);
            $dbc->bind(":fecha_notifica",$filtros->ffechanotifica);
            $dbc->bind(":idtema",$filtros->fid);
            $dbc->bind(":traid_postulante",$filtros->ftraid_postulante);
        $dbc->execute();

    // $tabla = $dbc->getTabla();

     $recordsID = $dbc->lastId();

     if ($recordsID == 0) {

       $this->estado = new Exception_Object(10012, 'Se ha actualizado correctamente el registro');
       $this->estado->setLastID($recordsID);
      } else {
       # code...
       echo($recordsID);
       $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro');
       $this->estado->setLastID(-2);
      }

   } else {
    $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro, vuelva a intentarlo mas tarde.');
    $this->estado->setLastID(-3);
   }

  } catch (Exception $e) {
   var_dump($e);
   $this->estado = new Exception_Object(60012002, 'ha ocurrido un error grave comuniquese con el admnistrador.');
   $this->estado->setLastID(-1);
  }

  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }

  $resultados = new stdClass();
  $resultados->data = new stdClass();

  $resultados->data->success = $this->estado->getLastID() <= -1 ? false : true;
  $resultados->data->message = $this->estado->getMessage();
  $resultados->data->estado = $this->estado->getCode();
  $resultados->data->item = $result;
  $resultados->data->rcount = $recordsCount;
   

        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 

 }

 //////////////////ACTUALIZAR Estado califido////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
   
public function actualizarEstadoCalificado($filtros) {
  try
  {

   // $utilscod = new ClsDEaDVUtilFx();

         
   $result = array();
   $dataa = new stdClass();
   $dataa->n = 'No registrado';
   $recordsCount = 0;


   $get_Dataa = "UPDATE tutor_tematicas SET tutem_estado=:estado WHERE tutem_codigo=:idttutem	";

   $dbc = $this->getInitDatabase();

   if ($dbc->getEstado()->codigo == 0) {

        $dbc->query($get_Dataa);

        $dbc->bind(":idttutem",$filtros->fxidttutem);
        $dbc->bind(":estado",$filtros->fxestado);
        $dbc->execute();

    // $tabla = $dbc->getTabla();

     $recordsID = $dbc->lastId();

     if ($recordsID == 0) {

       $this->estado = new Exception_Object(10012, 'Se ha actualizado correctamente el registro');
       $this->estado->setLastID($recordsID);
      } else {
       # code...
       echo($recordsID);
       $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro');
       $this->estado->setLastID(-2);
      }

   } else {
    $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro, vuelva a intentarlo mas tarde.');
    $this->estado->setLastID(-3);
   }

  } catch (Exception $e) {
   var_dump($e);
   $this->estado = new Exception_Object(60012002, 'ha ocurrido un error grave comuniquese con el admnistrador.');
   $this->estado->setLastID(-1);
  }

  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }

  $resultados = new stdClass();
  $resultados->data = new stdClass();

  $resultados->data->success = $this->estado->getLastID() <= -1 ? false : true;
  $resultados->data->message = $this->estado->getMessage();
  $resultados->data->estado = $this->estado->getCode();
  $resultados->data->item = $result;
  $resultados->data->rcount = $recordsCount;
   

        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 

 }


 //////////////////ACTUALIZAR Estado califido////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
   
public function actualizarEstadoRecalificar($filtros) {
  try
  {

   // $utilscod = new ClsDEaDVUtilFx();

         
   $result = array();
   $dataa = new stdClass();
   $dataa->n = 'No registrado';
   $recordsCount = 0;


   $get_Dataa = "UPDATE tutor_tematicas SET tutem_recalifica=:idtutem_recalifica WHERE tra_cedula=:idtcedula and tutem_codigo=:idttutem";

   $dbc = $this->getInitDatabase();

   if ($dbc->getEstado()->codigo == 0) {

        $dbc->query($get_Dataa);

        $dbc->bind(":idtcedula",$filtros->fxidtcedula);
        $dbc->bind(":idttutem",$filtros->fxidttutem);
        $dbc->bind(":idtutem_recalifica",$filtros->fxtutem_recalifica);
        $dbc->execute();

    // $tabla = $dbc->getTabla();

     $recordsID = $dbc->lastId();

     if ($recordsID == 0) {

       $this->estado = new Exception_Object(10012, 'Se ha actualizado correctamente el registro');
       $this->estado->setLastID($recordsID);
      } else {
       # code...
       echo($recordsID);
       $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro');
       $this->estado->setLastID(-2);
      }

   } else {
    $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro, vuelva a intentarlo mas tarde.');
    $this->estado->setLastID(-3);
   }

  } catch (Exception $e) {
   var_dump($e);
   $this->estado = new Exception_Object(60012002, 'ha ocurrido un error grave comuniquese con el admnistrador.');
   $this->estado->setLastID(-1);
  }

  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }

  $resultados = new stdClass();
  $resultados->data = new stdClass();

  $resultados->data->success = $this->estado->getLastID() <= -1 ? false : true;
  $resultados->data->message = $this->estado->getMessage();
  $resultados->data->estado = $this->estado->getCode();
  $resultados->data->item = $result;
  $resultados->data->rcount = $recordsCount;
   

        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 

 }

 //////////////////ACTUALIZAR Estado califido////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
   
public function actualizarRecalificacion($filtros) {
  try
  {

   // $utilscod = new ClsDEaDVUtilFx();

         
   $result = array();
   $dataa = new stdClass();
   $dataa->n = 'No registrado';
   $recordsCount = 0;


   $get_Dataa = "UPDATE convocatoria_tutor_calificaciones SET cal_tit_area=:fxcal_tit_area,cal_tit_observacion=:fxcal_tit_observacion,cal_exp_instructor=:fxcal_exp_instructor,
   cal_exp_inst_observacion=:fxcal_exp_inst_observacion,cal_exp_plataformas=:fxcal_exp_plataformas,cal_exp_platf_observacion=:fxcal_exp_platf_observacion,cal_exp_laboral=:fxcal_exp_laboral,
   cal_exp_lab_observacion=:fxcal_exp_lab_observacion,cal_act_area=:fxcal_act_area,cal_act_area_observacion=:fxcal_act_area_observacion,cal_carga_hora=:fxcal_carga_hora,
   cal_total_postulante=:fxcal_total_postulante,cal_adic_observacion=:fxcal_adic_observacion,cal_recalifica_fecha=:fxcal_recalifica_fecha,cal_total=:fxcal_total ,cal_recalifica_est=1,cal_recalifica_obsv='RECALIFICADO'
   WHERE cal_tutem_codigo=:fxcal_tutem_codigo and cal_tra_cedula=:fxcal_tra_cedula and cal_tem_codigo=:fxcal_tem_codigo and tutem_traid_postulante=:fxtutem_traid_postulante;";

   $dbc = $this->getInitDatabase();

   if ($dbc->getEstado()->codigo == 0) {

        $dbc->query($get_Dataa);
        //valores a cambiar
        $dbc->bind(":fxcal_tit_area",$filtros->fxcal_tit_area);
        $dbc->bind(":fxcal_tit_observacion",$filtros->fxcal_tit_observacion);
        $dbc->bind(":fxcal_exp_instructor",$filtros->fxcal_exp_instructor);
        $dbc->bind(":fxcal_exp_inst_observacion",$filtros->fxcal_exp_inst_observacion);
        $dbc->bind(":fxcal_exp_plataformas",$filtros->fxcal_exp_plataformas);
        $dbc->bind(":fxcal_exp_platf_observacion",$filtros->fxcal_exp_platf_observacion);
        $dbc->bind(":fxcal_exp_laboral",$filtros->fxcal_exp_laboral);
        $dbc->bind(":fxcal_exp_lab_observacion",$filtros->fxcal_exp_lab_observacion);
        $dbc->bind(":fxcal_act_area",$filtros->fxcal_act_area);
        $dbc->bind(":fxcal_act_area_observacion",$filtros->fxcal_act_area_observacion);
        $dbc->bind(":fxcal_carga_hora",$filtros->fxcal_carga_hora);
        $dbc->bind(":fxcal_total_postulante",$filtros->fxcal_total_postulante);
        $dbc->bind(":fxcal_adic_observacion",$filtros->fxcal_adic_observacion);
        $dbc->bind(":fxcal_recalifica_fecha",$filtros->fxcal_recalifica_fecha);
        $dbc->bind(":fxcal_total",$filtros->fxcal_total);

        //valores de comparacion
        $dbc->bind(":fxcal_tutem_codigo",$filtros->fxcal_tutem_codigo);
        $dbc->bind(":fxcal_tra_cedula",$filtros->fxcal_tra_cedula);
        $dbc->bind(":fxcal_tem_codigo",$filtros->fxcal_tem_codigo);
        $dbc->bind(":fxtutem_traid_postulante",$filtros->fxtutem_traid_postulante);
        
        $dbc->execute();

    // $tabla = $dbc->getTabla();

     $recordsID = $dbc->lastId();

     if ($recordsID == 0) {

       $this->estado = new Exception_Object(10012, 'Se ha actualizado correctamente el registro');
       $this->estado->setLastID($recordsID);
      } else {
       # code...
       echo($recordsID);
       $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro');
       $this->estado->setLastID(-2);
      }

   } else {
    $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro, vuelva a intentarlo mas tarde.');
    $this->estado->setLastID(-3);
   }

  } catch (Exception $e) {
   var_dump($e);
   $this->estado = new Exception_Object(60012002, 'ha ocurrido un error grave comuniquese con el admnistrador.');
   $this->estado->setLastID(-1);
  }

  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }

  $resultados = new stdClass();
  $resultados->data = new stdClass();

  $resultados->data->success = $this->estado->getLastID() <= -1 ? false : true;
  $resultados->data->message = $this->estado->getMessage();
  $resultados->data->estado = $this->estado->getCode();
  $resultados->data->item = $result;
  $resultados->data->rcount = $recordsCount;
   

        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 

 }

   ///////////////////Todos los temas//////////////////////////
   public function getTematicas(){

    try {
  
       // $utilscod = new ClsDEaDVUtilFx();
  
      
      $result = array();
      $dataa = new stdClass();
      $dataa->n = 'No registrado';
  
      $dbc = $this->getInitDatabase();

      if($dbc->getEstado()->codigo == 0)
      {
        $sync_update = "UPDATE tematicas_convocatoria tc
                        INNER JOIN formato1 f1
                          ON TRIM(LOWER(tc.tem_nombre)) = TRIM(LOWER(f1.formato1_curso_definido))
                        SET tc.tem_estado = '1',
                            tc.tem_calificar = '1'
                        WHERE f1.formato1_curso_definido IS NOT NULL
                          AND TRIM(f1.formato1_curso_definido) <> ''
                          AND f1.formato1_estado = 'Activo'";

        $dbc->query($sync_update);
        $dbc->execute();

        $sync_insert = "INSERT INTO tematicas_convocatoria
                        (tem_nombre, tem_estado, tem_descripcion, tem_calificar)
                        SELECT DISTINCT
                               TRIM(f1.formato1_curso_definido),
                               '1',
                               'Curso definido en Formato 1',
                               '1'
                        FROM formato1 f1
                        WHERE f1.formato1_curso_definido IS NOT NULL
                          AND TRIM(f1.formato1_curso_definido) <> ''
                          AND f1.formato1_estado = 'Activo'
                          AND NOT EXISTS (
                              SELECT 1
                              FROM tematicas_convocatoria tc
                              WHERE TRIM(LOWER(tc.tem_nombre)) =
                                    TRIM(LOWER(f1.formato1_curso_definido))
                          )";

        $dbc->query($sync_insert);
        $dbc->execute();
      }

      $get_Dataa = "SELECT tem_codigo, tem_nombre, tem_estado, tem_descripcion
                    FROM tematicas_convocatoria
                    WHERE tem_calificar=1 OR tem_estado=1
                    ORDER BY tem_nombre";
      
      $dbc = $this->getInitDatabase();
  
      if($dbc->getEstado()->codigo == 0  )
      {
  
        $dbc->query($get_Dataa);
  
        $dbc->execute();         
  
        $tabla = $dbc->getTabla();
  
          if ($dbc->rowCount()>0) {
  
          foreach ($tabla as $row) {
              $item = new stdClass();
              $item->temid = ($row['tem_codigo']);                              
               $item->temnombre = ($row['tem_nombre']);
               $item->temestado = ($row['tem_estado']);
               $item->temdescripcion = ($row['tem_descripcion']);
               
  
              $result[] = $item;
          }
          $this->estado = new Exception_Object(1,'');
             $this->estado->setLastID(1);
  
        }else{
          $item = new stdClass();
                $item->temid = 'NO HAY REGISTROS'; 
               $item->temnombre = 'NO HAY REGISTROS'; 
               $item->temestado = 'NO HAY REGISTROS'; 
               $item->temdescripcion = 'NO HAY REGISTROS';
  
          $result[] = $item;
          $this->estado = new Exception_Object(-1,'');
             $this->estado->setLastID(-1);
        }             
      
      }else{
          $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
          $this->estado->setLastID(-2);
      }
  
  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }
  
      } catch (Exception $e) {
  var_dump($e);
         $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
         $this->estado->setLastID(-3);
      }
  
      $resultados = new stdClass();
      $resultados->data =  new stdClass();
  
      $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
      $resultados->data->message = $this->estado->getMessage();
      $resultados->data->estado = $this->estado->getCode();
      $resultados->data->item = $result;
              
      try {
        if ($this->isHTML == true) {
          header('Content-type: application/json');
          echo json_encode($resultados);
        }else{
          return $resultados;
        }
      } catch (Exception $e) {
        if ($this->isHTML == true) {
          header('Content-type: application/json');
         // echo json_encode($e);
        }else{
          return $e;
        }          
      } 
  }


//////////////ENVIAR CORREO PARTICIPANTES////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
public function notificarCalificados($filtros){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $result1 = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "SELECT tt.tutem_codigo,ct.tra_correo, :nombretema as tematica
    from tutor_tematicas tt, convocatoria_tutor ct 
    where tt.tem_codigo=:id and tt.tutem_traid_postulante=ct.tra_id and ct.tra_cedula=tt.tra_cedula and tt.tutem_notificado IS NULL GROUP BY ct.tra_correo";
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);
       $dbc->bind(":id",$filtros->fid);
       $dbc->bind(":nombretema",$filtros->fnombretema);
      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
         
            $item = new stdClass();
            $correos=($row['tra_correo']);
            $item->correo = ($row['tra_correo']);
            $tematica = ($row['tematica']);
            $result[] = $item;
            $result1[] = $correos;
        }
        $this->estado = new Exception_Object(1,'');
        $this->estado->setLastID(1);
      }else{
        $item = new stdClass();
        $item->correo = 'NO HAY REGISTROS';               
        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
    require 'PHPMailer/Exception.php';
    require 'PHPMailer/PHPMailer.php';
    require 'PHPMailer/SMTP.php';
    $mail = new PHPMailer(true);
    $get_Dataa = "SELECT INGRESO_DOMINIO,INGRESO_USUARIO,INGRESO_CLAVE,INGRESO_NOMBRE_PLATAFORMA FROM ingresos WHERE INGRESO_NOMBRE_PLATAFORMA='CorreoPostulacion'";
    $dbc = $this->getInitDatabase(); //new Database();     
    $dbc->query($get_Dataa);
          $dbc->execute();
          $tabla = $dbc->getTabla();
          if ($dbc->rowCount()>0) {

            foreach ($tabla as $row) {
                $item = new stdClass();
                $item->dominio = ($row['INGRESO_DOMINIO']);
                $item->ingresousuario = ($row['INGRESO_USUARIO']);
                $item->ingresoclave = ($row['INGRESO_CLAVE']);
                $item->ingresoplataforma = ($row['INGRESO_NOMBRE_PLATAFORMA']);
            //    $result[] = $item;
            $this->estado = new Exception_Object(1,'');
            $this->estado->setLastID(1);
          
    try {
        //Server settings
        $mail->SMTPDebug = 0;                      //Enable verbose debug output
        $mail->isSMTP();                                            //Send using SMTP
        $mail->Host       = ($row['INGRESO_DOMINIO']);                     //Set the SMTP server to send through
        $mail->SMTPAuth   = true;                                   //Enable SMTP authentication
        $mail->Username   = ($row['INGRESO_USUARIO']);                     //SMTP username
        $mail->Password   = ($row['INGRESO_CLAVE']);                               //SMTP password
        $mail->SMTPSecure = 'tls';            //Enable implicit TLS encryption
        $mail->Port       = 587;                                    //TCP port to connect to; use 587 if you have set `SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS`
    
        //Recipients
        $mail->setFrom(($row['INGRESO_USUARIO']), 'Notificaciones DEADV');
        $mail->AddCC('plataformasdeadv@uta.edu.ec');
        $emails=$resultados->data->correos=$result1;    //Add a recipient
        for($i = 0; $i < count($emails); $i++) {
          $mail->AddBCC($emails[$i]);
      }
        //Content
        $tema=$filtros->fnombretema;
        $mail->isHTML(true);
        $mail->AddEmbeddedImage(__DIR__ . '/firma_Jessi.gif', 'firma_Jessi');                                  //Set email format to HTML
        $mail->Subject = 'DEaDV - TRABAJA CON NOSOTROS';
        $mail->Body    = utf8_decode("Estimado/a Postulante,<br><br><br> Reciba un cordial y atento saludo de parte de la <b>Dirección de Educación Continua,
         a Distancia y Virtual (DEaDV) de la Universidad Técnica de Ambato</b>, queremos expresar nuestro más sincero agradecimiento por haber dedicado su tiempo y esfuerzo para postularse a la temática: 
          <b>".$tema." </b>en nuestros eventos de educación continua. <br><br>
          Hemos recibimos un número significativo de solicitudes de candidatos altamente calificados, y cada aplicación representa una combinación de habilidades, 
          experiencia y compromiso con la excelencia educativa, actualmente estamos en el proceso de revisión de todas las aplicaciones y nos comprometemos a evaluar cuidadosamente cada una de ellas. Nuestro objetivo es garantizar un proceso justo y exhaustivo para todos los postulantes.</b> 
          Una vez más, gracias por su interés en unirte a nuestro equipo de Instructores. Le deseamos mucho éxito en su búsqueda laboral y en sus futuros proyectos educativos.<br><br>
          Oportunamente le daremos a conocer los resultados obtenidos de su postulación<br><br>
          <b style='text-align: center !important;'><i>Porque la educación continua debe ser de calidad...!!!<i></b><br><br>
          
          <b>Atentamente,</b><br>
      <img src='cid:firma_Jessi' style='width: 100%;'>

      <br>
          ");
    
        $mail->send();
    } catch (Exception $e) {
        echo "NO se ha enviado el correo: {$mail->ErrorInfo}";
    }
  }

}
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}



//////////////ENVIAR CORREO TERNA////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
public function notificarCalificadosterna($filtros){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $result1 = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "SELECT 
    CONCAT(UPPER(ct.tra_apellidos),' ',UPPER(ct.tra_nombres)) AS tra_nombres,
    ct.tra_correo,
    ctc.cal_total_postulante,
    :nombretema AS tematica
FROM convocatoria_tutor_calificaciones ctc
JOIN tematicas_convocatoria tc 
    ON ctc.cal_tem_codigo = tc.tem_codigo
JOIN convocatoria_tutor ct 
    ON ct.tra_id = ctc.tutem_traid_postulante
WHERE ctc.cal_tem_codigo = :id
  AND ctc.cal_total_postulante >= 70
ORDER BY ctc.cal_total_postulante DESC
LIMIT 3";
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);
       $dbc->bind(":id",$filtros->fid);
       $dbc->bind(":nombretema",$filtros->fnombretema);
      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
         
            $item = new stdClass();
            $correos=($row['tra_correo']);
            $item->correo = ($row['tra_correo']);
            $tematica = ($row['tematica']);
            $result[] = $item;
            $result1[] = $correos;
        }
        $this->estado = new Exception_Object(1,'');
        $this->estado->setLastID(1);
      }else{
        $item = new stdClass();
        $item->correo = 'NO HAY REGISTROS';               
        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
    require 'PHPMailer/Exception.php';
    require 'PHPMailer/PHPMailer.php';
    require 'PHPMailer/SMTP.php';
    $mail = new PHPMailer(true);
    $get_Dataa = "SELECT INGRESO_DOMINIO,INGRESO_USUARIO,INGRESO_CLAVE,INGRESO_NOMBRE_PLATAFORMA FROM ingresos WHERE INGRESO_NOMBRE_PLATAFORMA='CorreoPostulacion'";
    $dbc = $this->getInitDatabase(); //new Database();     
    $dbc->query($get_Dataa);
          $dbc->execute();
          $tabla = $dbc->getTabla();
          if ($dbc->rowCount()>0) {

            foreach ($tabla as $row) {
                $item = new stdClass();
                $item->dominio = ($row['INGRESO_DOMINIO']);
                $item->ingresousuario = ($row['INGRESO_USUARIO']);
                $item->ingresoclave = ($row['INGRESO_CLAVE']);
                $item->ingresoplataforma = ($row['INGRESO_NOMBRE_PLATAFORMA']);
            //    $result[] = $item;
            $this->estado = new Exception_Object(1,'');
            $this->estado->setLastID(1);
          
    try {
        //Server settings
        $mail->SMTPDebug = 0;                      //Enable verbose debug output
        $mail->isSMTP();                                            //Send using SMTP
        $mail->Host       = ($row['INGRESO_DOMINIO']);                     //Set the SMTP server to send through
        $mail->SMTPAuth   = true;                                   //Enable SMTP authentication
        $mail->Username   = ($row['INGRESO_USUARIO']);                     //SMTP username
        $mail->Password   = ($row['INGRESO_CLAVE']);                               //SMTP password
        $mail->SMTPSecure = 'tls';            //Enable implicit TLS encryption
        $mail->Port       = 587;                                    //TCP port to connect to; use 587 if you have set `SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS`
    
        //Recipients
        $mail->setFrom(($row['INGRESO_USUARIO']), 'Notificaciones DEADV');
        $mail->AddCC('plataformasdeadv@uta.edu.ec');
        $emails=$resultados->data->correos=$result1;    //Add a recipient
        for($i = 0; $i < count($emails); $i++) {
          $mail->AddBCC($emails[$i]);
      }
        //Content
        $tema=$filtros->fnombretema;
        $mail->isHTML(true);                                  //Set email format to HTML
        $mail->Subject = 'DEaDV - TRABAJA CON NOSOTROS';
        $mail->CharSet = 'UTF-8';
	$mail->Encoding = 'base64';
	$mail->isHTML(true);
  $mail->AddEmbeddedImage(__DIR__ . '/firma_Jessi.gif', 'firma_Jessi');
    $mail->Body = "
      ¡Felicidades!,<br><br> 
      Su dedicación y talento han destacado entre los postulantes de la temática: 
      <b>".$tema."</b>, y nos complace anunciarle que ha sido seleccionado como parte de la terna de postulantes que avanzan a la fase de la entrevista. 
      Este logro refleja no solo su experiencia y habilidades, sino también su capacidad para inspirar y liderar. <br><br>

      Como <b>Dirección de Educación Continua, a Distancia y Virtual (DEaDV) de la Universidad Técnica de Ambato</b> 
      estamos gustosos de conocerle más a fondo y explorar cómo podemos contribuir al crecimiento y éxito de nuestra comunidad. 
      En breve, nuestro personal se pondrá en contacto con usted para coordinar y agendar la reunión de trabajo.<br><br>

      <h3>Criterios de evaluación de postulantes</h3>

      <table border='1' cellspacing='0' cellpadding='8' 
            style='border-collapse: collapse; width: 500px; text-align: left;'>
          <thead style='background: #f0f0f0;'>
              <tr>
                  <th>Criterio</th>
                  <th>Porcentaje</th>
              </tr>
          </thead>
          <tbody>
              <tr>
                  <td>Hoja de vida</td>
                  <td>70%</td>
              </tr>
              <tr>
                  <td>Entrevista</td>
                  <td>30%</td>
              </tr>
          </tbody>
      </table><br>
  <b style='text-align: center !important;'>
          <i>Porque la educación continua debe ser de calidad...!!!</i>
      </b><br><br>

      <b>Atentamente,</b><br>
      <img src='cid:firma_Jessi' style='width: 100%;'>

      <br>
  ";

    
        $mail->send();
    } catch (Exception $e) {
        echo "NO se ha enviado el correo: {$mail->ErrorInfo}";
    }
  }

}
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}


//////////////ENVIAR CORREO TERNA////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
public function notificarCalificadosganador($filtros){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $result1 = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "SELECT CONCAT(UPPER(ct.tra_apellidos),' ',UPPER(ct.tra_nombres)) AS tra_nombres,
    ct.tra_correo, ctc.cal_total_postulante, :nombretema AS tematica,ctc.cal_total 
    FROM convocatoria_tutor_calificaciones ctc, tematicas_convocatoria tc,convocatoria_tutor ct 
    WHERE ctc.cal_tem_codigo=tc.tem_codigo AND ct.tra_id=tutem_traid_postulante AND ctc.cal_tem_codigo=:id ORDER BY ctc.cal_total DESC LIMIT 1";
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);
       $dbc->bind(":id",$filtros->fid);
       $dbc->bind(":nombretema",$filtros->fnombretema);
      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
         
            $item = new stdClass();
            $correos=($row['tra_correo']);
            $item->correo = ($row['tra_correo']);
            $tematica = ($row['tematica']);
            $postulantenombre = ($row['tra_nombres']);
            $result[] = $item;
            $result1[] = $correos;
        }
        $this->estado = new Exception_Object(1,'');
        $this->estado->setLastID(1);
      }else{
        $item = new stdClass();
        $item->correo = 'NO HAY REGISTROS';               
        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
    require 'PHPMailer/Exception.php';
    require 'PHPMailer/PHPMailer.php';
    require 'PHPMailer/SMTP.php';
    $mail = new PHPMailer(true);
    $get_Dataa = "SELECT INGRESO_DOMINIO,INGRESO_USUARIO,INGRESO_CLAVE,INGRESO_NOMBRE_PLATAFORMA FROM ingresos WHERE INGRESO_NOMBRE_PLATAFORMA='CorreoPostulacion'";
    $dbc = $this->getInitDatabase(); //new Database();     
    $dbc->query($get_Dataa);
          $dbc->execute();
          $tabla = $dbc->getTabla();
          if ($dbc->rowCount()>0) {

            foreach ($tabla as $row) {
                $item = new stdClass();
                $item->dominio = ($row['INGRESO_DOMINIO']);
                $item->ingresousuario = ($row['INGRESO_USUARIO']);
                $item->ingresoclave = ($row['INGRESO_CLAVE']);
                $item->ingresoplataforma = ($row['INGRESO_NOMBRE_PLATAFORMA']);
            //    $result[] = $item;
            $this->estado = new Exception_Object(1,'');
            $this->estado->setLastID(1);
          
    try {
        //Server settings
        $mail->SMTPDebug = 0;                      //Enable verbose debug output
        $mail->isSMTP();                                            //Send using SMTP
        $mail->Host       = ($row['INGRESO_DOMINIO']);                     //Set the SMTP server to send through
        $mail->SMTPAuth   = true;                                   //Enable SMTP authentication
        $mail->Username   = ($row['INGRESO_USUARIO']);                     //SMTP username
        $mail->Password   = ($row['INGRESO_CLAVE']);                               //SMTP password
        $mail->SMTPSecure = 'tls';            //Enable implicit TLS encryption
        $mail->Port       = 587;                                    //TCP port to connect to; use 587 if you have set `SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS`
    
        //Recipients
        $mail->setFrom(($row['INGRESO_USUARIO']), 'Notificaciones DEADV');
        $mail->AddCC('plataformasdeadv@uta.edu.ec');
        $emails=$resultados->data->correos=$result1;    //Add a recipient
        for($i = 0; $i < count($emails); $i++) {
          $mail->addBCC($emails[$i]);
          
      }
        //Content
        $tema=$filtros->fnombretema;
        $mail->isHTML(true);  
        $mail->AddEmbeddedImage(__DIR__ . '/firma_Jessi.gif', 'firma_Jessi');                                //Set email format to HTML
        $mail->Subject = 'DEaDV - TRABAJA CON NOSOTROS';
        $mail->Body    = utf8_decode("
        Estimad@ ".$postulantenombre.",<br><br> Reciba un cordial y atento saludo de parte de la <b>Dirección de Educación Continua, a Distancia y Virtual (DEaDV) de la Universidad Técnica de Ambato</b>, 
        nos complace comunicarle que ha sido seleccionado como el ganador e Instructor de la temática: 
          <b>".$tema."</b>. Después de una exhaustiva evaluación de los postulantes, su destacada trayectoria profesional, experiencia en el campo laboral y compromiso con la excelencia 
          académica determinaron que es el profesional idóneo.<br><br>
          <b style='text-align: center !important;'>Bienvenido al distinguido grupo de Instructores DEaDV</b><br><br>
          <b style='text-align: center !important;'><i>Porque la educación continua debe ser de calidad...!!!<i></b><br><br>
          <b>Atentamente,</b><br>
      <img src='cid:firma_Jessi' style='width: 100%;'>
          ");
    
        $mail->send();
    } catch (Exception $e) {
        echo "NO se ha enviado el correo: {$mail->ErrorInfo}";
    }
  }

}
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}



//////////////ENVIAR CORREO TERNA////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
public function notificarEntrevista($filtros){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $result1 = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "SELECT CONCAT(UPPER(ct.tra_apellidos),' ',UPPER(ct.tra_nombres)) AS tra_nombres,
    ct.tra_correo, ctc.cal_total_postulante, :nombretema AS tematica,:fecha as fecha,:hora as hora, ctc.cal_total,:modalidad as modalidad 
    FROM convocatoria_tutor_calificaciones ctc, tematicas_convocatoria tc,convocatoria_tutor ct 
    WHERE ctc.cal_tem_codigo=tc.tem_codigo AND ct.tra_id=tutem_traid_postulante AND ctc.cal_tutem_codigo=:id";
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);
       $dbc->bind(":id",$filtros->fid);
       $dbc->bind(":nombretema",$filtros->fnombretema);
       $dbc->bind(":fecha",$filtros->ffecha);
       $dbc->bind(":hora",$filtros->fhora);
       $dbc->bind(":modalidad",$filtros->fmodalidad);
      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
         
            $item = new stdClass();
            $correos=($row['tra_correo']);
            $item->correo = ($row['tra_correo']);
            $tematica = ($row['tematica']);
            $postulantenombre = ($row['tra_nombres']);
            $fechaform = ($row['fecha']);
            $result[] = $item;
            $result1[] = $correos;
        }
        $this->estado = new Exception_Object(1,'');
        $this->estado->setLastID(1);
      }else{
        $item = new stdClass();
        $item->correo = 'NO HAY REGISTROS';               
        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
    require 'PHPMailer/Exception.php';
    require 'PHPMailer/PHPMailer.php';
    require 'PHPMailer/SMTP.php';
    $mail = new PHPMailer(true);
    $get_Dataa = "SELECT INGRESO_DOMINIO,INGRESO_USUARIO,INGRESO_CLAVE,INGRESO_NOMBRE_PLATAFORMA FROM ingresos WHERE INGRESO_NOMBRE_PLATAFORMA='CorreoPostulacion'";
    $dbc = $this->getInitDatabase(); //new Database();     
    $dbc->query($get_Dataa);
          $dbc->execute();
          $tabla = $dbc->getTabla();
          if ($dbc->rowCount()>0) {

            foreach ($tabla as $row) {
                $item = new stdClass();
                $item->dominio = ($row['INGRESO_DOMINIO']);
                $item->ingresousuario = ($row['INGRESO_USUARIO']);
                $item->ingresoclave = ($row['INGRESO_CLAVE']);
                $item->ingresoplataforma = ($row['INGRESO_NOMBRE_PLATAFORMA']);
            //    $result[] = $item;
            $this->estado = new Exception_Object(1,'');
            $this->estado->setLastID(1);
          
    try {
        //Server settings
        $mail->SMTPDebug = 0;                      //Enable verbose debug output
        $mail->isSMTP();                                            //Send using SMTP
        $mail->Host       = ($row['INGRESO_DOMINIO']);                     //Set the SMTP server to send through
        $mail->SMTPAuth   = true;                                   //Enable SMTP authentication
        $mail->Username   = ($row['INGRESO_USUARIO']);                     //SMTP username
        $mail->Password   = ($row['INGRESO_CLAVE']);                               //SMTP password
        $mail->SMTPSecure = 'tls';            //Enable implicit TLS encryption
        $mail->Port       = 587;                                    //TCP port to connect to; use 587 if you have set `SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS`
    
        //Recipients
        $mail->setFrom(($row['INGRESO_USUARIO']), 'Notificaciones DEADV');
        $mail->AddCC('plataformasdeadv@uta.edu.ec');
        $emails=$resultados->data->correos=$result1;    //Add a recipient
        for($i = 0; $i < count($emails); $i++) {
          $mail->addBCC($emails[$i]);
          
      }
        //Content
        $tema=$filtros->fnombretema;
        $fechaentrev=$fechaform;
        $horaentrev=$filtros->fhora;
        $modalid=$filtros->fmodalidad;
        $mail->isHTML(true);                                  //Set email format to HTML
        $mail->AddEmbeddedImage(__DIR__ . '/firmaDEaDV.jpg', 'firmaDEaDV');  
        $mail->Subject = 'DEaDV - ENTREVISTA';
        $mail->Body    = utf8_decode("
        Estimad@ ".$postulantenombre.",<br><br> Reciba un cordial y atento saludo de la <b>Dirección de Educación Continua, 
        a Distancia y Virtual (DEaDV) de la Universidad Técnica de Ambato</b>, el motivo del correo electrónico es invitarle a participar en la <b>Entrevista para ser Instructor </b>
        del evento de capacitación <b>".$tema."</b> la misma que, se desarrollará bajo la siguiente descripción:<br><br>
        Fecha: ".$fechaform."<br>
        Hora: ".$horaentrev." (hora ambateña)<br>
        ".$modalid."<br>
          <b style='text-align: center !important;'><br>Ante lo antes mencionado, se solicita la confirmación a la entrevista respondiendo a este correo electrónico.</b><br><br>
          A la espera de una pronta respuesta, me suscribo.<br>
           
          <b> Saludos cordiales,</b><br>
          <img src='cid:firmaDEaDV' style='width: 100%;'>
          ");
    
        $mail->send();
    } catch (Exception $e) {
        echo "NO se ha enviado el correo: {$mail->ErrorInfo}";
    }
  }

}
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}



//////////////ENVIAR CORREO TERNA////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
public function notificarEnvio($filtros){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $result1 = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "SELECT CONCAT(UPPER(ct.tra_apellidos),' ',UPPER(ct.tra_nombres)) as tra_nombres,
    ct.tra_correo,tc.tem_nombre,         
    tutem_plan_envio_resp_caluno,:fecha_caluno as fecha_caluno,
    tutem_plan_envio_resp_caldos,:fecha_caldos as fecha_caldos,
    tutem_plan_envio_resp_caltres,:fecha_caltres as fecha_caltres,
    tutem_plan_envio_resp_calcuatro,:fecha_calcuatro as fecha_calcuatro,
    tutem_plan_envio_resp_calcinco,:fecha_calcinco as fecha_calcinco,
    tutem_plan_envio_resp_calseis,:fecha_calseis as fecha_calseis        
    from tutor_tematicas tt, convocatoria_tutor ct, tematicas_convocatoria tc, convocatoria_tutor_calificaciones ctc 
    WHERE tt.tem_codigo=:idTema and tt.tutem_traid_postulante=ct.tra_id and tt.tem_codigo=tc.tem_codigo and ctc.cal_tutem_codigo=tt.tutem_codigo  ORDER BY ctc.cal_total DESC LIMIT 1";
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);
       $dbc->bind(":idTema",$filtros->fidTema);
       $dbc->bind(":fecha_caluno",$filtros->ffecha_caluno);
       $dbc->bind(":fecha_caldos",$filtros->ffecha_caldos);
       $dbc->bind(":fecha_caltres",$filtros->ffecha_caltres);
       $dbc->bind(":fecha_calcuatro",$filtros->ffecha_calcuatro);
       $dbc->bind(":fecha_calcinco",$filtros->ffecha_calcinco);
       $dbc->bind(":fecha_calseis",$filtros->ffecha_calseis);

      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
         
            $item = new stdClass();
            $correos=($row['tra_correo']);
            $item->correo = ($row['tra_correo']);
            $tematica = ($row['tem_nombre']);
            $postulantenombre = ($row['tra_nombres']);

            $respuno=($row['tutem_plan_envio_resp_caluno']);
            $fechauno=($row['fecha_caluno']);
            $fechados=($row['fecha_caldos']);
            $fechatres=($row['fecha_caltres']);
            $fechacuatro=($row['fecha_calcuatro']);
            $fechacinco=($row['fecha_calcinco']);
            $fechaseis=($row['fecha_calseis']);

            $resp_caluno=($row['tutem_plan_envio_resp_caluno']);
            $resp_caldos=($row['tutem_plan_envio_resp_caldos']);
            $resp_caltres=($row['tutem_plan_envio_resp_caltres']);
            $resp_calcuatro=($row['tutem_plan_envio_resp_calcuatro']);
            $resp_calcinco=($row['tutem_plan_envio_resp_calcinco']);
            $resp_calseis=($row['tutem_plan_envio_resp_calseis']);

            $result[] = $item;
            $result1[] = $correos;
        }
        $this->estado = new Exception_Object(1,'');
        $this->estado->setLastID(1);
      }else{
        $item = new stdClass();
        $item->correo = 'NO HAY REGISTROS';               
        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
    require 'PHPMailer/Exception.php';
    require 'PHPMailer/PHPMailer.php';
    require 'PHPMailer/SMTP.php';
    $mail = new PHPMailer(true);
    $get_Dataa = "SELECT INGRESO_DOMINIO,INGRESO_USUARIO,INGRESO_CLAVE,INGRESO_NOMBRE_PLATAFORMA FROM ingresos WHERE INGRESO_NOMBRE_PLATAFORMA='CorreoPostulacion'";
    $dbc = $this->getInitDatabase(); //new Database();     
    $dbc->query($get_Dataa);
          $dbc->execute();
          $tabla = $dbc->getTabla();
          if ($dbc->rowCount()>0) {

            foreach ($tabla as $row) {
                $item = new stdClass();
                $item->dominio = ($row['INGRESO_DOMINIO']);
                $item->ingresousuario = ($row['INGRESO_USUARIO']);
                $item->ingresoclave = ($row['INGRESO_CLAVE']);
                $item->ingresoplataforma = ($row['INGRESO_NOMBRE_PLATAFORMA']);
            //    $result[] = $item;
            $this->estado = new Exception_Object(1,'');
            $this->estado->setLastID(1);
          
    try {
        //Server settings
        $mail->SMTPDebug = 0;                      //Enable verbose debug output
        $mail->isSMTP();                                            //Send using SMTP
        $mail->Host       = ($row['INGRESO_DOMINIO']);                     //Set the SMTP server to send through
        $mail->SMTPAuth   = true;                                   //Enable SMTP authentication
        $mail->AddEmbeddedImage(__DIR__ . '/firmaDEaDV.jpg', 'firmaDEaDV'); 
        $mail->Username   = ($row['INGRESO_USUARIO']);                     //SMTP username
        $mail->Password   = ($row['INGRESO_CLAVE']);                               //SMTP password
        $mail->SMTPSecure = 'tls';            //Enable implicit TLS encryption
        $mail->Port       = 587;                                    //TCP port to connect to; use 587 if you have set `SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS`
    
        //Recipients
        $mail->setFrom(($row['INGRESO_USUARIO']), 'DEaDV: Ficha de Planificación');
        $mail->AddCC('plataformasdeadv@uta.edu.ec');
        $emails=$resultados->data->correos=$result1;    //Add a recipient
        for($i = 0; $i < count($emails); $i++) {
          $mail->addBCC($emails[$i]);
          
      }
        //Content
        $tema=$tematica;
        $fechaunocorreo=$fechauno;
        $mail->isHTML(true);                                  //Set email format to HTML
        $mail->Subject = utf8_decode('DEaDV: Ficha de Planificación');
        $mail->Body    = utf8_decode("
        Estimad@ ".$postulantenombre.",<br><br> Reciba un cordial y atento saludo de la <b>Dirección de Educación Continua, 
        a Distancia y Virtual (DEaDV) de la Universidad Técnica de Ambato</b>, mediante el presente correo me permito 
        remitir el cronograma para entrega y revisión de la Ficha de Planificación es el siguiente:<br><br>

        <table style='border-spacing:0;border-collapse:collapse;box-sizing:border-box;width: 750px;' border='1'>
          <tbody>
          <tr>
          <td>
          <b>N°</b></td>
          <td>
          <b>Detalle</b></td>
          <td>
          <b>Responsable</b></td>
          <td>
         	<b>Fecha</b></td></tr>

          <tr>
          <td >1</td>
          <td>Recepción de la Ficha de Planificación</td>
          <td>$resp_caluno</td>&nbsp;&nbsp;
          <td>$fechauno</td></tr>
          
          <tr>
          <td>2</td>
          <td>1ra revisión de la Ficha de Planificación</td>
          <td>$resp_caldos</td>&nbsp;&nbsp;
          <td>$fechados</td></tr>

          <tr>
          <td>3</td>
          <td>Cambios</td>
          <td>$resp_caltres</td>&nbsp;&nbsp;
          <td>$fechatres</td></tr>
          
          <tr>
          <td>4</td>
          <td>2da revisión de la Ficha de Planificación</td>
          <td>$resp_calcuatro</td>&nbsp;&nbsp;
          <td>$fechacuatro</td></tr>

          <tr>
          <td>5</td>
          <td>Cambios</td>
          <td>$resp_calcinco</td>&nbsp;&nbsp;
          <td>$fechacinco</td></tr>
          
          <tr>
          <td>6</td>
          <td>Revisión, aprobación y firma de la Ficha de Planificación &nbsp;</td>
          <td>$resp_calseis</td>&nbsp;&nbsp;
          <td>$fechaseis</td></tr>
          
          </tbody></table>
          <br>

          Cualquier inquietud sobre esta fase del diseño del evento de educación continua,remitirla a este correo electrónico y la solventaré a la brevedad posible.
          <br>
          A la espera de una pronta confirmación de recepción de este email, me suscribo.<br>
          Saludos cordiales,<br>
          <img src='cid:firmaDEaDV' style='width: 100%;'> 
          ");
    
        $mail->send();
    } catch (Exception $e) {
        echo "NO se ha enviado el correo: {$mail->ErrorInfo}";
    }
  }

}
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}

 //////////////SELECCIONAR POR ID////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
 public function verterna($filtros){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "(
      SELECT
          CONCAT(
              UPPER(ct.tra_apellidos),
              ' ',
              UPPER(ct.tra_nombres)
          ) AS tra_nombres,
          ct.tra_correo,
          ctc.cal_total_postulante,
          ctc.cal_total,
          ctc.tutem_traid_postulante,
          ctc.cal_tem_codigo
      FROM convocatoria_tutor_calificaciones ctc
      INNER JOIN tematicas_convocatoria tc
          ON ctc.cal_tem_codigo = tc.tem_codigo
      INNER JOIN convocatoria_tutor ct
          ON ct.tra_id = ctc.tutem_traid_postulante
      WHERE ctc.cal_tem_codigo = :idTema
      AND ctc.cal_total_postulante >= 70
      ORDER BY ctc.cal_total DESC
      LIMIT 3
  )
  
  UNION ALL
  
  (
      SELECT
          CONCAT(
              UPPER(ct.tra_apellidos),
              ' ',
              UPPER(ct.tra_nombres)
          ) AS tra_nombres,
          ct.tra_correo,
          '' AS cal_total_postulante,
          '' AS cal_total,
          '' AS tutem_traid_postulante,
          '' AS cal_tem_codigo
      FROM tutor_tematicas tt
      INNER JOIN convocatoria_tutor ct
          ON tt.tutem_traid_postulante = ct.tra_id
      INNER JOIN tematicas_convocatoria tc
          ON tt.tem_codigo = tc.tem_codigo
      WHERE tt.tem_codigo = :idTema
        AND tt.tutem_estado IS NULL
  );";
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);
       $dbc->bind(":idTema",$filtros->fidTema); 
      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
            $item = new stdClass();
               $item->nombres = ($row['tra_nombres']); 
               $item->correo = ($row['tra_correo']); 
               $item->total_postulante = ($row['cal_total_postulante']);
               $item->cal_total = ($row['cal_total']);
               $item->cal_tem_codigo = ($row['cal_tem_codigo']);
               $item->tutem_traid_postulante = ($row['tutem_traid_postulante']);
            $result[] = $item;
        }
        $this->estado = new Exception_Object(1,'');
           $this->estado->setLastID(1);

      }else{
        $item = new stdClass();
        $item->nombres = 'NO HAY REGISTROS';  
        $item->correo = 'NO HAY REGISTROS';
        $item->total_postulante = 'NO HAY REGISTROS';         
        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
            
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}

//////////////SELECCIONAR POR ID////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
public function verganador($filtros){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "SELECT CONCAT(UPPER(ct.tra_apellidos),' ',UPPER(ct.tra_nombres)) as tra_nombres,
    ct.tra_correo, ctc.cal_total_postulante,ctc.tutem_traid_postulante,ctc.cal_tem_codigo,ctc.cal_total 
		FROM convocatoria_tutor_calificaciones ctc, tematicas_convocatoria tc, 
    convocatoria_tutor ct where ctc.cal_tem_codigo=tc.tem_codigo and ct.tra_id=tutem_traid_postulante and ctc.cal_tem_codigo=:idTema  
    ORDER BY ctc.cal_total desc LIMIT 1";
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);
       $dbc->bind(":idTema",$filtros->fidTema); 
      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
            $item = new stdClass();
               $item->nombres = ($row['tra_nombres']); 
               $item->correo = ($row['tra_correo']); 
               $item->total_postulante = ($row['cal_total']);
               $item->cal_tem_codigo = ($row['cal_tem_codigo']);
               $item->tutem_traid_postulante = ($row['tutem_traid_postulante']);
            $result[] = $item;
        }
        $this->estado = new Exception_Object(1,'');
           $this->estado->setLastID(1);

      }else{
        $item = new stdClass();
        $item->nombres = 'NO HAY REGISTROS';  
        $item->correo = 'NO HAY REGISTROS';
        $item->total_postulante = 'NO HAY REGISTROS';         
        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
            
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}

 //////////////SELECCIONAR fechas de notifcacion////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
 public function verfechasnotificadas($filtros){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "select MAX(DATE_FORMAT(tt.tutem_fechanotificado, '%d-%m-%Y')) as tutem_fechanotificado,
    MAX(DATE_FORMAT(tt.tutem_fechanotificado_terna, '%d-%m-%Y')) as tutem_fechanotificado_terna,MAX(DATE_FORMAT(tt.tutem_fechanotificado_finales, '%d-%m-%Y')) as tutem_fechanotificado_finales, tc.tem_cargahoraria, tc.tem_observacion,MAX(DATE_FORMAT(tc.tutem_fechaelabora, '%Y-%m-%d')) as tutem_fechaelabora 
    from tutor_tematicas tt,tematicas_convocatoria tc where tc.tem_codigo=tt.tem_codigo and tt.tem_codigo=:idTema";
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);
       $dbc->bind(":idTema",$filtros->fidTema); 
      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
            $item = new stdClass();
               $item->fechatodos = ($row['tutem_fechanotificado']); 
               $item->fechaterna = ($row['tutem_fechanotificado_terna']); 
               $item->fechaganador = ($row['tutem_fechanotificado_finales']);
               $item->tem_cargahoraria = ($row['tem_cargahoraria']);
               $item->tem_observacion = ($row['tem_observacion']);
               $item->tutem_fechaelabora = ($row['tutem_fechaelabora']);
            $result[] = $item;
        }
        $this->estado = new Exception_Object(1,'');
           $this->estado->setLastID(1);

      }else{
        $item = new stdClass();
        $item->fechatodos = 'NO HAY REGISTROS';  
        $item->fechaterna = 'NO HAY REGISTROS';
        $item->fechaganador = 'NO HAY REGISTROS';         
        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
            
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}


 //////////////SELECCIONAR fechas de notifcacion////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
 public function verDatosObservacion($filtros){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "select tc.tem_cargahoraria, tc.tem_observacion,MAX(DATE_FORMAT(tc.tutem_fechaelabora, '%Y-%m-%d')) as tutem_fechaelabora 
    from tematicas_convocatoria tc where tc.tem_codigo=:idTema";
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);
       $dbc->bind(":idTema",$filtros->fidTema); 
      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
            $item = new stdClass();
               $item->tem_cargahoraria = ($row['tem_cargahoraria']);
               $item->tem_observacion = ($row['tem_observacion']);
               $item->tutem_fechaelabora = ($row['tutem_fechaelabora']);
            $result[] = $item;
        }
        $this->estado = new Exception_Object(1,'');
           $this->estado->setLastID(1);

      }else{
        $item = new stdClass();
        $item->fechatodos = 'NO HAY REGISTROS';  
        $item->fechaterna = 'NO HAY REGISTROS';
        $item->fechaganador = 'NO HAY REGISTROS';         
        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
            
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}


//////////////SELECCIONAR DOCUMENTOS////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
public function getDocumentospostulantes($filtros){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "SELECT tut_docu_codigo,tut_docu_archivo,tut_docu_fecha_registro 
    FROM tutor_documentos WHERE tutem_traid_postulante=:idpostulacion;";
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);
      $dbc->bind(":idpostulacion",$filtros->fidpostulacion);
      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
            $item = new stdClass();
            $item->iddocumento = ($row['tut_docu_codigo']);
            $item->tut_archivo = ($row['tut_docu_archivo']); 
            $item->tut_fecha_registro = ($row['tut_docu_fecha_registro']); 
            $result[] = $item;
        }
        $this->estado = new Exception_Object(1,'');
           $this->estado->setLastID(1);

      }else{
        $item = new stdClass();
        $item->iddocumento = 'NO HAY REGISTROS'; 
        $item->tut_archivo = 'NO HAY REGISTROS';  
        $item->tut_fecha_registro = 'NO HAY REGISTROS';             
        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
            
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}



 ///////////////////Todos los temas//////////////////////////
 public function getTematicasAnios(){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = "SELECT tem_descripcion FROM tematicas_convocatoria GROUP BY tem_descripcion";
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);

      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
            $item = new stdClass();
             $item->temdescripcion = ($row['tem_descripcion']);
             

            $result[] = $item;
        }
        $this->estado = new Exception_Object(1,'');
           $this->estado->setLastID(1);

      }else{
        $item = new stdClass();
             $item->temdescripcion = 'NO HAY REGISTROS';

        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
            
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}


  //////////////SELECCIONAR POR ID////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
public function getTematicasPostulantes1($filtros){

  try {

     // $utilscod = new ClsDEaDVUtilFx();

    
    $result = array();
    $dataa = new stdClass();
    $dataa->n = 'No registrado';

    $get_Dataa = 'SELECT tt.tutem_codigo,tt.tra_cedula,UPPER(ct.tra_nombres) as tra_nombres,UPPER(ct.tra_apellidos) as tra_apellidos,
    tc.tem_nombre,ctc.cal_total_postulante,tt.tem_codigo,tt.tutem_fecha_registro,tt.tutem_traid_postulante FROM
    tutor_tematicas tt , convocatoria_tutor ct, tematicas_convocatoria tc, convocatoria_tutor_calificaciones ctc
    WHERE tt.tutem_traid_postulante=ct.tra_id and tt.tem_codigo=tc.tem_codigo and tt.tutem_codigo=ctc.cal_tutem_codigo and tt.tutem_fecha_registro BETWEEN :fechainicio AND :fechafin ORDER BY tt.tem_codigo, ctc.cal_total_postulante DESC';
    
    $dbc = $this->getInitDatabase(); //new Database();        

    if($dbc->getEstado()->codigo == 0  )
    {

      $dbc->query($get_Dataa);
       $dbc->bind(":fechainicio",$filtros->ffechainicio); 
       $dbc->bind(":fechafin",$filtros->ffechafin); 
      $dbc->execute();         

      $tabla = $dbc->getTabla();

        if ($dbc->rowCount()>0) {

        foreach ($tabla as $row) {
            $item = new stdClass();
            
            $item->tut_fecha_registro = ($row['tutem_fecha_registro']);
               $item->identificacion = ($row['tra_cedula']);
               $item->apellidos = ($row['tra_apellidos']);
               $item->nombres = ($row['tra_nombres']); 

               $item->calificacion = ($row['cal_total_postulante']);
               $item->tem_nombre = ($row['tem_nombre']); 

            $result[] = $item;
        }
        $this->estado = new Exception_Object(1,'');
           $this->estado->setLastID(1);

      }else{
        $item = new stdClass();

        $item->tut_fecha_registro = 'NO HAY REGISTROS'; 
        $item->identificacion = 'NO HAY REGISTROS'; 
        $item->apellidos = 'NO HAY REGISTROS'; 
        $item->nombres = 'NO HAY REGISTROS';  
        $item->calificacion = 'NO HAY REGISTROS'; 
        $item->tem_nombre = 'NO HAY REGISTROS';
        
        $result[] = $item;
        $this->estado = new Exception_Object(-1,'');
           $this->estado->setLastID(-1);
      }             
    
    }else{
        $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
        $this->estado->setLastID(-2);
    }

try{
$dbc->closeAll();
}catch(Exception $e){
}

    } catch (Exception $e) {
var_dump($e);
       $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
       $this->estado->setLastID(-3);
    }

    $resultados = new stdClass();
    $resultados->data =  new stdClass();

    $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
    $resultados->data->message = $this->estado->getMessage();
    $resultados->data->estado = $this->estado->getCode();
    $resultados->data->item = $result;
            
    try {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
        echo json_encode($resultados);
      }else{
        return $resultados;
      }
    } catch (Exception $e) {
      if ($this->isHTML == true) {
        header('Content-type: application/json');
       // echo json_encode($e);
      }else{
        return $e;
      }          
    } 
}


    //////////////SELECCIONAR POSTULANTES POR ID tema PARA SEGUIMIENTO////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    public function verpostulantesIdTemaSeguimiento($filtros){

      try {
    
         // $utilscod = new ClsDEaDVUtilFx();
    
        
        $result = array();
        $dataa = new stdClass();
        $dataa->n = 'No registrado';
    
        $get_Dataa = "SELECT DATE(NOW()) as fechagenera, tt.tra_cedula as cal_tra_cedula,CONCAT(UPPER(ct.tra_apellidos),' ',UPPER(ct.tra_nombres)) as tra_nombres,
        ct.tra_celular,ct.tra_correo, tt.tem_codigo as cal_tem_codigo,tc.tem_nombre,
        DATE_FORMAT(tt.tutem_fechanotificado, '%d-%m-%Y') as tutem_fechanotificado,DATE_FORMAT(tt.tutem_fechanotificado_terna, '%d-%m-%Y') as tutem_fechanotificado_terna,DATE_FORMAT(tt.tutem_fechanotificado_finales, '%d-%m-%Y') as tutem_fechanotificado_finales,
        tt.tutem_codigo,tt.tutem_traid_postulante, ctc.cal_total_postulante,ctc.cal_conv_codigo ,
        DATE_FORMAT(tt.tutem_fecha_entrevista_asigna, '%d-%m-%Y') as tutem_fecha_entrevista_asigna,ctc.cal_dom_tem_entrev,ctc.cal_dom_aula_entrev,ctc.cal_hab_bland_entrev, tt.tutem_nota_entrevista,tt.tutem_nota_hv,tt.tutem_nota_final
				from tutor_tematicas tt, convocatoria_tutor ct, tematicas_convocatoria tc, convocatoria_tutor_calificaciones ctc 
				WHERE tt.tem_codigo=:idTema and tt.tutem_traid_postulante=ct.tra_id and tt.tem_codigo=tc.tem_codigo and ctc.cal_tutem_codigo=tt.tutem_codigo  ORDER BY ct.tra_apellidos";
        
        $dbc = $this->getInitDatabase(); //new Database();        
    
        if($dbc->getEstado()->codigo == 0  )
        {
    
          $dbc->query($get_Dataa);
           $dbc->bind(":idTema",$filtros->fidTema); 
          $dbc->execute();         
    
          $tabla = $dbc->getTabla();
    
            if ($dbc->rowCount()>0) {
    
            foreach ($tabla as $row) {
                $item = new stdClass();
                $item->fechagenera = ($row['fechagenera']);
                   $item->identificacion = ($row['cal_tra_cedula']);
                   $item->nombres = ($row['tra_nombres']);
                   $item->correo = ($row['tra_correo']); 
                   $item->tutem_fechanotificado = ($row['tutem_fechanotificado']);
                   $item->tutem_fechanotificado_terna = ($row['tutem_fechanotificado_terna']); 
                   $item->tutem_fechanotificado_finales = ($row['tutem_fechanotificado_finales']); 
                   $item->tutem_codigo = ($row['tutem_codigo']); 
                   $item->tutem_traid_postulante = ($row['tutem_traid_postulante']); 
                   $item->cal_totalhv_postulante = ($row['cal_total_postulante']); 
                   $item->cal_conv_codigo = ($row['cal_conv_codigo']);

                   $item->tutem_fecha_entrevista_asigna = ($row['tutem_fecha_entrevista_asigna']); 
                   $item->cal_dom_tem_entrev = ($row['cal_dom_tem_entrev']);
                   $item->cal_dom_aula_entrev = ($row['cal_dom_aula_entrev']);
                   $item->cal_hab_bland_entrev = ($row['cal_hab_bland_entrev']);
                   $item->tutem_nota_entrevista = ($row['tutem_nota_entrevista']);
                   $item->tutem_nota_hv = ($row['tutem_nota_hv']);
                   $item->tutem_nota_final = ($row['tutem_nota_final']);
                   $result[] = $item;
            }
            $this->estado = new Exception_Object(1,'');
               $this->estado->setLastID(1);
    
          }else{
            $item = new stdClass();
            $item->fechagenera = 'NO HAY REGISTROS';  
            $item->identificacion = 'NO HAY REGISTROS'; 
            $item->nombres = 'NO HAY REGISTROS'; 
            $item->correo = 'NO HAY REGISTROS';  
            $item->tutem_fechanotificado = 'NO HAY REGISTROS'; 
            $item->tutem_fechanotificado_terna = 'NO HAY REGISTROS';
            $item->tutem_fechanotificado_finales = 'NO HAY REGISTROS';  
            $result[] = $item;
            $this->estado = new Exception_Object(-1,'');
               $this->estado->setLastID(-1);
          }             
        
        }else{
            $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
            $this->estado->setLastID(-2);
        }
    
    try{
    $dbc->closeAll();
    }catch(Exception $e){
    }
    
        } catch (Exception $e) {
    var_dump($e);
           $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
           $this->estado->setLastID(-3);
        }
    
        $resultados = new stdClass();
        $resultados->data =  new stdClass();
    
        $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
        $resultados->data->message = $this->estado->getMessage();
        $resultados->data->estado = $this->estado->getCode();
        $resultados->data->item = $result;
                
        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 
    }
    


    //////////////SELECCIONAR POSTULANTES POR ID tema PARA SEGUIMIENTO////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    public function verpostulantesIdTemaPlanificacion($filtros){

      try {
    
         // $utilscod = new ClsDEaDVUtilFx();
    
        
        $result = array();
        $dataa = new stdClass();
        $dataa->n = 'No registrado';
    
        $get_Dataa = "SELECT DATE(NOW()) as fechagenera, tt.tra_cedula as cal_tra_cedula,CONCAT(UPPER(ct.tra_apellidos),' ',UPPER(ct.tra_nombres)) as tra_nombres,
        ct.tra_celular,ct.tra_correo, tt.tem_codigo as cal_tem_codigo,tc.tem_nombre,
        DATE_FORMAT(tt.tutem_plan_envio_fecha, '%d-%m-%Y') as tutem_plan_envio_fecha,tt.tutem_plan_envio_medio,
        DATE_FORMAT(tt.tutem_plan_devol_fecha, '%d-%m-%Y') as tutem_plan_devol_fecha,tt.tutem_plan_devol_medio,
        DATE_FORMAT(tt.tutem_plan_segui_fecha, '%d-%m-%Y') as tutem_plan_segui_fecha,tt.tutem_plan_segui_medio,
        DATE(tt.tutem_plan_envio_fecha) as envio_fecha,
        DATE(tt.tutem_plan_devol_fecha) as devol_fecha,
        DATE(tt.tutem_plan_segui_fecha) as segui_fecha,
        tt.tutem_plan_segui_observ,
        tt.tutem_codigo,tt.tutem_traid_postulante, ctc.cal_total_postulante,ctc.cal_conv_codigo , tt.tutem_nota_entrevista,tt.tutem_nota_hv,tt.tutem_nota_final,
				
        tutem_plan_envio_resp_caluno,tutem_plan_envio_fecha_caluno,tutem_plan_envio_fecha_calunoh,
        tutem_plan_envio_resp_caldos,tutem_plan_envio_fecha_caldos,tutem_plan_envio_fecha_caldosh,
        tutem_plan_envio_resp_caltres,tutem_plan_envio_fecha_caltres,tutem_plan_envio_fecha_caltresh,
        tutem_plan_envio_resp_calcuatro,tutem_plan_envio_fecha_calcuatro,tutem_plan_envio_fecha_calcuatroh,
        tutem_plan_envio_resp_calcinco,tutem_plan_envio_fecha_calcinco,tutem_plan_envio_fecha_calcincoh,
        tutem_plan_envio_resp_calseis,tutem_plan_envio_fecha_calseis,tutem_plan_envio_fecha_calseish         
        from tutor_tematicas tt, convocatoria_tutor ct, tematicas_convocatoria tc, convocatoria_tutor_calificaciones ctc 
				WHERE tt.tem_codigo=:idTema and tt.tutem_traid_postulante=ct.tra_id and tt.tem_codigo=tc.tem_codigo and ctc.cal_tutem_codigo=tt.tutem_codigo  ORDER BY ctc.cal_total DESC LIMIT 1";
        
        $dbc = $this->getInitDatabase(); //new Database();        
    
        if($dbc->getEstado()->codigo == 0  )
        {
    
          $dbc->query($get_Dataa);
           $dbc->bind(":idTema",$filtros->fidTema); 
          $dbc->execute();         
    
          $tabla = $dbc->getTabla();
    
            if ($dbc->rowCount()>0) {
    
            foreach ($tabla as $row) {
                $item = new stdClass();
                $item->fechagenera = ($row['fechagenera']);
                   $item->identificacion = ($row['cal_tra_cedula']);
                   $item->nombres = ($row['tra_nombres']);

                   $item->tutem_plan_envio_fecha = ($row['tutem_plan_envio_fecha']); 
                   $item->tutem_plan_envio_medio = ($row['tutem_plan_envio_medio']);
                   $item->tutem_plan_devol_fecha = ($row['tutem_plan_devol_fecha']); 
                   $item->tutem_plan_devol_medio = ($row['tutem_plan_devol_medio']); 
                   $item->tutem_plan_segui_fecha = ($row['tutem_plan_segui_fecha']);
                   $item->tutem_plan_segui_medio = ($row['tutem_plan_segui_medio']); 

                   $item->envio_fecha = ($row['envio_fecha']);
                   $item->devol_fecha = ($row['devol_fecha']); 
                   $item->segui_fecha = ($row['segui_fecha']);

                   $item->tutem_plan_segui_observ = ($row['tutem_plan_segui_observ']); 

                   $item->tutem_plan_envio_resp_caluno = ($row['tutem_plan_envio_resp_caluno']);
                   $item->tutem_plan_envio_fecha_caluno = ($row['tutem_plan_envio_fecha_caluno']); 
                   $item->tutem_plan_envio_fecha_calunoh = ($row['tutem_plan_envio_fecha_calunoh']); 
                   $item->tutem_plan_envio_resp_caldos = ($row['tutem_plan_envio_resp_caldos']); 
                   $item->tutem_plan_envio_fecha_caldos = ($row['tutem_plan_envio_fecha_caldos']);
                   $item->tutem_plan_envio_fecha_caldosh = ($row['tutem_plan_envio_fecha_caldosh']);
                   $item->tutem_plan_envio_resp_caltres = ($row['tutem_plan_envio_resp_caltres']); 
                   $item->tutem_plan_envio_fecha_caltres = ($row['tutem_plan_envio_fecha_caltres']);
                   $item->tutem_plan_envio_fecha_caltresh = ($row['tutem_plan_envio_fecha_caltresh']);
                   $item->tutem_plan_envio_resp_calcuatro = ($row['tutem_plan_envio_resp_calcuatro']);
                   $item->tutem_plan_envio_fecha_calcuatro = ($row['tutem_plan_envio_fecha_calcuatro']); 
                   $item->tutem_plan_envio_fecha_calcuatroh = ($row['tutem_plan_envio_fecha_calcuatroh']); 
                   $item->tutem_plan_envio_resp_calcinco = ($row['tutem_plan_envio_resp_calcinco']); 
                   $item->tutem_plan_envio_fecha_calcinco = ($row['tutem_plan_envio_fecha_calcinco']);
                   $item->tutem_plan_envio_fecha_calcincoh = ($row['tutem_plan_envio_fecha_calcincoh']);
                   $item->tutem_plan_envio_resp_calseis = ($row['tutem_plan_envio_resp_calseis']); 
                   $item->tutem_plan_envio_fecha_calseis = ($row['tutem_plan_envio_fecha_calseis']);
                   $item->tutem_plan_envio_fecha_calseish = ($row['tutem_plan_envio_fecha_calseish']);

                   $item->tutem_codigo = ($row['tutem_codigo']); 
                   $item->tutem_traid_postulante = ($row['tutem_traid_postulante']); 
                   $item->cal_conv_codigo = ($row['cal_conv_codigo']);
                   $item->tutem_nota_final = ($row['tutem_nota_final']);
                   $result[] = $item;
            }
            $this->estado = new Exception_Object(1,'');
               $this->estado->setLastID(1);
    
          }else{
            $item = new stdClass();
            $item->fechagenera = 'NO HAY REGISTROS';  
            $item->identificacion = 'NO HAY REGISTROS'; 
            $item->nombres = 'NO HAY REGISTROS'; 
            $item->correo = 'NO HAY REGISTROS';  
            $item->tutem_fechanotificado = 'NO HAY REGISTROS'; 
            $item->tutem_fechanotificado_terna = 'NO HAY REGISTROS';
            $item->tutem_fechanotificado_finales = 'NO HAY REGISTROS';  
            $result[] = $item;
            $this->estado = new Exception_Object(-1,'');
               $this->estado->setLastID(-1);
          }             
        
        }else{
            $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
            $this->estado->setLastID(-2);
        }
    
    try{
    $dbc->closeAll();
    }catch(Exception $e){
    }
    
        } catch (Exception $e) {
    var_dump($e);
           $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
           $this->estado->setLastID(-3);
        }
    
        $resultados = new stdClass();
        $resultados->data =  new stdClass();
    
        $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
        $resultados->data->message = $this->estado->getMessage();
        $resultados->data->estado = $this->estado->getCode();
        $resultados->data->item = $result;
                
        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 
    }
    

     //////////////////ACTUALIZAR NOTIFICADO ENTREVISTA////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
   
public function actualizarnotificadoentrevista($filtros) {
  try
  {

   // $utilscod = new ClsDEaDVUtilFx();

         
   $result = array();
   $dataa = new stdClass();
   $dataa->n = 'No registrado';
   $recordsCount = 0;

   $get_Dataa = "UPDATE tutor_tematicas 
   SET tutem_fecha_entrevista=:tutem_fecha_entrevista, 
	 tutem_fecha_entrevista_asigna=:tutem_fecha_entrevista_asigna,
   tutem_medio_entrevista=:tutem_medio_entrevista,
	 tutem_observacion_entrevista=:tutem_observacion_entrevista,
	 tutem_entrevista_sino=:tutem_entrevista_sino
   WHERE tutem_codigo=:tutem_codigo and tutem_traid_postulante=:tutem_traid_postulante";
   
  
   $dbc = $this->getInitDatabase();

   if ($dbc->getEstado()->codigo == 0) {

        $dbc->query($get_Dataa);

            $dbc->bind(":tutem_fecha_entrevista",$filtros->ftutem_fecha_entrevista);
            $dbc->bind(":tutem_fecha_entrevista_asigna",$filtros->ftutem_fecha_entrevista_asigna);
            $dbc->bind(":tutem_medio_entrevista",$filtros->ftutem_medio_entrevista);
            $dbc->bind(":tutem_observacion_entrevista",$filtros->ftutem_observacion_entrevista);
            $dbc->bind(":tutem_entrevista_sino",$filtros->ftutem_entrevista_sino);
            $dbc->bind(":tutem_codigo",$filtros->ftutem_codigo);
            $dbc->bind(":tutem_traid_postulante",$filtros->ftutem_traid_postulante);
        $dbc->execute();

    // $tabla = $dbc->getTabla();

     $recordsID = $dbc->lastId();

     if ($recordsID == 0) {

       $this->estado = new Exception_Object(10012, 'Se ha actualizado correctamente el registro');
       $this->estado->setLastID($recordsID);
      } else {
       # code...
       echo($recordsID);
       $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro');
       $this->estado->setLastID(-2);
      }

   } else {
    $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro, vuelva a intentarlo mas tarde.');
    $this->estado->setLastID(-3);
   }

  } catch (Exception $e) {
   var_dump($e);
   $this->estado = new Exception_Object(60012002, 'ha ocurrido un error grave comuniquese con el admnistrador.');
   $this->estado->setLastID(-1);
  }

  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }

  $resultados = new stdClass();
  $resultados->data = new stdClass();

  $resultados->data->success = $this->estado->getLastID() <= -1 ? false : true;
  $resultados->data->message = $this->estado->getMessage();
  $resultados->data->estado = $this->estado->getCode();
  $resultados->data->item = $result;
  $resultados->data->rcount = $recordsCount;
   

        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 

 }


      //////////////////ACTUALIZAR NOTA ENTREVISTA////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
   
public function actualizarnotaentrevista($filtros) {
  try
  {

   // $utilscod = new ClsDEaDVUtilFx();

         
   $result = array();
   $dataa = new stdClass();
   $dataa->n = 'No registrado';
   $recordsCount = 0;

   $get_Dataa = "UPDATE tutor_tematicas 
   SET tutem_nota_entrevista=:tutem_nota_entrevista, 
	 tutem_fecha_notaentrevista=:tutem_fecha_notaentrevista,
   tutem_medio_calificacion=:tutem_medio_calificacion,
	 tutem_observacion_nota_entrevista=:tutem_observacion_nota_entrevista,
	 tutem_nota_final=:tutem_nota_final,
   tutem_nota_hv=:tutem_nota_hv
   WHERE tutem_codigo=:tutem_codigo and tutem_traid_postulante=:tutem_traid_postulante";
   
  
   $dbc = $this->getInitDatabase();

   if ($dbc->getEstado()->codigo == 0) {

        $dbc->query($get_Dataa);

            $dbc->bind(":tutem_nota_entrevista",$filtros->ftutem_nota_entrevista);
            $dbc->bind(":tutem_fecha_notaentrevista",$filtros->ftutem_fecha_notaentrevista);
            $dbc->bind(":tutem_medio_calificacion",$filtros->ftutem_medio_calificacion);
            $dbc->bind(":tutem_observacion_nota_entrevista",$filtros->ftutem_observacion_nota_entrevista);
            $dbc->bind(":tutem_nota_final",$filtros->ftutem_nota_final);
            $dbc->bind(":tutem_nota_hv",$filtros->ftutem_nota_hv);
            $dbc->bind(":tutem_codigo",$filtros->ftutem_codigo);
            $dbc->bind(":tutem_traid_postulante",$filtros->ftutem_traid_postulante);
        $dbc->execute();

    // $tabla = $dbc->getTabla();

     $recordsID = $dbc->lastId();

     if ($recordsID == 0) {

       $this->estado = new Exception_Object(10012, 'Se ha actualizado correctamente el registro');
       $this->estado->setLastID($recordsID);
      } else {
       # code...
       echo($recordsID);
       $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro');
       $this->estado->setLastID(-2);
      }

   } else {
    $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro, vuelva a intentarlo mas tarde.');
    $this->estado->setLastID(-3);
   }

  } catch (Exception $e) {
   var_dump($e);
   $this->estado = new Exception_Object(60012002, 'ha ocurrido un error grave comuniquese con el admnistrador.');
   $this->estado->setLastID(-1);
  }

  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }

  $resultados = new stdClass();
  $resultados->data = new stdClass();

  $resultados->data->success = $this->estado->getLastID() <= -1 ? false : true;
  $resultados->data->message = $this->estado->getMessage();
  $resultados->data->estado = $this->estado->getCode();
  $resultados->data->item = $result;
  $resultados->data->rcount = $recordsCount;
   

        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 

 }


       //////////////////ACTUALIZAR NOTA ENTREVISTA////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
   
public function actualizarnotasentrevistahv($filtros) {
  try
  {

   // $utilscod = new ClsDEaDVUtilFx();

         
   $result = array();
   $dataa = new stdClass();
   $dataa->n = 'No registrado';
   $recordsCount = 0;

   $get_Dataa = "UPDATE convocatoria_tutor_calificaciones 
   SET cal_dom_tem_entrev=:cal_dom_tem_entrev, 
	 cal_dom_aula_entrev=:cal_dom_aula_entrev,
   cal_hab_bland_entrev=:cal_hab_bland_entrev,
	 cal_obs_entrev=:cal_obs_entrev,
	 cal_tot_entrev=:cal_tot_entrev,
	 cal_total=:cal_total
   WHERE cal_tutem_codigo=:cal_tutem_codigo and tutem_traid_postulante=:tutem_traid_postulante";
   
  
   $dbc = $this->getInitDatabase();

   if ($dbc->getEstado()->codigo == 0) {

        $dbc->query($get_Dataa);

            $dbc->bind(":cal_dom_tem_entrev",$filtros->fcal_dom_tem_entrev);
            $dbc->bind(":cal_dom_aula_entrev",$filtros->fcal_dom_aula_entrev);
            $dbc->bind(":cal_hab_bland_entrev",$filtros->fcal_hab_bland_entrev);
            $dbc->bind(":cal_obs_entrev",$filtros->fcal_obs_entrev);
            $dbc->bind(":cal_tot_entrev",$filtros->fcal_tot_entrev);
            $dbc->bind(":cal_total",$filtros->fcal_total);
            $dbc->bind(":cal_tutem_codigo",$filtros->fcal_tutem_codigo);
            $dbc->bind(":tutem_traid_postulante",$filtros->ftutem_traid_postulante);
        $dbc->execute();

    // $tabla = $dbc->getTabla();

     $recordsID = $dbc->lastId();

     if ($recordsID == 0) {

       $this->estado = new Exception_Object(10012, 'Se ha actualizado correctamente el registro');
       $this->estado->setLastID($recordsID);
      } else {
       # code...
       echo($recordsID);
       $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro');
       $this->estado->setLastID(-2);
      }

   } else {
    $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro, vuelva a intentarlo mas tarde.');
    $this->estado->setLastID(-3);
   }

  } catch (Exception $e) {
   var_dump($e);
   $this->estado = new Exception_Object(60012002, 'ha ocurrido un error grave comuniquese con el admnistrador.');
   $this->estado->setLastID(-1);
  }

  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }

  $resultados = new stdClass();
  $resultados->data = new stdClass();

  $resultados->data->success = $this->estado->getLastID() <= -1 ? false : true;
  $resultados->data->message = $this->estado->getMessage();
  $resultados->data->estado = $this->estado->getCode();
  $resultados->data->item = $result;
  $resultados->data->rcount = $recordsCount;
   

        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 

 }

        //////////////////ACTUALIZAR NOTA ENTREVISTA RECALIFICAR////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
   
public function actualizarnotashvRecalf($filtros) {
  try
  {

   // $utilscod = new ClsDEaDVUtilFx();

         
   $result = array();
   $dataa = new stdClass();
   $dataa->n = 'No registrado';
   $recordsCount = 0;

   $get_Dataa = "UPDATE tutor_tematicas 
   SET tutem_nota_hv=:tutem_nota_hv, 
	 tutem_nota_final=:tutem_nota_final
   WHERE tutem_codigo=:tutem_codigo";
   
  
   $dbc = $this->getInitDatabase();

   if ($dbc->getEstado()->codigo == 0) {

        $dbc->query($get_Dataa);

            $dbc->bind(":tutem_nota_hv",$filtros->ftutem_nota_hv);
            $dbc->bind(":tutem_nota_final",$filtros->ftutem_nota_final);
            $dbc->bind(":tutem_codigo",$filtros->ftutem_codigo);
        $dbc->execute();

    // $tabla = $dbc->getTabla();

     $recordsID = $dbc->lastId();

     if ($recordsID == 0) {

       $this->estado = new Exception_Object(10012, 'Se ha actualizado correctamente el registro');
       $this->estado->setLastID($recordsID);
      } else {
       # code...
       echo($recordsID);
       $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro');
       $this->estado->setLastID(-2);
      }

   } else {
    $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro, vuelva a intentarlo mas tarde.');
    $this->estado->setLastID(-3);
   }

  } catch (Exception $e) {
   var_dump($e);
   $this->estado = new Exception_Object(60012002, 'ha ocurrido un error grave comuniquese con el admnistrador.');
   $this->estado->setLastID(-1);
  }

  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }

  $resultados = new stdClass();
  $resultados->data = new stdClass();

  $resultados->data->success = $this->estado->getLastID() <= -1 ? false : true;
  $resultados->data->message = $this->estado->getMessage();
  $resultados->data->estado = $this->estado->getCode();
  $resultados->data->item = $result;
  $resultados->data->rcount = $recordsCount;
   

        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 

 }




      //////////////////ACTUALIZAR NOTIFICADO ENTREVISTA////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
   
public function actualizarEnvio($filtros) {
  try
  {

   // $utilscod = new ClsDEaDVUtilFx();
    
         
   $result = array();
   $dataa = new stdClass();
   $dataa->n = 'No registrado';
   $recordsCount = 0;

   $get_Dataa = "UPDATE tutor_tematicas 
   SET tutem_plan_envio_fecha=:tutem_plan_envio_fecha,
   tutem_plan_envio_medio=:tutem_plan_envio_medio,
   tutem_plan_envio_resp_caluno=:tutem_plan_envio_resp_caluno,
   tutem_plan_envio_fecha_caluno=:tutem_plan_envio_fecha_caluno,
   tutem_plan_envio_fecha_calunoh=:tutem_plan_envio_fecha_calunoh,
   tutem_plan_envio_resp_caldos=:tutem_plan_envio_resp_caldos,
   tutem_plan_envio_fecha_caldos=:tutem_plan_envio_fecha_caldos,
   tutem_plan_envio_fecha_caldosh=:tutem_plan_envio_fecha_caldosh,
   tutem_plan_envio_resp_caltres=:tutem_plan_envio_resp_caltres,
   tutem_plan_envio_fecha_caltres=:tutem_plan_envio_fecha_caltres,
   tutem_plan_envio_fecha_caltresh=:tutem_plan_envio_fecha_caltresh,
   tutem_plan_envio_resp_calcuatro=:tutem_plan_envio_resp_calcuatro,
   tutem_plan_envio_fecha_calcuatro=:tutem_plan_envio_fecha_calcuatro,
   tutem_plan_envio_fecha_calcuatroh=:tutem_plan_envio_fecha_calcuatroh,
   tutem_plan_envio_resp_calcinco=:tutem_plan_envio_resp_calcinco,
   tutem_plan_envio_fecha_calcinco=:tutem_plan_envio_fecha_calcinco,
   tutem_plan_envio_fecha_calcincoh=:tutem_plan_envio_fecha_calcincoh,
   tutem_plan_envio_resp_calseis=:tutem_plan_envio_resp_calseis,
   tutem_plan_envio_fecha_calseis=:tutem_plan_envio_fecha_calseis,
   tutem_plan_envio_fecha_calseish=:tutem_plan_envio_fecha_calseish
   WHERE tutem_codigo=:tutem_codigo and tutem_traid_postulante=:tutem_traid_postulante";
   
  
   $dbc = $this->getInitDatabase();

   if ($dbc->getEstado()->codigo == 0) {

        $dbc->query($get_Dataa);

            $dbc->bind(":tutem_plan_envio_fecha",$filtros->ftutem_plan_envio_fecha);
            $dbc->bind(":tutem_plan_envio_medio",$filtros->ftutem_plan_envio_medio);

            $dbc->bind(":tutem_plan_envio_resp_caluno",$filtros->ftutem_plan_envio_resp_caluno);
            $dbc->bind(":tutem_plan_envio_fecha_caluno",$filtros->ftutem_plan_envio_fecha_caluno);
            $dbc->bind(":tutem_plan_envio_fecha_calunoh",$filtros->ftutem_plan_envio_fecha_calunoh);
            
            $dbc->bind(":tutem_plan_envio_resp_caldos",$filtros->ftutem_plan_envio_resp_caldos);
            $dbc->bind(":tutem_plan_envio_fecha_caldos",$filtros->ftutem_plan_envio_fecha_caldos);
            $dbc->bind(":tutem_plan_envio_fecha_caldosh",$filtros->ftutem_plan_envio_fecha_caldosh);

            $dbc->bind(":tutem_plan_envio_resp_caltres",$filtros->ftutem_plan_envio_resp_caltres);
            $dbc->bind(":tutem_plan_envio_fecha_caltres",$filtros->ftutem_plan_envio_fecha_caltres);
            $dbc->bind(":tutem_plan_envio_fecha_caltresh",$filtros->ftutem_plan_envio_fecha_caltresh);

            $dbc->bind(":tutem_plan_envio_resp_calcuatro",$filtros->ftutem_plan_envio_resp_calcuatro);
            $dbc->bind(":tutem_plan_envio_fecha_calcuatro",$filtros->ftutem_plan_envio_fecha_calcuatro);
            $dbc->bind(":tutem_plan_envio_fecha_calcuatroh",$filtros->ftutem_plan_envio_fecha_calcuatroh);

            $dbc->bind(":tutem_plan_envio_resp_calcinco",$filtros->ftutem_plan_envio_resp_calcinco);
            $dbc->bind(":tutem_plan_envio_fecha_calcinco",$filtros->ftutem_plan_envio_fecha_calcinco);
            $dbc->bind(":tutem_plan_envio_fecha_calcincoh",$filtros->ftutem_plan_envio_fecha_calcincoh);

            $dbc->bind(":tutem_plan_envio_resp_calseis",$filtros->ftutem_plan_envio_resp_calseis);
            $dbc->bind(":tutem_plan_envio_fecha_calseis",$filtros->ftutem_plan_envio_fecha_calseis);
            $dbc->bind(":tutem_plan_envio_fecha_calseish",$filtros->ftutem_plan_envio_fecha_calseish);
            
            $dbc->bind(":tutem_codigo",$filtros->ftutem_codigo);
            $dbc->bind(":tutem_traid_postulante",$filtros->ftutem_traid_postulante);
        $dbc->execute();

    // $tabla = $dbc->getTabla();

     $recordsID = $dbc->lastId();

     if ($recordsID == 0) {

       $this->estado = new Exception_Object(10012, 'Se ha actualizado correctamente el registro');
       $this->estado->setLastID($recordsID);
      } else {
       # code...
       echo($recordsID);
       $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro');
       $this->estado->setLastID(-2);
      }

   } else {
    $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro, vuelva a intentarlo mas tarde.');
    $this->estado->setLastID(-3);
   }

  } catch (Exception $e) {
   var_dump($e);
   $this->estado = new Exception_Object(60012002, 'ha ocurrido un error grave comuniquese con el admnistrador.');
   $this->estado->setLastID(-1);
  }

  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }

  $resultados = new stdClass();
  $resultados->data = new stdClass();

  $resultados->data->success = $this->estado->getLastID() <= -1 ? false : true;
  $resultados->data->message = $this->estado->getMessage();
  $resultados->data->estado = $this->estado->getCode();
  $resultados->data->item = $result;
  $resultados->data->rcount = $recordsCount;
   

        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 

 }


       //////////////////ACTUALIZAR NOTIFICADO ENTREVISTA////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
   
public function actualizarEnvioHasta($filtros) {
  try
  {

   // $utilscod = new ClsDEaDVUtilFx();
    
         
   $result = array();
   $dataa = new stdClass();
   $dataa->n = 'No registrado';
   $recordsCount = 0;

   $get_Dataa = "UPDATE tutor_tematicas 
   SET tutem_plan_envio_fecha_calunoh=:tutem_plan_envio_fecha_calunoh,
   tutem_plan_envio_fecha_caldosh=:tutem_plan_envio_fecha_caldosh
   WHERE tutem_codigo=:tutem_codigo and tutem_traid_postulante=:tutem_traid_postulante";
   
  
   $dbc = $this->getInitDatabase();

   if ($dbc->getEstado()->codigo == 0) {

        $dbc->query($get_Dataa);

            $dbc->bind(":tutem_plan_envio_fecha_calunoh",$filtros->ftutem_plan_envio_fecha_calunoh);          
            $dbc->bind(":tutem_plan_envio_fecha_caldosh",$filtros->ftutem_plan_envio_fecha_caldosh);                      
            $dbc->bind(":tutem_codigo",$filtros->ftutem_codigo);
            $dbc->bind(":tutem_traid_postulante",$filtros->ftutem_traid_postulante);
        $dbc->execute();

    // $tabla = $dbc->getTabla();

     $recordsID = $dbc->lastId();

     if ($recordsID == 0) {

       $this->estado = new Exception_Object(10012, 'Se ha actualizado correctamente el registro');
       $this->estado->setLastID($recordsID);
      } else {
       # code...
       echo($recordsID);
       $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro');
       $this->estado->setLastID(-2);
      }

   } else {
    $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro, vuelva a intentarlo mas tarde.');
    $this->estado->setLastID(-3);
   }

  } catch (Exception $e) {
   var_dump($e);
   $this->estado = new Exception_Object(60012002, 'ha ocurrido un error grave comuniquese con el admnistrador.');
   $this->estado->setLastID(-1);
  }

  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }

  $resultados = new stdClass();
  $resultados->data = new stdClass();

  $resultados->data->success = $this->estado->getLastID() <= -1 ? false : true;
  $resultados->data->message = $this->estado->getMessage();
  $resultados->data->estado = $this->estado->getCode();
  $resultados->data->item = $result;
  $resultados->data->rcount = $recordsCount;
   

        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 

 }


       //////////////////ACTUALIZAR DEVOLUCION////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
   
public function actualizarDevolucion($filtros) {
  try
  {

   // $utilscod = new ClsDEaDVUtilFx();

         
   $result = array();
   $dataa = new stdClass();
   $dataa->n = 'No registrado';
   $recordsCount = 0;

   $get_Dataa = "UPDATE tutor_tematicas 
   SET tutem_plan_devol_fecha=:tutem_plan_devol_fecha,
   tutem_plan_devol_medio=:tutem_plan_devol_medio
   WHERE tutem_codigo=:tutem_codigo and tutem_traid_postulante=:tutem_traid_postulante";
   
  
   $dbc = $this->getInitDatabase();

   if ($dbc->getEstado()->codigo == 0) {

        $dbc->query($get_Dataa);

            $dbc->bind(":tutem_plan_devol_fecha",$filtros->ftutem_plan_devol_fecha);
            $dbc->bind(":tutem_plan_devol_medio",$filtros->ftutem_plan_devol_medio);
            $dbc->bind(":tutem_codigo",$filtros->ftutem_codigo);
            $dbc->bind(":tutem_traid_postulante",$filtros->ftutem_traid_postulante);
        $dbc->execute();

    // $tabla = $dbc->getTabla();

     $recordsID = $dbc->lastId();

     if ($recordsID == 0) {

       $this->estado = new Exception_Object(10012, 'Se ha actualizado correctamente el registro');
       $this->estado->setLastID($recordsID);
      } else {
       # code...
       echo($recordsID);
       $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro');
       $this->estado->setLastID(-2);
      }

   } else {
    $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro, vuelva a intentarlo mas tarde.');
    $this->estado->setLastID(-3);
   }

  } catch (Exception $e) {
   var_dump($e);
   $this->estado = new Exception_Object(60012002, 'ha ocurrido un error grave comuniquese con el admnistrador.');
   $this->estado->setLastID(-1);
  }

  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }

  $resultados = new stdClass();
  $resultados->data = new stdClass();

  $resultados->data->success = $this->estado->getLastID() <= -1 ? false : true;
  $resultados->data->message = $this->estado->getMessage();
  $resultados->data->estado = $this->estado->getCode();
  $resultados->data->item = $result;
  $resultados->data->rcount = $recordsCount;
   

        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 

 }


           //////////////////ACTUALIZAR SEGUIMIENTO////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
   
public function actualizarSeguimiento($filtros) {
  try
  {

   // $utilscod = new ClsDEaDVUtilFx();

         
   $result = array();
   $dataa = new stdClass();
   $dataa->n = 'No registrado';
   $recordsCount = 0;

   $get_Dataa = "UPDATE tutor_tematicas 
   SET tutem_plan_segui_fecha=:tutem_plan_segui_fecha,
   tutem_plan_segui_medio=:tutem_plan_segui_medio,
   tutem_plan_segui_observ=:tutem_plan_segui_observ
   WHERE tutem_codigo=:tutem_codigo and tutem_traid_postulante=:tutem_traid_postulante";
   
  
   $dbc = $this->getInitDatabase();

   if ($dbc->getEstado()->codigo == 0) {

        $dbc->query($get_Dataa);

            $dbc->bind(":tutem_plan_segui_fecha",$filtros->ftutem_plan_segui_fecha);
            $dbc->bind(":tutem_plan_segui_medio",$filtros->ftutem_plan_segui_medio);
            $dbc->bind(":tutem_plan_segui_observ",$filtros->ftutem_plan_segui_observ);
            $dbc->bind(":tutem_codigo",$filtros->ftutem_codigo);
            $dbc->bind(":tutem_traid_postulante",$filtros->ftutem_traid_postulante);
        $dbc->execute();

    // $tabla = $dbc->getTabla();

     $recordsID = $dbc->lastId();

     if ($recordsID == 0) {

       $this->estado = new Exception_Object(10012, 'Se ha actualizado correctamente el registro');
       $this->estado->setLastID($recordsID);
      } else {
       # code...
       echo($recordsID);
       $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro');
       $this->estado->setLastID(-2);
      }

   } else {
    $this->estado = new Exception_Object(10012, 'No fue posible actualizar el registro, vuelva a intentarlo mas tarde.');
    $this->estado->setLastID(-3);
   }

  } catch (Exception $e) {
   var_dump($e);
   $this->estado = new Exception_Object(60012002, 'ha ocurrido un error grave comuniquese con el admnistrador.');
   $this->estado->setLastID(-1);
  }

  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }

  $resultados = new stdClass();
  $resultados->data = new stdClass();

  $resultados->data->success = $this->estado->getLastID() <= -1 ? false : true;
  $resultados->data->message = $this->estado->getMessage();
  $resultados->data->estado = $this->estado->getCode();
  $resultados->data->item = $result;
  $resultados->data->rcount = $recordsCount;
   

        try {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
            echo json_encode($resultados);
          }else{
            return $resultados;
          }
        } catch (Exception $e) {
          if ($this->isHTML == true) {
            header('Content-type: application/json');
           // echo json_encode($e);
          }else{
            return $e;
          }          
        } 

 }



  //////////////ENVIAR CORREO TERNA////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  public function notificarNoganador($filtros){

    try {
  
       // $utilscod = new ClsDEaDVUtilFx();
  
      
      $result = array();
      $result1 = array();
      $dataa = new stdClass();
      $dataa->n = 'No registrado';
  
      $get_Dataa = "(SELECT CONCAT(UPPER(ct.tra_apellidos),' ',UPPER(ct.tra_nombres)) AS tra_nombres, ct.tra_correo, ctc.cal_total_postulante, :nombretema AS tematica,ctc.cal_total 
      FROM convocatoria_tutor_calificaciones ctc, tematicas_convocatoria tc,convocatoria_tutor ct 
      WHERE ctc.cal_tem_codigo=tc.tem_codigo AND ct.tra_id=tutem_traid_postulante AND ctc.cal_tem_codigo=:id ORDER BY ctc.cal_total DESC LIMIT 1,1)
      UNION
      (SELECT CONCAT(UPPER(ct.tra_apellidos),' ',UPPER(ct.tra_nombres)) AS tra_nombres, ct.tra_correo, ctc.cal_total_postulante, :nombretema AS tematica,ctc.cal_total 
      FROM convocatoria_tutor_calificaciones ctc, tematicas_convocatoria tc,convocatoria_tutor ct 
      WHERE ctc.cal_tem_codigo=tc.tem_codigo AND ct.tra_id=tutem_traid_postulante AND ctc.cal_tem_codigo=:id ORDER BY ctc.cal_total DESC LIMIT 2,1)";
      
      $dbc = $this->getInitDatabase(); //new Database();        
  
      if($dbc->getEstado()->codigo == 0  )
      {
  
        $dbc->query($get_Dataa);
         $dbc->bind(":id",$filtros->fid);
         $dbc->bind(":nombretema",$filtros->fnombretema);
        $dbc->execute();         
  
        $tabla = $dbc->getTabla();
  
          if ($dbc->rowCount()>0) {
  
          foreach ($tabla as $row) {
           
              $item = new stdClass();
              $correos=($row['tra_correo']);
              $item->correo = ($row['tra_correo']);
              $tematica = ($row['tematica']);
              $postulantenombre = ($row['tra_nombres']);
              $result[] = $item;
              $result1[] = $correos;
          }
          $this->estado = new Exception_Object(1,'');
          $this->estado->setLastID(1);
        }else{
          $item = new stdClass();
          $item->correo = 'NO HAY REGISTROS';               
          $result[] = $item;
          $this->estado = new Exception_Object(-1,'');
             $this->estado->setLastID(-1);
        }             
      
      }else{
          $this->estado = new Exception_Object(-2,'Error no es posible abrir la conexión.');
          $this->estado->setLastID(-2);
      }
  
  try{
  $dbc->closeAll();
  }catch(Exception $e){
  }
  
      } catch (Exception $e) {
  var_dump($e);
         $this->estado = new Exception_Object(-3,'No es posible leer los datos requeridos.');
         $this->estado->setLastID(-3);
      }
  
      $resultados = new stdClass();
      $resultados->data =  new stdClass();
  
      $resultados->data->success = $this->estado->getLastID() >= 1 ? True: false;
      $resultados->data->message = $this->estado->getMessage();
      $resultados->data->estado = $this->estado->getCode();
      $resultados->data->item = $result;
      require 'PHPMailer/Exception.php';
      require 'PHPMailer/PHPMailer.php';
      require 'PHPMailer/SMTP.php';
      $mail = new PHPMailer(true);
      $get_Dataa = "SELECT INGRESO_DOMINIO,INGRESO_USUARIO,INGRESO_CLAVE,INGRESO_NOMBRE_PLATAFORMA FROM ingresos WHERE INGRESO_NOMBRE_PLATAFORMA='CorreoPostulacion'";
      $dbc = $this->getInitDatabase(); //new Database();     
      $dbc->query($get_Dataa);
            $dbc->execute();
            $tabla = $dbc->getTabla();
            if ($dbc->rowCount()>0) {
  
              foreach ($tabla as $row) {
                  $item = new stdClass();
                  $item->dominio = ($row['INGRESO_DOMINIO']);
                  $item->ingresousuario = ($row['INGRESO_USUARIO']);
                  $item->ingresoclave = ($row['INGRESO_CLAVE']);
                  $item->ingresoplataforma = ($row['INGRESO_NOMBRE_PLATAFORMA']);
              //    $result[] = $item;
              $this->estado = new Exception_Object(1,'');
              $this->estado->setLastID(1);
            
      try {
          //Server settings
          $mail->SMTPDebug = 0;                      //Enable verbose debug output
          $mail->isSMTP();                                            //Send using SMTP
          $mail->Host       = ($row['INGRESO_DOMINIO']);                     //Set the SMTP server to send through
          $mail->SMTPAuth   = true;                                   //Enable SMTP authentication
          $mail->Username   = ($row['INGRESO_USUARIO']);                     //SMTP username
          $mail->Password   = ($row['INGRESO_CLAVE']);                               //SMTP password
          $mail->SMTPSecure = 'tls';            //Enable implicit TLS encryption
          $mail->Port       = 587;                                    //TCP port to connect to; use 587 if you have set `SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS`
      
          //Recipients
          $mail->setFrom(($row['INGRESO_USUARIO']), 'Agradecimiento DEADV');
          $mail->AddCC('plataformasdeadv@uta.edu.ec');
          $emails=$resultados->data->correos=$result1;    //Add a recipient
          for($i = 0; $i < count($emails); $i++) {
            $mail->addBCC($emails[$i]);
            
        }
          //Content
          $tema=$filtros->fnombretema;
          $mail->isHTML(true); 
          $mail->AddEmbeddedImage(__DIR__ . '/firma_Jessi.gif', 'firma_Jessi');                                     //Set email format to HTML
          $mail->Subject = 'DEaDV - Agradecimiento';
          $mail->Body    = utf8_decode("
          Estimad@ Postulante,<br><br><p style='text-align: justify !important;'> Reciba un cordial y atento saludo de parte de la <b>Dirección de Educación Continua, a Distancia y Virtual (DEaDV) de la Universidad Técnica de Ambato</b>, 
          queremos expresarle nuestro más sincero agradecimiento por su postulación en la temática: 
            <b>".$tema."</b>, hemos valorado enormemente su experiencia, conocimientos y el entusiasmo demostrado durante el proceso de selección.<br>
            Apreciamos el tiempo y esfuerzo dedicado a esta postulación y esperamos poder trabajar con usted en una próxima ocasión.</p>
            
            <p style='text-align: justify !important;'>Si bien en esta ocasión hemos optado por otro candidato, queremos destacar que su perfil es altamente valioso y acorde a nuestros 
            estándares de calidad, por lo que nos gustaría mantenernos en contacto para futuras oportunidades en próximos eventos de capacitación, 
            en dónde estamos seguros de que su experticia será de gran aporte.</p>

            <b style='text-align: center !important;'><i>Porque la educación continua debe ser de calidad...!!!<i></b><br><br>
            <b>Atentamente,</b><br>
      <img src='cid:firma_Jessi' style='width: 100%;'> 
            ");
      
          $mail->send();
      } catch (Exception $e) {
          echo "NO se ha enviado el correo: {$mail->ErrorInfo}";
      }
    }
  
  }
      try {
        if ($this->isHTML == true) {
          header('Content-type: application/json');
          echo json_encode($resultados);
        }else{
          return $resultados;
        }
      } catch (Exception $e) {
        if ($this->isHTML == true) {
          header('Content-type: application/json');
         // echo json_encode($e);
        }else{
          return $e;
        }          
      } 
  }




}//fin







    ?>