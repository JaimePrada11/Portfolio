export const email = 'jandrespradato.11@gmail.com'
export const github = 'https://github.com/JaimePrada11'
export const linkedin = 'https://www.linkedin.com/in/jprada11/'

export const projects = [
  {
    title: 'PetPulse',
    repo: 'PetPulse',
    stack: ['Java', 'MySQL'],
    workflow: [
      'Desde la agenda, el equipo puede seguir una consulta, registrar vacunas y revisar el historial de cada mascota. La clínica también administra su inventario de medicamentos.',
      'Staff can follow appointments, record vaccinations and review each pet’s history. The clinic can also manage its medicine inventory.',
    ],
    implementation: [
      'La aplicación en Java separa citas, procedimientos y productos en controladores propios. MySQL conserva los registros de cada área.',
      'The Java application separates appointments, procedures and products into dedicated controllers. MySQL stores the records for each area.',
    ],
    description: [
      'Gestión de citas, historias clínicas y vacunas de mascotas para clínicas veterinarias.',
      'Appointments, medical records and vaccination tracking for veterinary clinics.',
    ],
  },
  {
    title: 'Caribe Jazz Kids',
    repo: 'erp-cjk-backend',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy'],
    workflow: [
      'La escuela puede organizar alumnos, acudientes, docentes y horarios en el mismo sistema que registra los pagos.',
      'The school can manage students, guardians, teachers and schedules alongside payment records.',
    ],
    implementation: [
      'FastAPI valida las solicitudes con Pydantic. Los servicios aplican las reglas de horarios y los repositorios consultan PostgreSQL con SQLAlchemy asíncrono.',
      'FastAPI validates requests with Pydantic. Services apply scheduling rules and repositories query PostgreSQL with asynchronous SQLAlchemy.',
    ],
    description: [
      'API de gestión académica, administrativa y financiera para una escuela de música.',
      'An API for a music school’s academic, administrative and financial operations.',
    ],
  },
  {
    title: 'Payment Links',
    repo: 'payment-links',
    stack: ['Java', 'Spring Boot', 'PostgreSQL'],
    workflow: [
      'Un comercio define el importe, la moneda y la vigencia del cobro. Después puede consultar el enlace mediante su referencia.',
      'A merchant sets the amount, currency and validity period, then looks up the link by reference.',
    ],
    implementation: [
      'Al crear el enlace, el servicio comprueba que el importe sea positivo y que la moneda tenga tres letras mayúsculas. Guarda el valor en centavos y calcula la fecha de caducidad.',
      'The service checks for a positive amount and a three-letter uppercase currency code. It stores the amount in cents and calculates the expiration time.',
    ],
    description: [
      'API para crear enlaces de pago, gestionar comercios y controlar el vencimiento de los enlaces.',
      'An API for creating payment links, managing merchants and tracking expiration dates.',
    ],
  },
  {
    title: 'Campus Parking',
    repo: 'CampusParking',
    stack: ['JavaScript', 'HTML', 'CSS'],
    demo: 'https://jaimeprada11.github.io/CampusParking/',
    workflow: [
      'El administrador registra un vehículo al entrar, lo localiza con filtros y marca su salida. El historial permite consultar los movimientos anteriores.',
      'An operator registers an arriving vehicle, finds it using filters and records its departure. Previous movements remain available in the history.',
    ],
    implementation: [
      'El panel usa JavaScript para actualizar la lista de vehículos y consulta el historial de forma asíncrona.',
      'The dashboard uses JavaScript to refresh the vehicle list and retrieve previous movements asynchronously.',
    ],
    description: [
      'Panel para registrar vehículos y controlar los espacios disponibles en un parqueadero.',
      'An admin panel for registering vehicles and tracking available parking spaces.',
    ],
  },
  {
    title: 'Entry System',
    repo: 'AccessSystem',
    backend: 'AcessSystemBackend',
    stack: ['JavaScript', 'Java', 'Spring Boot', 'MySQL'],
    demo: 'https://entrysystem.netlify.app/',
    workflow: [
      'En recepción se registran personas, equipos y vehículos. El personal puede añadir notas a los accesos y administrar carnés y membresías.',
      'Reception staff register people, equipment and vehicles. They can add access notes and manage ID cards and memberships.',
    ],
    implementation: [
      'La interfaz web y la API viven en repositorios separados. Spring Boot organiza los accesos, las empresas y la facturación en servicios conectados a MySQL.',
      'The interface and API live in separate repositories. Spring Boot organizes access, companies and billing into services backed by MySQL.',
    ],
    description: [
      'Control de entradas y salidas de personas, equipos y vehículos en edificios corporativos.',
      'Tracks people, equipment and vehicles entering and leaving office buildings.',
    ],
  },
  {
    title: 'WeTravel',
    repo: 'WeTravelFrontend',
    backend: 'WeTravelBackend',
    stack: ['JavaScript', 'Java', 'Spring Boot', 'MySQL'],
    workflow: [
      'Cada viajero puede publicar fotos, descubrir otros perfiles, seguirlos y comentar sus experiencias. Las notificaciones reúnen las interacciones.',
      'Travelers can share photos, discover profiles, follow other users and comment on their experiences. Notifications collect these interactions.',
    ],
    implementation: [
      'La interfaz en JavaScript consume una API de Spring Boot con servicios para publicaciones, búsquedas, comentarios y seguidores.',
      'The JavaScript interface connects to a Spring Boot API with services for posts, search, comments and followers.',
    ],
    description: [
      'Red social para compartir experiencias de viaje, comentar publicaciones y seguir a otros viajeros.',
      'A network for sharing travel stories, commenting on posts and following other travelers.',
    ],
  },
  {
    title: 'PetPulse DB',
    repo: 'PetpulseDB',
    stack: ['MySQL'],
    workflow: [
      'Las consultas permiten comparar el peso de cada mascota con el promedio de su raza y revisar registros de sueño, pasos y oximetría.',
      'Queries compare each pet’s weight with its breed average and retrieve sleep, step and oximetry records.',
    ],
    implementation: [
      'El repositorio separa la definición de tablas, la carga de datos y las consultas analíticas en tres scripts SQL.',
      'Three SQL scripts handle table definitions, data loading and analytical queries separately.',
    ],
    description: [
      'Base de datos relacional para organizar la información de una clínica veterinaria.',
      'A relational database for veterinary clinic records.',
    ],
  },
  {
    title: 'Gestión educativa',
    repo: 'GestionSistemaEducativo',
    stack: ['Python'],
    workflow: [
      'El sistema acompaña el paso de candidato a estudiante. Los formadores pueden consultar horarios, administrar rutas de aprendizaje y registrar notas.',
      'The system follows candidates into enrollment. Instructors can check schedules, manage learning paths and record grades.',
    ],
    implementation: [
      'Los módulos de Python separan las tareas de estudiantes y formadores de la validación de datos y la generación de reportes.',
      'Python modules separate student and instructor tasks from data validation and reporting.',
    ],
    description: [
      'Administración de usuarios, roles y seguimiento de la formación.',
      'User management, role assignment and training progress tracking.',
    ],
  },
  {
    title: 'Burros U2',
    repo: 'BurrosU2',
    stack: ['Java', 'MySQL'],
    workflow: [
      'El organizador registra burros y participantes, asigna posiciones al terminar la carrera y consulta quién ganó cada apuesta.',
      'Organizers register donkeys and participants, assign finishing positions and see who won each bet.',
    ],
    implementation: [
      'El proyecto usa el patrón modelo-vista-controlador. El cálculo de ganancias toma como base las apuestas perdedoras.',
      'The project follows the model–view–controller pattern. Payouts are calculated from losing bets.',
    ],
    description: [
      'Registro de carreras, participantes y apuestas con cálculo de ganancias.',
      'Race, participant and bet management with payout calculations.',
    ],
  },
  {
    title: 'Star Wars API',
    repo: 'https://github.com/AlejandroRinconPerez/Proyecto_JavaScript_RinconAlejandroPradaJaime',
    stack: ['JavaScript', 'HTML', 'CSS'],
    workflow: [
      'El visitante puede explorar personajes y ordenar películas por título o por número de episodio.',
      'Visitors can browse characters and sort films by title or episode number.',
    ],
    implementation: [
      'JavaScript solicita los datos con fetch y combina respuestas de la API para presentar imágenes y atributos.',
      'JavaScript fetches the data and combines API responses to display images and attributes.',
    ],
    description: [
      'Explorador de datos del universo de Star Wars a través de una API.',
      'Explore the Star Wars universe through data from an API.',
    ],
  },
  {
    title: 'Delicias Food',
    repo: 'DeliciasFood',
    stack: ['HTML', 'CSS'],
    demo: 'https://jaimeprada11.github.io/DeliciasFood/',
    workflow: [
      'La carta reúne imágenes, nombres y precios para que el visitante pueda comparar opciones desde el teléfono.',
      'The menu brings together images, names and prices so visitors can compare options on their phones.',
    ],
    implementation: [
      'La página se construye con HTML y CSS y se publica como sitio estático en GitHub Pages.',
      'The page uses HTML and CSS and is hosted as a static site on GitHub Pages.',
    ],
    description: [
      'Sitio adaptable para consultar la oferta de un restaurante desde cualquier dispositivo.',
      'A responsive website to browse a restaurant menu from any device.',
    ],
  },
  {
    title: 'MicroPOS',
    repo: 'MicroPos',
    stack: ['Java', 'Spring Boot', 'H2'],
    workflow: [
      'El responsable del catálogo puede crear productos, editar sus datos y encontrarlos por identificador o código SKU.',
      'Catalog managers can create products, edit their information and find them by ID or SKU.',
    ],
    implementation: [
      'El servicio de Spring Boot admite consultas paginadas para recorrer el catálogo por bloques.',
      'The Spring Boot service supports paginated queries to browse the catalog in batches.',
    ],
    description: [
      'Servicio para administrar el catálogo de productos de un punto de venta.',
      'Product catalog service for a point-of-sale system.',
    ],
  },
  {
    title: 'SIGTR',
    repo: 'sigtr-backend',
    stack: ['Java', 'Spring Boot', 'PostgreSQL'],
    workflow: [
      'El comercio puede seguir una operación desde la compra a un proveedor hasta la venta, el movimiento de caja y las cuentas pendientes.',
      'A store can track a transaction from a supplier purchase through inventory, sale, cash movement and outstanding balances.',
    ],
    implementation: [
      'Las migraciones de PostgreSQL incorporan por etapas el inventario por lotes, las compras, las deudas y los recordatorios.',
      'PostgreSQL migrations introduce inventory batches, purchases, accounts payable and reminders in stages.',
    ],
    description: [
      'Backend para registrar ventas, clientes y movimientos de caja.',
      'Backend for recording sales, customer information and cash transactions.',
    ],
  },
  {
    title: 'Tienda Enigma',
    repo: 'SCRUM',
    stack: ['Python', 'JSON'],
    workflow: [
      'Vendedores y administradores consultan existencias, emiten facturas y revisan informes de ventas y ganancias.',
      'Sales staff and managers check stock, issue invoices and review sales and profit reports.',
    ],
    implementation: [
      'La aplicación de Python guarda los registros en archivos JSON. Los módulos de inventario y facturación alimentan reportes separados.',
      'The Python application stores records in JSON files. Inventory and billing modules supply separate reports.',
    ],
    description: [
      'Control de inventario, facturación y reportes de ganancias por vendedor.',
      'Stock control, invoicing and sales reports for a store.',
    ],
  },
  {
    title: 'User Management',
    repo: 'user-management',
    stack: ['Java', 'Maven'],
    workflow: [
      'El administrador puede buscar una cuenta por nombre o correo, desactivarla y restaurarla después sin volver a crear el perfil.',
      'Administrators can find accounts by username or email, deactivate them and restore them without recreating the profile.',
    ],
    implementation: [
      'Maven separa la biblioteca de usuarios de la aplicación web. El servicio distingue entre desactivación reversible y eliminación definitiva.',
      'Maven separates the user library from the web app. The service distinguishes reversible deactivation from permanent deletion.',
    ],
    description: [
      'Aplicación de registro, inicio de sesión y administración de usuarios.',
      'Web application for registration, sign-in and user management.',
    ],
  },
  {
    title: 'Análisis de datos',
    repo: 'PruebaAnalistaJr',
    stack: ['Python'],
    workflow: [
      'Los informes muestran ventas por mes, día de la semana, cliente, equipo y técnico. Otra visualización resume las facturas pagadas.',
      'Reports show sales by month, weekday, customer, team and technician. A separate chart summarizes paid invoices.',
    ],
    implementation: [
      'La extracción, la limpieza, el análisis y la creación de gráficas se ejecutan desde módulos independientes de Python.',
      'Separate Python modules handle extraction, cleaning, analysis and chart generation.',
    ],
    description: [
      'Proceso de extracción, limpieza y visualización de datos para elaborar reportes.',
      'Data extraction, cleaning and visualization for reporting.',
    ],
  },
  {
    title: 'Portfolio',
    repo: 'Portfolio',
    stack: ['React', 'JavaScript', 'CSS', 'Vite'],
    workflow: [
      'El visitante puede recorrer una selección de trabajos, buscar por tecnología y abrir una ficha bilingüe para cada proyecto.',
      'Visitors can browse selected work, filter by technology and open a bilingual page for each project.',
    ],
    implementation: [
      'React comparte los datos entre la portada y el archivo. Vite genera dos entradas estáticas y el navegador conserva el idioma elegido.',
      'React shares data between the cover and archive. Vite builds two static entry points and the browser remembers the selected language.',
    ],
    description: [
      'Este archivo bilingüe de proyectos combina tipografía, radiografías y desarrollo web.',
      'This bilingual project archive brings together typography, X-rays and web development.',
    ],
  },
]

export const certificates = [
  ['EF SET', 'English Certificate', 2024, '16KIYqvr7u-DPWg6jmGV3wK7rEFsoiQRc'],
  [
    'MinTIC',
    'Bootcamp Programación',
    2024,
    '1pnhcUveHSv2tkrX_4bWkiPeaI9y66zjJ',
  ],
  [
    'SENA',
    'Tecnología en mantenimiento de equipos biomédicos',
    2022,
    '14vDzKGgspsUU39ttz2ZCetDNhmh7RQXZ',
  ],
]
