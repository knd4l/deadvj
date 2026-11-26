Markdown# Sistema de Gestión de Formatos – DEaDV (UTA)

Plataforma web integral desarrollada para la **Dirección de Educación a Distancia y Virtual (DEaDV)** de la **Universidad Técnica de Ambato (UTA)**. El sistema digitaliza, administra y genera reportes en PDF de los distintos formatos académicos, administrativos, de difusión y contratación asociados a cursos y programas de posgrado.

---

## Arquitectura y Stack Tecnológico

El proyecto está dividido en una arquitectura cliente-servidor desacoplada:

* **Frontend (`Frontend/SistemaFormatos`):**
  * **Framework:** Angular 13 (`~13.0.0`) con TypeScript (`~4.4.3`) y Bootstrap 5.
  * **Autenticación y Seguridad:** Soporte para Microsoft Entra ID / Azure AD (`@azure/msal-angular`), Auth0 (`@auth0/auth0-angular`), manejo de cookies (`ngx-cookie-service`), cifrado (`crypto-js`) y guardas de ruta (`VigilanteGuard`).
  * **Generación de Documentos:** Exportación de reportes y formatos oficiales en PDF desde el cliente mediante `pdfmake`.
  * **UI/UX:** Alertas interactivas con `SweetAlert2` y paginación de tablas con `ngx-pagination`.
* **Backend (`Backend/srvformatos`):**
  * **Lenguaje:** PHP nativo (arquitectura orientada a servicios mediante enrutador JSON `index.php` y `classServiciosFormatos.php`).
  * **Base de Datos:** MySQL / MariaDB conectado mediante PDO (`Database/databasev2.php`) con esquema evolutivo gestionado a través de 35 scripts de migración SQL (`Database/migrations/`).
  * **Gestión de Archivos:** Endpoint dedicado (`DocumentosPostulacion/subirArchivo.php`) para la recepción y almacenamiento de anexos en formato PDF[cite: 1].

---

## Estructura del Proyecto

```text
deadvj-master/
├── Backend/
│   └── srvformatos/
│       ├── class/
│       │   ├── config.php                     # Credenciales de conexión a BD
│       │   ├── exception_object.php           # Manejo estructurado de errores
│       │   └── servicios/
│       │       └── classServiciosFormatos.php # Lógica de negocio y consultas SQL
│       ├── Database/
│       │   ├── databasev2.php                 # Capa de acceso a datos (PDO)
│       │   └── migrations/                    # Scripts SQL incrementales (001 a 035)
│       ├── DocumentosPostulacion/
│       │   ├── subirArchivo.php               # API de carga de anexos PDF
│       │   └── uploads/                       # Repositorio de archivos PDF cargados
│       ├── manager/
│       │   └── managerservicios.php           # Orquestador de peticiones
│       ├── appconfig.php                      # Rutas base y URLs del entorno
│       └── index.php                          # Punto de entrada API REST/JSON
└── Frontend/
    └── SistemaFormatos/
        ├── src/
        │   ├── app/
        │   │   ├── componentes/               # Vistas de formularios, visualización y usuarios
        │   │   ├── servicios/                 # Comunicación HTTP (auth, formularios, módulos, users)
        │   │   ├── app-routing.module.ts      # Definición de rutas protegidas
        │   │   └── vigilante.guard.ts         # Control de acceso por sesión
        │   ├── assets/                        # Recursos gráficos, banners institucionales y estilos
        │   └── environments/                  # Configuración de entornos (dev / prod)
        ├── angular.json
        └── package.json
Módulos y Formatos SoportadosEl sistema contempla tanto la creación/edición como la vista previa e impresión (*ver) de los siguientes instrumentos institucionales:FormatoDescripción / Alcance (según esquema y componentes)Componentes AngularFormato 1Registro general de cursos/programas, modalidades, presupuesto y carga de anexos PDF.formatouno, formatounoverFormato 5Gestión académica y estructura de módulos.formatocinco, formatocincoverFormato 6Planificación jerárquica de contenidos, cursos y módulos.formatoseis, formatoseisverFormato 9Registro y seguimiento académico/administrativo.formatonueve, formatonueveverFormato 10Gestión de licencias y datos de contacto.formatodiezFormato 13Planificación de difusión, medios UTA, página web, redes sociales y videos promocionales.formatotrece, formatotreceverFormato 32Notificaciones de grupo, medios múltiples, observaciones y seguimiento de cursos.formatotreintaydos, formatotreintaydosverContratosCreación y visualización de contratos vinculados al sistema.crearcontrato, vercontratoAdministraciónGestión de usuarios, perfiles, directores y permisos de sistema.usuarios, usuariosistema, miperfilRequisitos PreviosServidor Web y Backend: PHP 7.4 o superior (con extensión pdo_mysql habilitada) y Apache/Nginx.Base de Datos: MySQL 5.7+ o MariaDB 10.3+.Frontend: Node.js (v14 o v16 recomendada para Angular 13) y npm.Instalación y Configuración1. Base de DatosCree una base de datos en MySQL llamada deadv_formatos (con cotejamiento utf8_spanish2_ci).Importe el esquema base de la aplicación y ejecute secuencialmente los scripts ubicados en Backend/srvformatos/Database/migrations/ (del 001 al 035).2. Backend (srvformatos)Copie la carpeta Backend/srvformatos en el directorio público de su servidor web (por ejemplo, /var/www/html/srvformatos o htdocs/srvformatos).Configure las credenciales de conexión en Backend/srvformatos/class/config.php (DB_HOST, DB_USER, DB_PASS, DB_NAME).Ajuste las constantes PAGE_URL y WEBPAGE_URL en Backend/srvformatos/appconfig.php según el dominio o entorno local.Asegúrese de que el directorio Backend/srvformatos/DocumentosPostulacion/uploads/ cuente con permisos de escritura (0775) para el servidor web.3. Frontend (SistemaFormatos)Navegue al directorio del cliente:Bashcd Frontend/SistemaFormatos
Instale las dependencias del proyecto:Bashnpm install
Verifique las URLs de conexión hacia el backend en los servicios (src/app/servicios/) y la configuración de entorno en src/environments/.Inicie el servidor de desarrollo:Bashnpm start
La aplicación estará disponible en http://localhost:4200/.Despliegue a ProducciónPara compilar el frontend optimizado para producción:Bashcd Frontend/SistemaFormatos
npm run build


Módulos y Formatos SoportadosEl sistema contempla tanto la creación/edición como la vista previa e impresión (*ver) de los siguientes instrumentos institucionales:FormatoDescripción / Alcance (según esquema y componentes)Componentes AngularFormato 1Registro general de cursos/programas, modalidades, presupuesto y carga de anexos PDF.formatouno, formatounoverFormato 5Gestión académica y estructura de módulos.formatocinco, formatocincoverFormato 6Planificación jerárquica de contenidos, cursos y módulos.formatoseis, formatoseisverFormato 9Registro y seguimiento académico/administrativo.formatonueve, formatonueveverFormato 10Gestión de licencias y datos de contacto.formatodiezFormato 13Planificación de difusión, medios UTA, página web, redes sociales y videos promocionales.formatotrece, formatotreceverFormato 32Notificaciones de grupo, medios múltiples, observaciones y seguimiento de cursos.formatotreintaydos, formatotreintaydosverContratosCreación y visualización de contratos vinculados al sistema.crearcontrato, vercontratoAdministraciónGestión de usuarios, perfiles, directores y permisos de sistema.usuarios, usuariosistema, miperfilRequisitos PreviosServidor Web y Backend: PHP 7.4 o superior (con extensión pdo_mysql habilitada) y Apache/Nginx.Base de Datos: MySQL 5.7+ o MariaDB 10.3+.Frontend: Node.js (v14 o v16 recomendada para Angular 13) y npm.Instalación y Configuración1. Base de DatosCree una base de datos en MySQL llamada deadv_formatos (con cotejamiento utf8_spanish2_ci).Importe el esquema base de la aplicación y ejecute secuencialmente los scripts ubicados en Backend/srvformatos/Database/migrations/ (del 001 al 035).2. Backend (srvformatos)Copie la carpeta Backend/srvformatos en el directorio público de su servidor web (por ejemplo, /var/www/html/srvformatos o htdocs/srvformatos).Configure las credenciales de conexión en Backend/srvformatos/class/config.php (DB_HOST, DB_USER, DB_PASS, DB_NAME).Ajuste las constantes PAGE_URL y WEBPAGE_URL en Backend/srvformatos/appconfig.php según el dominio o entorno local.Asegúrese de que el directorio Backend/srvformatos/DocumentosPostulacion/uploads/ cuente con permisos de escritura (0775) para el servidor web.3. Frontend (SistemaFormatos)Navegue al directorio del cliente:Bashcd Frontend/SistemaFormatos
Instale las dependencias del proyecto:Bashnpm install
Verifique las URLs de conexión hacia el backend en los servicios (src/app/servicios/) y la configuración de entorno en src/environments/.Inicie el servidor de desarrollo:Bashnpm start
La aplicación estará disponible en http://localhost:4200/.Despliegue a ProducciónPara compilar el frontend optimizado para producción:Bashcd Frontend/SistemaFormatos
npm run build
