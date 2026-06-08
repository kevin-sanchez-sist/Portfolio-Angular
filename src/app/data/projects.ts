export interface CaseStudySection {
  title: string;
  content: string;
}

export interface Project {
  id: string;
  name: string;
  shortDescription: string;
  tech: string[];
  github?: string;
  images: string[];
  type: 'experience' | 'project';
  period?: string;
  client?: string;
  role?: string;
  challenge?: string;
  myRole?: string;
  development?: CaseStudySection[];
  obstacles?: CaseStudySection[];
  results?: string[];
}

export const PROJECTS: Project[] = [
  {
    "id": "makro-envios",
    "name": "Makro Envíos",
    "shortDescription": "Sistema completo de gestión de mensajería con RBAC, etiquetas ZPL, guías PDF y paneles administrativos por agencia.",
    "tech": [
      "FastAPI",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "ZPL",
      "jsPDF"
    ],
    images: ['images/Makro Envios/Dashboard.png', 'images/Makro Envios/Crear Guia.png', 'images/Makro Envios/Historial.png', 
      'images/Makro Envios/Agencias.png', 'images/Makro Envios/Detalles.png', 'images/Makro Envios/Clientes.png', 
      'images/Makro Envios/Tarifas personalizadas.png', 'images/Makro Envios/Tracking.png'],
    "type": "experience",
    "period": "Nov 2025 – Presente",
    "client": "Makro Envíos",

    "challenge": "Makro Envíos opera bajo un modelo multiagencia y multisede, donde distintas agencias gestionan sus propias sucursales dentro de una red logística centralizada. Sin embargo, la compañía dependía de una plataforma de terceros con importantes limitaciones operativas y económicas. La generación de guías de envío se concentraba en una única persona, ya que habilitar el sistema en otras sedes implicaba costos adicionales por licenciamiento. Esto generaba cuellos de botella en la operación y dificultaba el crecimiento de la red. Adicionalmente, el uso de una solución externa obligaba a compartir información de clientes con terceros, reduciendo el control sobre los datos y los procesos críticos del negocio. El objetivo del proyecto fue desarrollar una plataforma propia que conectara todas las agencias y sedes bajo un sistema centralizado administrado por Makro Envíos, permitiendo gestionar de forma autónoma todo el ciclo logístico, eliminar la dependencia de proveedores externos y proporcionar acceso al sistema a cada agencia sin las restricciones de la solución anterior.",

    "myRole": "Actué como único desarrollador responsable de todo el ciclo de vida del proyecto, desde el análisis del problema hasta la implementación y despliegue de la solución en producción. Trabajé directamente con los responsables de Makro Envíos para comprender la operación del negocio, identificar las limitaciones del sistema existente y definir una arquitectura capaz de soportar un modelo multiagencia y multisede. A partir de este análisis, diseñé e implementé una plataforma centralizada que permite conectar todas las agencias bajo una única infraestructura tecnológica, manteniendo la independencia operativa de cada una. Además, tomé las decisiones relacionadas con la arquitectura del sistema, el diseño de la base de datos, la estrategia de seguridad, el modelo de permisos, la infraestructura de despliegue y la integración de los distintos componentes necesarios para soportar la operación logística de la compañía.",
    "development": [
      {
      "title": "Arquitectura multiagencia y multisede",
      "content": "Diseñé e implementé una arquitectura centralizada capaz de conectar múltiples agencias y sus respectivas sedes bajo una única plataforma. El sistema permite que cada agencia opere de forma independiente mientras comparte información y procesos con la administración principal de Makro Envíos, eliminando la dependencia de software de terceros y proporcionando control total sobre la operación y los datos de los clientes."
      },
      {
      "title": "Gestión integral de envíos y operación logística",
      "content": "Desarrollé el núcleo operativo de la plataforma para registrar, administrar y monitorear envíos durante todo su ciclo de vida. El sistema centraliza la información logística, facilita el seguimiento de paquetes y permite a las agencias gestionar sus operaciones desde una única interfaz diseñada específicamente para sus necesidades."
      },
      {
      "title": "Generación automatizada de documentación y etiquetado",
      "content": "Implementé la generación automática de guías de envío en formato PDF mediante jsPDF y la creación de etiquetas logísticas en formato ZPL para impresoras Zebra. Esta automatización redujo significativamente los procesos manuales, eliminó errores operativos y permitió que cada agencia pudiera generar documentación de forma autónoma sin depender de personal centralizado."
      },
      {
      "title": "Control de acceso y portal de rastreo para clientes",
      "content": "Construí un sistema RBAC con roles diferenciados para administradores, operadores y clientes, garantizando que cada usuario acceda únicamente a la información correspondiente a su nivel de permisos. Adicionalmente, desarrollé un portal público de rastreo que permite consultar el estado de los envíos mediante el número de caja, mejorando la transparencia y reduciendo la carga operativa del equipo de atención al cliente."
      },
      {
      "title": "Analítica operativa e integración con proveedores logísticos",
      "content": "Desarrollé paneles administrativos con métricas en tiempo real para monitorear el rendimiento de cada agencia, incluyendo volumen de envíos, estados de entrega y productividad operativa. Actualmente se está implementando una integración mediante API con Helgays para sincronizar eventos de rastreo y proporcionar visibilidad continua de la paquetería durante el trayecto entre Estados Unidos y Colombia."
      }
      ],
      results: [
      "Eliminación de la dependencia de plataformas de terceros para la gestión operativa y generación de guías de envío",
      "Centralización de múltiples agencias y sedes en una única plataforma con control administrativo unificado",
      "Reducción de cuellos de botella operativos al permitir que cada agencia gestione sus envíos de forma autónoma",
      "Mayor control y protección de los datos de clientes al operar sobre infraestructura propia",
      "Automatización de la generación de guías PDF y etiquetas ZPL para impresoras Zebra",
      "Mayor visibilidad del estado de los envíos mediante un portal público de rastreo accesible para clientes",
      "Monitoreo en tiempo real del desempeño de cada agencia a través de paneles administrativos y métricas operativas",
      "Base tecnológica preparada para integraciones logísticas externas, incluyendo la sincronización de rastreo mediante API con proveedores de transporte internacional"
      ]


  },
  {
    id: 'gpg-freight',
    name: 'GPG Freight Services',
    shortDescription: 'Plataforma logística con QuickBooks OAuth2, gestión de manifiestos, BOL, rastreo en tiempo real y chatbot de atención al cliente.',
    tech: ['FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'QuickBooks API', 'Botpress', 'ZPL', 'openpyxl'],
    images: ['images/GPG/Dashboard.png', 'images/GPG/Book a Load 1.png', 'images/GPG/Book a Load 2.png', 
      'images/GPG/Historial.png', 'images/GPG/Detalles de envio.png', 'images/GPG/Clientes.png', 'images/GPG/Detalles clientes.png', 
      'images/GPG/Manifiestos.png', 'images/GPG/escaner.png', 'images/GPG/Tracking.png'],
    type: 'experience',
    period: 'Enero 2025 – Presente',
    client: 'GPG Freight Services',
    role: 'Desarrollador Full Stack Remoto',
    challenge: 'GPG Freight Services operaba gran parte de sus procesos logísticos y administrativos de forma manual. La gestión de manifiestos, facturas y documentación de carga dependía de registros físicos y procedimientos repetitivos que consumían tiempo y eran propensos a errores. Además, los clientes no contaban con mecanismos de seguimiento en tiempo real, por lo que el estado de los envíos debía consultarse mediante llamadas o comunicaciones directas con el personal. Esta situación limitaba la escalabilidad de la operación, aumentaba la carga administrativa y reducía la visibilidad sobre el flujo logístico y financiero de la empresa.',
    myRole: 'Actué como desarrollador Full Stack responsable del diseño, arquitectura e implementación de la solución. Mi objetivo fue transformar los procesos operativos de GPG Freight Services en un ecosistema digital unificado, desarrollando una plataforma web capaz de centralizar la gestión logística, automatizar procesos financieros y mejorar la experiencia tanto de los operadores internos como de los clientes finales.',
    development: [
      {
        title: 'Sistema de gestión de carga',
        content: 'Diseñé e implementé el núcleo operativo de la plataforma logística, centralizando la gestión de envíos en un único sistema. Desarrollé módulos para la creación y administración tanto de las cargas como de los manifiestos, implementando la generación automatica de documentos tales como: Bill of Lading (BOL), Factura en formato PDF, labels para las cajas y masters del manifiesto. El sistema permite registrar a los clientes para optimizar el proceso de crear un envio, simplemente se busca por nombre el cliente y se autocompleta toda la informació, tambien se hace un calculo automatico del precio teniendo en cuenta distancia y dimensiones de la caja o pallet. Elaboré un panel de escaneo para registrar los movimientos del paquete durante las diferentes etapas del proceso logistico. Para mejorar la trazabilidad, implementé un sistema de seguimiento basado en eventos que permite visualizar la línea de tiempo completa de cada envío, proporcionando visibilidad en tiempo real tanto del perosnal operativo como para los clientes.'
      },
      {
        title: 'Integración con QuickBooks',
        content: 'Desarrollé una integración completa con QuickBooks utilizando OAuth2 para conectar de forma segura la plataforma con el sistema contable de la empresa. Una vez autorizada la conexión, el sistema sincroniza automáticamente pagos y actualizaciones financieras mediante webhooks, eliminando procesos manuales de conciliación y reduciendo significativamente el riesgo de inconsistencias entre la operación logística y la contabilidad. Esta integración permitió convertir tareas que anteriormente requerían revisión manual en flujos automatizados y auditables. Además permitió optimizar mucho tiempo ya que el sistema de GPG quedó perfectamente enlazado con QuickBooks, entonces los clientes y envios existentes previamente se importaron al sistema, y ahora cada que se registra un nuevo cliente o un nuevo envio se crea automaticamente el cliente y la factura en QuickBooks.'
      },
      {
        title: 'Notificaciones automáticas',
        content: 'Construí un sistema de automatización que genera y distribuye información crítica durante el procesamiento de los envíos. Dependiendo del estado de origen de la carga en Estados Unidos, la plataforma identifica automáticamente los destinatarios correspondientes y envía notificaciones por correo electrónico sin intervención del personal. Adicionalmente, implementé la generación automática de reportes operativos en Excel mediante openpyxl y la creación de etiquetas logísticas en formato ZPL para impresoras Zebra, reduciendo el tiempo dedicado a tareas administrativas repetitivas y mejorando la estandarización de los procesos.'
      },
      {
        title: 'Chatbot de atención al cliente',
        content: 'Implementé un asistente virtual utilizando Botpress, entrenado con información específica del negocio, incluyendo tarifas, zonas de cobertura, tiempos estimados de entrega y preguntas frecuentes. El chatbot permite a los clientes obtener respuestas inmediatas a consultas recurrentes sin depender de la disponibilidad del personal, mejorando la experiencia de atención y reduciendo la carga operativa del equipo de servicio al cliente.'
      }
    ],
    results: [
      'Eliminación completa del manejo de papel en la operación logística',
      'Facturación automática sincronizada con QuickBooks sin conciliación manual',
      'Visibilidad en tiempo real del estado de cada envío',
      'Reducción de carga operativa del personal de atención al cliente mediante chatbot',
      'Generación automática de documentos: BOL, manifiestos, reportes Excel y etiquetas ZPL'
    ]
  },
  {
    id: 'hawks-security',
    name: 'Hawks Security',
    shortDescription: 'Plataforma de gestión de capacitaciones en seguridad con arquitectura hexagonal y Atomic Design.',
    tech: ['FastAPI', 'React', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    images: [],
    type: 'project',
    period: 'En desarrollo',
    challenge: "Hawks Security necesitaba optimizar el proceso de capacitación de sus vigilantes. Debido a la naturaleza operativa del negocio, resultaba complejo coordinar sesiones presenciales donde todo el personal pudiera participar al mismo tiempo, dificultando la difusión de nuevos procedimientos, normativas y buenas prácticas. Además, la empresa carecía de mecanismos centralizados para verificar qué empleados habían completado una capacitación, medir el nivel de comprensión de los contenidos y obtener indicadores sobre el desempeño general del proceso formativo.",
    myRole: "Actúo como responsable del diseño y desarrollo integral de la plataforma, participando en el levantamiento de requerimientos, modelado del dominio, definición de la arquitectura y construcción de los módulos principales. El proyecto está siendo desarrollado utilizando una arquitectura hexagonal en el backend y Atomic Design en el frontend, priorizando mantenibilidad, escalabilidad y separación de responsabilidades desde las primeras etapas del desarrollo.",
    development: [
    {
    title: "Arquitectura orientada al dominio",
    content: "Diseñé la solución utilizando arquitectura hexagonal para desacoplar la lógica de negocio de las tecnologías externas, permitiendo una mayor mantenibilidad, facilidad de pruebas y capacidad de evolución del sistema a medida que se incorporan nuevos procesos de capacitación."
    },
    {
    title: "Gestión de roles y estructura organizacional",
    content: "Implementé un modelo de acceso basado en cinco perfiles: Vigilante, Supervisor, Director de Operaciones, Calidad y Gerencia. Cada rol dispone de permisos específicos que reflejan la estructura organizacional de la empresa y garantizan un acceso controlado a la información y funcionalidades de la plataforma."
    },
    {
    title: "Módulo de capacitaciones y evaluación",
    content: "Desarrollé la infraestructura para la creación y distribución de contenidos formativos en diferentes formatos, incluyendo material de lectura y contenido audiovisual. Cada capacitación puede incorporar evaluaciones tipo quiz que permiten validar la comprensión de los temas tratados y registrar el progreso de los participantes."
    },
    {
    title: "Seguimiento y trazabilidad del aprendizaje",
    content: "Implementé mecanismos para registrar el avance individual de cada vigilante, permitiendo identificar capacitaciones pendientes, contenidos completados y resultados obtenidos en las evaluaciones. Esto proporciona trazabilidad completa sobre el proceso de formación del personal."
    },
    {
    title: "Métricas y paneles de control",
    content: "Desarrollé dashboards orientados a supervisores, directivos y personal de calidad que consolidan indicadores clave sobre participación, finalización de capacitaciones, resultados de evaluaciones y desempeño general del programa de formación."
    }
    ],
  },
  {
    id: 'cafeteria',
    name: 'Sistema de Inventario – Cafetería',
    shortDescription: 'API REST en ASP.NET Core con MVC, JWT, FluentValidation y módulo de Kardex para trazabilidad de inventario.',
    tech: ['ASP.NET Core', 'React', 'TypeScript', 'JWT', 'FluentValidation', 'Mapster'],
    images: [],
    github: 'https://github.com/kevin-sanchez-sist/Sistema-Inventario-Cafe',
    type: 'project',
    challenge: "Como parte de un proyecto académico, el objetivo fue diseñar e implementar una API REST para la gestión de inventario utilizando la metodología Kardex. Más allá de desarrollar las funcionalidades del sistema, el proyecto buscaba aplicar buenas prácticas de ingeniería de software, separación de responsabilidades y principios de código limpio en un entorno similar al de una aplicación empresarial.",
    myRole: "Fui responsable del diseño e implementación completa del backend utilizando ASP.NET Core. El proyecto se desarrolló con un enfoque arquitectónico basado en MVC, capa de servicios y repositorios, priorizando la mantenibilidad, escalabilidad y organización del código. Adicionalmente, implementé mecanismos de autenticación, autorización basada en roles, validación de datos, documentación de la API y pruebas funcionales de los endpoints.",
    development: [
    {
    title: "Arquitectura en capas y código limpio",
    content: "Diseñé la solución utilizando una arquitectura basada en controladores, servicios y repositorios para desacoplar las responsabilidades de la aplicación. Esta estructura permitió aplicar principios de código limpio y facilitar la evolución y mantenimiento del proyecto."
    },
    {
    title: "Gestión integral de inventario Kardex",
    content: "Implementé los módulos necesarios para administrar productos, categorías, proveedores, usuarios, compras y ventas. El sistema registra los movimientos de entrada y salida de inventario, permitiendo mantener la trazabilidad y control del stock mediante la metodología Kardex."
    },
    {
    title: "Autenticación y control de acceso",
    content: "Desarrollé un sistema de autenticación basado en JWT y autorización mediante atributos [Authorize], definiendo roles diferenciados para administradores y vendedores. Esto permitió restringir el acceso a funcionalidades críticas según las responsabilidades de cada usuario."
    },
    {
    title: "Validación, mapeo y calidad de datos",
    content: "Incorporé FluentValidation para centralizar las reglas de validación de entrada y Mapster para la transformación eficiente entre entidades y DTOs. Estas herramientas contribuyeron a mantener una API consistente, robusta y fácil de mantener."
    },
    {
    title: "Pruebas y documentación de la API",
    content: "Realicé pruebas funcionales de los endpoints mediante Postman y documenté la API utilizando Scalar, proporcionando una interfaz interactiva para explorar y consumir los recursos disponibles. Como complemento, desarrollé un frontend básico en React para validar el funcionamiento integral de la solución."
    }
    ],

    results: [
    "Aplicación práctica de ASP.NET Core en la construcción de una API REST estructurada y mantenible",
    "Implementación de una arquitectura basada en MVC, capa de servicios y repositorios",
    "Desarrollo de un sistema Kardex funcional para la gestión y trazabilidad de inventario",
    "Aplicación de autenticación JWT y autorización basada en roles",
    "Integración de FluentValidation y Mapster para mejorar la calidad y organización del código",
    "Documentación interactiva de la API mediante Scalar y validación funcional de endpoints con Postman"
    ]

  }
];