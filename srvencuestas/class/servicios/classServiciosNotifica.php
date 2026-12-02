<?php
include_once PAGE_URL . '/class/config.php';
include_once PAGE_URL . '/class/exception_object.php';
include_once PAGE_URL . '/Database/databasev2.php';
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;
class classServiciosNotifica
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


//////////////SELECCIONAR POR ID////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
public function getDocumentospostu($filtros){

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




}//fin







    ?>