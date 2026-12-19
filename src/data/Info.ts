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
  overview?: Translation
  deployment?: Translation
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
    stack: [
      'React', 'React Native', 'Expo', 'NestJS', 'Prisma', 'PostgreSQL',
      'Supabase', 'SQLite', 'Redis', 'Docker', 'Render', 'Vercel',
    ],
    description: [
      'Fenn reúne los gastos personales y las cuentas compartidas en una app web y móvil. Su punto de partida es una pregunta cotidiana: ¿cuánto puedo gastar de aquí a fin de mes?',
      'Fenn brings personal spending and shared expenses together on web and mobile. It starts with an everyday question: how much can I spend before the end of the month?',
    ],
    overview: [
      'El saldo que ves en el banco puede incluir el arriendo de mañana, el dinero que apartaste para un viaje y una cena que pagaste por todo el grupo. Diseñé Fenn para que puedas distinguir qué dinero está disponible, qué pagos vienen y cuánto te deben.',
      'Your bank balance might include tomorrow’s rent and the money you set aside for a trip. It might also reflect a dinner you paid for on behalf of your friends. I designed Fenn to show what you can spend, what’s coming due and what others owe you.',
    ],
    workflow: [
      'Imagina que pagas $120.000 por una cena entre cuatro. En Android, si das permiso, Fenn puede registrar la compra desde la notificación del banco sin pedirte la clave. Al repartir la cuenta en partes iguales, ves los $30.000 que te corresponden y los $90.000 pendientes de cobro. Así puedes seguir cada deuda sin reconstruir la cuenta en el chat del grupo.',
      'Imagine paying COP 120,000 for dinner for four. With your permission, Fenn can record the purchase from an Android bank notification without asking for your banking password. Split the bill equally and you can see your COP 30,000 share and the COP 90,000 still owed to you. You can track each balance without combing through the group chat.',
    ],
    implementation: [
      'Uno de los retos fue que una compra se registrara una sola vez, incluso si el teléfono perdía señal en mitad del proceso. En la app de React Native con Expo, los movimientos se guardan en SQLite y quedan en una cola de sincronización. Cuando vuelve la conexión, la API de NestJS reconoce los reintentos y evita duplicar el gasto.',
      'One challenge was recording a purchase exactly once, even when the phone lost signal midway through a request. The React Native app uses Expo and stores transactions locally in SQLite with a sync queue. When the connection returns, the NestJS API recognizes retries and prevents duplicate charges in the ledger.',
    ],
    deployment: [
      'La web, desarrollada con React y Vite, está publicada en Vercel. Tanto la web como la app móvil se conectan a la misma API desplegada en Render. La API usa Prisma para leer y actualizar las cuentas, los movimientos y las metas en PostgreSQL, alojado en Supabase. Para desarrollar en local, uso Docker Compose con PostgreSQL y Redis.',
      'The React and Vite website runs on Vercel. Both the website and the mobile app connect to the same API hosted on Render. The API uses Prisma to read and update accounts, transactions and savings goals in a PostgreSQL database hosted on Supabase. For local development, I run PostgreSQL and Redis with Docker Compose.',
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
