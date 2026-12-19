export const email = 'jandrespradato.11@gmail.com'
export const github = 'https://github.com/JaimePrada11'
export const linkedin = 'https://www.linkedin.com/in/jprada11/'

export type Translation = [es: string, en: string]
export type ProjectData = {
  title: string
  titleEn?: string
  stack: string[]
  description: Translation
  workflow: Translation
  implementation: Translation
} & (
  | {
      repo: string
      demo?: string
      backend?: string
      resource?: { label: Translation; path: string }
    }
  | { id: string; demo: string }
)
export const projects: ProjectData[] = [
  {
    id: 'fenn',
    title: 'Fenn',
    demo: 'https://fenn-web.vercel.app/',
    stack: ['React', 'Expo', 'NestJS', 'Prisma', 'PostgreSQL', 'SQLite'],
    description: [
      'Aplicación web y móvil para saber cuánto puedes gastar este mes, ahorrar para una meta y dividir cuentas con otras personas.',
      'A web and mobile app for tracking what you can spend this month, saving for a goal and splitting bills with others.',
    ],
    workflow: [
      'En Android, Fenn puede registrar compras a partir de las alertas del banco. Si pagas una cena en grupo, puedes dividir el gasto y consultar cuánto te debe cada persona.',
      'On Android, Fenn can log purchases from bank notifications. If you pay for a group dinner, you can split the bill and see how much each person owes you.',
    ],
    implementation: [
      'La web usa React y la aplicación móvil utiliza Expo. Cuando no hay conexión, la app guarda los movimientos en SQLite. Al recuperar la conexión, los sincroniza con la API de NestJS sin duplicarlos. Prisma gestiona los datos en PostgreSQL.',
      'The web app uses React and the mobile app uses Expo. When offline, the app stores transactions in SQLite. Once reconnected, it syncs them with the NestJS API without creating duplicates. Prisma manages the data in PostgreSQL.',
    ],
  },
  {
    title: 'Caribe Jazz Kids',
    repo: 'erp-cjk-backend',
    resource: {
      label: ['Arquitectura', 'Architecture'],
      path: 'blob/main/README.md',
    },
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
    title: 'PetPulse',
    repo: 'PetPulse',
    resource: {
      label: ['Modelo de datos', 'Data model'],
      path: 'blob/main/Diagrama.png',
    },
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
    title: 'Análisis de ventas',
    titleEn: 'Sales analysis',
    repo: 'PruebaAnalistaJr',
    resource: {
      label: ['Ver informes', 'View reports'],
      path: 'tree/main/reportes',
    },
    stack: ['Python', 'pandas', 'SQLAlchemy', 'MySQL'],
    workflow: [
      'Los informes muestran ventas por mes, día de la semana, cliente, equipo y técnico. Otra visualización resume las facturas pagadas.',
      'Reports show sales by month, weekday, customer, team and technician. A separate chart summarizes paid invoices.',
    ],
    implementation: [
      'La extracción, la limpieza, el análisis y la creación de gráficas se ejecutan desde módulos independientes de Python.',
      'Separate Python modules handle extraction, cleaning, analysis and chart generation.',
    ],
    description: [
      'Informes de ventas y facturación para comparar periodos, clientes y equipos.',
      'Sales and billing reports for comparing periods, customers and teams.',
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
    title: 'MicroPOS',
    repo: 'MicroPos',
    resource: {
      label: ['Pruebas', 'Tests'],
      path: 'tree/main/src/test/java/com/micropos/app/products',
    },
    stack: ['Java', 'Spring Boot', 'H2'],
    workflow: [
      'El responsable del catálogo puede crear productos, editar sus datos y encontrarlos por identificador o código SKU.',
      'Catalog managers can create products, edit their information and find them by ID or SKU.',
    ],
    implementation: [
      'El servicio de Spring Boot admite consultas paginadas para recorrer el catálogo por bloques. Incluye pruebas del controlador, el servicio y el acceso a datos.',
      'The Spring Boot service supports paginated queries to browse the catalog in batches. Tests cover the controller, service and data access layers.',
    ],
    description: [
      'Servicio para administrar el catálogo de productos de un punto de venta.',
      'Product catalog service for a point-of-sale system.',
    ],
  },
]

export const certificates: [string, Translation, number, string][] = [
  [
    'EF SET',
    ['Certificado de inglés', 'English Certificate'],
    2024,
    '16KIYqvr7u-DPWg6jmGV3wK7rEFsoiQRc',
  ],
  [
    'MinTIC',
    ['Bootcamp de programación', 'Programming bootcamp'],
    2024,
    '1pnhcUveHSv2tkrX_4bWkiPeaI9y66zjJ',
  ],
  [
    'SENA',
    [
      'Tecnología en mantenimiento de equipos biomédicos',
      'Biomedical equipment maintenance technology',
    ],
    2022,
    '14vDzKGgspsUU39ttz2ZCetDNhmh7RQXZ',
  ],
]
