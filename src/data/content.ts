// Source of truth for the facts: the RenderCV files in ~/Documents/Juan Pablo Sanchez/CV.
// Keep this file in step with them so the site and the CV never contradict each other.
import type { Lang } from '@/i18n/ui';

type L = Record<Lang, string>;

export interface Job {
  role: L;
  company: string;
  dates: L;
  summary: L;
  results: { value: string; label: L }[];
  current?: boolean;
}

export const jobs: Job[] = [
  {
    current: true,
    role: { es: 'Desarrollador de Software Senior', en: 'Senior Software Developer' },
    company: 'Spider Security',
    dates: { es: 'oct 2026 — hoy', en: 'Oct 2026 — now' },
    summary: {
      es: 'Volví para liderar el equipo de desarrollo (3 personas) y modernizar la plataforma: API en Laravel 12, frontend en Next.js, microservicios en Python, una app en Flutter para iOS y Android y un primer agente de IA para atención al cliente.',
      en: 'I came back to lead the development team (3 people) and modernize the platform: a Laravel 12 API, a Next.js frontend, Python microservices, a Flutter app for iOS and Android, and a first AI customer service agent.',
    },
    results: [
      { value: '−69%', label: { es: 'costo mensual de infraestructura, llevándola a código', en: 'monthly infrastructure cost, by moving it to code' } },
      { value: 'ISO 27001', label: { es: 'apoyo técnico a la certificación de la empresa', en: 'technical support for the company certification' } },
    ],
  },
  {
    role: { es: 'Gerente de Sistemas', en: 'Systems Manager' },
    company: 'Heavy Mogul',
    dates: { es: 'feb 2025 — sep 2026', en: 'Feb 2025 — Sep 2026' },
    summary: {
      es: 'Fui el área de TI completa: desarrollo, infraestructura en AWS, soporte y priorización con el negocio.',
      en: 'I was the entire IT department: development, AWS infrastructure, support and prioritization with the business.',
    },
    results: [
      { value: '5 → 0', label: { es: 'incidencias de producción por semana', en: 'production incidents per week' } },
      { value: '5 min → 30 s', label: { es: 'respuesta del chat con clientes, con agentes de IA de ventas', en: 'customer chat response time, with AI sales agents' } },
      { value: '−30%', label: { es: 'tiempo de recuperación ante fallas (MTTR)', en: 'mean time to recovery (MTTR)' } },
    ],
  },
  {
    role: { es: 'Desarrollador de Software', en: 'Software Developer' },
    company: 'Spider Security',
    dates: { es: 'jun 2024 — feb 2025', en: 'Jun 2024 — Feb 2025' },
    summary: {
      es: 'Partí un monolito en microservicios con Java 17 y Spring Boot 3, detrás de Spring Cloud Gateway, desplegados en Kubernetes.',
      en: 'I split a monolith into Java 17 and Spring Boot 3 microservices behind Spring Cloud Gateway, deployed on Kubernetes.',
    },
    results: [],
  },
  {
    role: { es: 'Desarrollador de Software Junior', en: 'Junior Software Developer' },
    company: 'DNA Universe',
    dates: { es: 'oct 2023 — ene 2025', en: 'Oct 2023 — Jan 2025' },
    summary: {
      es: 'Diseñé el club de fidelización de Sefty, monté CI/CD con GitHub Actions y migré el frontend de Next.js 12 a 14.',
      en: 'I designed the Sefty loyalty club, set up CI/CD with GitHub Actions and migrated the frontend from Next.js 12 to 14.',
    },
    results: [],
  },
];

export interface Project {
  title: L;
  body: L;
  tags: (string | L)[];
}

export const projects: Project[] = [
  {
    title: { es: 'Agentes de IA que venden', en: 'AI agents that sell' },
    body: {
      es: 'En Heavy Mogul, agentes que cotizan, identifican la intención, el producto (incluso por una foto) y el cliente, y le asignan el caso al vendedor indicado. El chat pasó de unos 5 minutos a unos 30 segundos de respuesta, y una persona entra cuando hace falta.',
      en: 'At Heavy Mogul, agents that quote, identify the intent, the product (even from a photo) and the customer, and route each case to the right salesperson. Chat response time went from about 5 minutes to about 30 seconds, and a person steps in when needed.',
    },
    tags: [{ es: 'Agentes de IA', en: 'AI agents' }, { es: 'Visión', en: 'Vision' }, { es: 'Enrutamiento', en: 'Routing' }, { es: 'Escalamiento humano', en: 'Human handoff' }],
  },
  {
    title: { es: 'Motor de Ventas Autónomo', en: 'Autonomous Sales Engine' },
    body: {
      es: 'Agentes con Google ADK, Gemini y RAG sobre pgvector que generan hasta 100 tareas de venta al día. El descuento lo deciden reglas validadas contra el ERP, no el modelo.',
      en: 'Agents built with Google ADK, Gemini and RAG over pgvector that create up to 100 sales tasks a day. Discounts are set by rules validated against the ERP, not by the model.',
    },
    tags: ['Google ADK', 'Gemini', 'pgvector', 'RAG'],
  },
  {
    title: { es: 'Pedidos con segunda oportunidad', en: 'Orders get a second chance' },
    body: {
      es: 'Procesamiento de pedidos con RabbitMQ en Kubernetes: atiende cientos de pedidos, y los que fallan pasan a una cola de mensajes fallidos (DLQ) donde se revisan y se vuelven a encolar.',
      en: 'Order processing on RabbitMQ, deployed on Kubernetes: it handles hundreds of orders, and failed ones go to a dead-letter queue (DLQ) where they are reviewed and requeued.',
    },
    tags: ['RabbitMQ', 'DLQ', 'Kubernetes'],
  },
  {
    title: { es: 'Un agente que atiende a los clientes', en: 'An agent that answers customers' },
    body: {
      es: 'En Spider Security construí la primera versión de un agente de IA que responde las preguntas frecuentes de los clientes de Terque. El siguiente paso: llevarlo al siguiente nivel.',
      en: 'At Spider Security I built the first version of an AI agent that answers frequently asked questions from Terque customers. Next step: taking it to the next level.',
    },
    tags: [{ es: 'Agente de IA', en: 'AI agent' }, { es: 'Atención al cliente', en: 'Customer service' }, 'Terque'],
  },
  {
    title: { es: 'Una plataforma más barata y más segura', en: 'A cheaper, safer platform' },
    body: {
      es: 'Infraestructura como código con OpenTofu, ambientes de desarrollo y pruebas separados, Cloudflare al frente y CI/CD en Azure DevOps. El costo mensual bajó cerca de 69%.',
      en: 'Infrastructure as code with OpenTofu, separate development and test environments, Cloudflare in front and CI/CD on Azure DevOps. The monthly cost dropped by about 69%.',
    },
    tags: ['OpenTofu', 'Cloudflare', 'Azure DevOps'],
  },
  {
    title: { es: 'Del monolito a microservicios', en: 'From monolith to microservices' },
    body: {
      es: 'Java 17 y Spring Boot 3 bajo Clean Architecture, WebFlux donde el cuello de botella era la espera de I/O, Eureka para el descubrimiento y despliegue en Kubernetes con HPA.',
      en: 'Java 17 and Spring Boot 3 under Clean Architecture, WebFlux where the bottleneck was I/O waits, Eureka for discovery, and Kubernetes deployments with HPA.',
    },
    tags: ['Java 17', 'Spring Boot 3', 'Kubernetes'],
  },
];

/** Logos come from simple-icons (CC0) by slug; items without a slug show as a word mark. */
export interface Tech {
  name: string;
  icon?: string;
}

export const stack: { group: L; items: Tech[] }[] = [
  {
    group: { es: 'Backend', en: 'Backend' },
    items: [
      { name: 'Laravel', icon: 'laravel' },
      { name: 'PHP', icon: 'php' },
      { name: 'Java 17', icon: 'openjdk' },
      { name: 'Spring Boot 3', icon: 'springboot' },
      { name: 'Python', icon: 'python' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'NestJS', icon: 'nestjs' },
      { name: 'Node.js', icon: 'nodedotjs' },
    ],
  },
  {
    group: { es: 'Frontend y móvil', en: 'Frontend and mobile' },
    items: [
      { name: 'Next.js', icon: 'nextdotjs' },
      { name: 'React', icon: 'react' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Flutter', icon: 'flutter' },
      { name: 'Tailwind CSS', icon: 'tailwindcss' },
      { name: 'Angular', icon: 'angular' },
      { name: 'Astro', icon: 'astro' },
    ],
  },
  {
    group: { es: 'Nube y DevOps', en: 'Cloud and DevOps' },
    items: [
      { name: 'AWS' },
      { name: 'Kubernetes', icon: 'kubernetes' },
      { name: 'Docker', icon: 'docker' },
      { name: 'OpenTofu', icon: 'opentofu' },
      { name: 'Terraform', icon: 'terraform' },
      { name: 'Azure DevOps' },
      { name: 'GitHub Actions', icon: 'githubactions' },
      { name: 'NGINX', icon: 'nginx' },
    ],
  },
  {
    group: { es: 'Datos, colas y seguridad', en: 'Data, queues and security' },
    items: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'Redis', icon: 'redis' },
      { name: 'RabbitMQ', icon: 'rabbitmq' },
      { name: 'Cloudflare', icon: 'cloudflare' },
      { name: 'Sentry', icon: 'sentry' },
      { name: 'SonarQube', icon: 'sonarqubeserver' },
    ],
  },
  {
    group: { es: 'IA', en: 'AI' },
    items: [
      { name: 'Claude Code', icon: 'claude' },
      { name: 'API de Claude', icon: 'anthropic' },
      { name: 'Gemini y Google ADK', icon: 'googlegemini' },
      { name: 'LangChain', icon: 'langchain' },
      { name: 'CrewAI' },
      { name: 'RAG con pgvector' },
      { name: 'Cursor', icon: 'cursor' },
    ],
  },
];

/** How I work with AI day to day: shown as a short band in "Construyo". */
export const aiWork: { title: L; body: L }[] = [
  {
    title: { es: 'Agentes en producción', en: 'Agents in production' },
    body: {
      es: 'Agentes de ventas que cotizan, entienden la intención, reconocen productos por foto y asignan al vendedor; y un agente de atención al cliente para Terque.',
      en: 'Sales agents that quote, understand intent, recognize products from photos and route to a salesperson; and a customer service agent for Terque.',
    },
  },
  {
    title: { es: 'Ingeniería de agentes y prompts', en: 'Agent and prompt engineering' },
    body: {
      es: 'Diseño workflows con herramientas, contexto con RAG, reglas duras donde el modelo no debe decidir (como los descuentos) y escalamiento a una persona.',
      en: 'I design workflows with tools, context with RAG, hard rules where the model should not decide (like discounts) and handoff to a person.',
    },
  },
  {
    title: { es: 'Claude Code todos los días', en: 'Claude Code every day' },
    body: {
      es: 'Trabajo con Claude Code y la API de Claude para construir, revisar y documentar más rápido, sin soltar el criterio ni las pruebas.',
      en: 'I work with Claude Code and the Claude API to build, review and document faster, without giving up judgment or tests.',
    },
  },
];

/** Websites built for clients. Screenshots live in src/assets/projects. */
export interface ClientSite {
  name: string;
  image: 'deep-empire-bros' | 'exotik-zoo';
  url?: string;
  body: L;
  tech: Tech[];
}

export const clientSites: ClientSite[] = [
  {
    name: 'Deep Empire Bros.',
    image: 'deep-empire-bros',
    url: 'https://deepempirebros.com/',
    body: {
      es: 'Sitio para una firma de abogados y financieros en Medellín que asesora a empresas en temas legales y financieros. Hecho con Next.js y Tailwind CSS.',
      en: 'A website for a firm of lawyers and financiers in Medellín that advises companies on legal and financial matters. Built with Next.js and Tailwind CSS.',
    },
    tech: [{ name: 'Next.js', icon: 'nextdotjs' }, { name: 'Tailwind CSS', icon: 'tailwindcss' }],
  },
  {
    name: 'Exotik Zoo',
    image: 'exotik-zoo',
    body: {
      es: 'Landing page para una empresa de cuidado de animales exóticos y mascotas: peces, aves, roedores, insectos, perros y gatos. Hecha con React y Tailwind CSS.',
      en: 'A landing page for an exotic animal and pet care business: fish, birds, rodents, insects, dogs and cats. Built with React and Tailwind CSS.',
    },
    tech: [{ name: 'React', icon: 'react' }, { name: 'Tailwind CSS', icon: 'tailwindcss' }],
  },
];

/** Juan Pablo's switch on Uiverse (MIT). It is also the theme switch of this site. */
export const uiverseSwitch = {
  url: 'https://uiverse.io/juanpabl0svn/mighty-fireant-46',
  views: '4.1K',
  saves: '260',
};

/** Personal and open source work, all public on GitHub. Facts come from each repo's own code. */
export interface OpenProject {
  name: string;
  repos: string[];
  title: L;
  body: L;
  tree: string[];
  tech: Tech[];
  stars?: number;
}

export const openSource: OpenProject[] = [
  {
    name: 'rappi-u',
    repos: ['rapi-u-delivery', 'rappi-u-api'],
    title: { es: 'Rappi U: domicilios en la universidad', en: 'Rappi U: campus deliveries' },
    body: {
      es: 'App móvil en Flutter para repartidores (Riverpod, go_router) y una API en Spring Boot 3 con Clean Architecture: dominio, casos de uso e infraestructura separados, JPA y documentación OpenAPI.',
      en: 'A Flutter app for couriers (Riverpod, go_router) and a Spring Boot 3 API with Clean Architecture: domain, use cases and infrastructure kept apart, JPA and OpenAPI docs.',
    },
    tree: ['lib/screens', 'lib/infraestructure/providers', 'src/…/domain/repositories', 'src/…/application/usecases', 'docker-compose.yml'],
    tech: [{ name: 'Flutter', icon: 'flutter' }, { name: 'Spring Boot', icon: 'springboot' }, { name: 'Docker', icon: 'docker' }],
  },
  {
    name: 'payment-app',
    repos: ['payment-app'],
    title: { es: 'Payment App: pagos en línea', en: 'Payment App: online payments' },
    body: {
      es: 'Frontend en React con Vite y Redux Toolkit, backend en NestJS con Prisma y Swagger, MySQL y la pasarela Wompi en modo de pruebas. Todo con Docker Compose y desplegado en AWS EC2.',
      en: 'A React front end with Vite and Redux Toolkit, a NestJS back end with Prisma and Swagger, MySQL and the Wompi gateway in test mode. All on Docker Compose, deployed to AWS EC2.',
    },
    tree: ['payment-app-front/src', 'payment-app-back/src/transactions', 'payment-app-back/prisma', 'docker-compose.yml'],
    tech: [{ name: 'React', icon: 'react' }, { name: 'NestJS', icon: 'nestjs' }, { name: 'Prisma', icon: 'prisma' }, { name: 'MySQL', icon: 'mysql' }],
  },
  {
    name: 'social-media-app',
    repos: ['social-media-app'],
    title: { es: 'Una red social estilo Instagram', en: 'An Instagram-style social network' },
    body: {
      es: 'Angular con SSR y Tailwind, pruebas de punta a punta con Cypress; detrás, NestJS con Prisma, Socket.io para el tiempo real y Firebase para los archivos. Con análisis en SonarQube.',
      en: 'Angular with SSR and Tailwind, end-to-end tests with Cypress; behind it, NestJS with Prisma, Socket.io for real time and Firebase for files. Analyzed with SonarQube.',
    },
    tree: ['front/src', 'front/cypress', 'back/src/modules', 'back/prisma', 'sonar-project.properties'],
    tech: [{ name: 'Angular', icon: 'angular' }, { name: 'NestJS', icon: 'nestjs' }, { name: 'Socket.io', icon: 'socketdotio' }, { name: 'Cypress', icon: 'cypress' }],
  },
  {
    name: 'real-state-front',
    repos: ['real-state-front'],
    title: { es: 'Plataforma inmobiliaria', en: 'Real estate platform' },
    body: {
      es: 'Next.js con Prisma, NextAuth y Supabase, archivos en S3, formularios con React Hook Form, textos en varios idiomas y contenedores con Docker.',
      en: 'Next.js with Prisma, NextAuth and Supabase, files on S3, forms with React Hook Form, multi-language copy and Docker containers.',
    },
    tree: ['src/app', 'src/components', 'src/i18n', 'prisma', 'docker-compose.yml'],
    tech: [{ name: 'Next.js', icon: 'nextdotjs' }, { name: 'Prisma', icon: 'prisma' }, { name: 'Supabase', icon: 'supabase' }, { name: 'Docker', icon: 'docker' }],
  },
  {
    name: 'nestjs-template',
    repos: ['nestjs-template'],
    stars: 1,
    title: { es: 'Plantilla para APIs en NestJS', en: 'NestJS API template' },
    body: {
      es: 'El punto de partida que uso para APIs: NestJS sobre Fastify, Prisma, autenticación con JWT y Passport, WebSockets y pruebas con Jest.',
      en: 'The starting point I use for APIs: NestJS on Fastify, Prisma, JWT and Passport auth, WebSockets and Jest tests.',
    },
    tree: ['src', 'prisma', 'test', 'nest-cli.json'],
    tech: [{ name: 'NestJS', icon: 'nestjs' }, { name: 'Fastify', icon: 'fastify' }, { name: 'Prisma', icon: 'prisma' }, { name: 'Jest', icon: 'jest' }],
  },
  {
    name: 'CIC',
    repos: ['CIC'],
    title: { es: 'CRUD con FastAPI y Angular', en: 'CRUD with FastAPI and Angular' },
    body: {
      es: 'Prueba técnica: API en FastAPI con SQLAlchemy y MySQL, frontend en Angular 17 con Tailwind, búsqueda en tiempo real y todo en Docker Compose.',
      en: 'A technical test: a FastAPI API with SQLAlchemy and MySQL, an Angular 17 front end with Tailwind, live search, all on Docker Compose.',
    },
    tree: ['back/src', 'front/src', 'docker-compose.yml'],
    tech: [{ name: 'FastAPI', icon: 'fastapi' }, { name: 'Angular', icon: 'angular' }, { name: 'MySQL', icon: 'mysql' }, { name: 'Docker', icon: 'docker' }],
  },
];

export const teaching: { title: L; body: L }[] = [
  {
    title: { es: 'Instructor en UDev', en: 'Instructor at UDev' },
    body: {
      es: 'Diseñé y di el currículo anual de desarrollo web de UDev, la comunidad de desarrolladores de la Universidad de Medellín: JavaScript, React y fundamentos full stack, con proyectos y revisiones de código.',
      en: 'I designed and taught the yearly web development curriculum at UDev, the developer community of Universidad de Medellín: JavaScript, React and full stack fundamentals, with projects and code reviews.',
    },
  },
  {
    title: { es: 'Monitor académico', en: 'Teaching assistant' },
    body: {
      es: 'Como monitor de Ingeniería de Requisitos dirigí talleres de requisitos y metodologías ágiles para grupos de más de 40 estudiantes.',
      en: 'As a Requirements Engineering teaching assistant, I ran workshops on requirements and agile methods for groups of more than 40 students.',
    },
  },
  {
    title: { es: 'Líder de equipo', en: 'Team lead' },
    body: {
      es: 'En Spider Security lidero un equipo de 3 personas. Enseñar también es dejar buenas prácticas: code review, ramas protegidas, CI/CD y documentación en la wiki.',
      en: 'At Spider Security I lead a team of 3. Teaching is also leaving good habits behind: code review, protected branches, CI/CD and documentation in the wiki.',
    },
  },
];

export interface Cert {
  name: string;
  issuer: string;
  /** when it was issued, as the credential itself says */
  date: L;
  /** public credential page (Credly, Coursera) */
  url?: string;
  /** certificate file served by the site, from public/certs (private data blurred) */
  file?: string;
  /** course length, as the certificate states it */
  hours?: number;
  expired?: boolean;
}

// Dates checked against each credential: Credly, Coursera and the certificate PDFs.
export const certs: Cert[] = [
  {
    name: 'Protocolo Empresarial',
    issuer: 'Universidad de Medellín',
    date: { es: 'oct – nov 2025', en: 'Oct – Nov 2025' },
    hours: 24,
    file: '/certs/udem-protocolo-empresarial.pdf',
  },
  {
    name: 'Designing Event-Driven Architectures',
    issuer: 'AWS Training & Certification',
    date: { es: 'sep 2025', en: 'Sep 2025' },
    file: '/certs/aws-designing-event-driven-architectures.pdf',
  },
  {
    name: 'Diplomatura en Herramientas Informáticas de Productividad Empresarial',
    issuer: 'Universidad de Medellín',
    date: { es: 'ene 2022 – oct 2023', en: 'Jan 2022 – Oct 2023' },
    hours: 120,
    file: '/certs/udem-diplomatura-herramientas-productividad.pdf',
  },
  {
    name: 'Scrum Foundation Professional Certificate (SFPC)',
    issuer: 'CertiProf',
    date: { es: 'sep 2023 – sep 2026', en: 'Sep 2023 – Sep 2026' },
    url: 'https://www.credly.com/badges/3c9eedad-0ea0-43dc-bee9-28ff929f7694/public_url',
    expired: true,
  },
  {
    name: 'MIPG — Modelo Integrado de Planeación y Gestión',
    issuer: 'Función Pública',
    date: { es: 'jun 2023', en: 'Jun 2023' },
    file: '/certs/mipg-funcion-publica.pdf',
  },
  {
    name: 'Manejo Práctico de Datos en Excel',
    issuer: 'Universidad de Medellín',
    date: { es: 'ago – oct 2022', en: 'Aug – Oct 2022' },
    hours: 40,
    file: '/certs/udem-manejo-practico-datos-excel.pdf',
  },
  {
    name: 'AWS Educate — Introduction to Cloud 101',
    issuer: 'AWS',
    date: { es: 'jul 2022', en: 'Jul 2022' },
    url: 'https://www.credly.com/badges/808abcec-dd1e-4150-9147-61785e2bf79e/public_url',
  },
  {
    name: 'Design Thinking for Innovation',
    issuer: 'University of Virginia · Coursera',
    date: { es: 'oct 2021', en: 'Oct 2021' },
    url: 'https://www.coursera.org/account/accomplishments/verify/PCCPH2PAL74A',
  },
];

export const learningNow: L[] = [
  {
    es: 'IA: ingeniería de agentes y workflows con Claude Code y la API de Claude. Lo próximo es llevar el agente de atención de Terque al siguiente nivel.',
    en: 'AI: agent and workflow engineering with Claude Code and the Claude API. Next up is taking the Terque customer service agent to the next level.',
  },
  {
    es: 'Inglés: tengo B2 certificado por la universidad y me estoy preparando para el EF SET.',
    en: 'English: I have a B2 certified by my university and I am preparing for the EF SET.',
  },
  {
    es: 'Seguridad: aprendo ISO/IEC 27001 en la práctica, acompañando la certificación de Spider Security.',
    en: 'Security: I am learning ISO/IEC 27001 hands-on, supporting the Spider Security certification.',
  },
];

export const services: { title: L; body: L }[] = [
  {
    title: { es: 'Aplicaciones web y móviles a la medida', en: 'Custom web and mobile apps' },
    body: {
      es: 'De la idea a producción, con Next.js, Laravel y Flutter para iOS y Android.',
      en: 'From idea to production, with Next.js, Laravel and Flutter for iOS and Android.',
    },
  },
  {
    title: { es: 'APIs y backends que aguantan', en: 'APIs and backends that hold up' },
    body: {
      es: 'Microservicios, colas e integraciones con reintentos, para que una falla no tumbe todo.',
      en: 'Microservices, queues and integrations with retries, so one failure does not take everything down.',
    },
  },
  {
    title: { es: 'Nube a un costo justo', en: 'Cloud at a fair cost' },
    body: {
      es: 'Infraestructura como código en AWS, ambientes separados y monitoreo. Bajé cerca de 69% el costo de una plataforma.',
      en: 'Infrastructure as code on AWS, separate environments and monitoring. I cut one platform’s cost by about 69%.',
    },
  },
  {
    title: { es: 'Seguridad para tu plataforma', en: 'Security for your platform' },
    body: {
      es: 'Cloudflare (WAF, DDoS, Zero Trust), control de accesos y apoyo técnico en ISO 27001.',
      en: 'Cloudflare (WAF, DDoS, Zero Trust), access control and technical support for ISO 27001.',
    },
  },
  {
    title: { es: 'Agentes de IA para tu negocio', en: 'AI agents for your business' },
    body: {
      es: 'Agentes que cotizan, atienden y clasifican casos conectados a tus sistemas, con reglas claras y una persona cuando hace falta. Los construyo con Claude, Gemini y Google ADK.',
      en: 'Agents that quote, answer and sort cases, connected to your systems, with clear rules and a person when needed. I build them with Claude, Gemini and Google ADK.',
    },
  },
];

export const links = {
  email: 'juanpablo@yconsultores.com',
  linkedin: 'https://www.linkedin.com/in/juan-pablo-sanchez-villegas/',
  github: 'https://github.com/juanpabl0svn',
  whatsapp: 'https://wa.me/573004353401',
  phone: '+57 300 435 3401',
  cv: { es: '/cv/Juan-Pablo-Sanchez-CV-ES.pdf', en: '/cv/Juan-Pablo-Sanchez-CV-EN.pdf' } as L,
};
