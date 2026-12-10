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
      es: 'Volví para liderar el equipo de desarrollo (3 personas) y modernizar la plataforma: API en Laravel 12, frontend en Next.js, microservicios en Python y una app en Flutter para iOS y Android.',
      en: 'I came back to lead the development team (3 people) and modernize the platform: a Laravel 12 API, a Next.js frontend, Python microservices and a Flutter app for iOS and Android.',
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
      { value: '5 min → 30 s', label: { es: 'respuesta del chat con clientes, con un agente de IA', en: 'customer chat response time, with an AI agent' } },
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
  tags: string[];
}

export const projects: Project[] = [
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
    title: { es: 'Un chat que responde en segundos', en: 'A chat that answers in seconds' },
    body: {
      es: 'Un agente de IA para el chat con clientes bajó la respuesta de unos 5 minutos a unos 30 segundos, y le pasa la conversación a una persona cuando no está seguro.',
      en: 'An AI agent for customer chat cut response time from about 5 minutes to about 30 seconds, and hands the conversation to a person when it is not confident.',
    },
    tags: ['IA', 'Fallbacks', 'AWS'],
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

export const stack: { group: L; items: string }[] = [
  { group: { es: 'Backend', en: 'Backend' }, items: 'Laravel · Java 17 y Spring Boot 3 · Python · NestJS · Node.js' },
  { group: { es: 'Frontend y móvil', en: 'Frontend and mobile' }, items: 'Next.js · React · TypeScript · Flutter · Tailwind CSS' },
  { group: { es: 'Nube y DevOps', en: 'Cloud and DevOps' }, items: 'AWS · OpenTofu/Terraform · Kubernetes · Docker · Azure DevOps · GitHub Actions' },
  { group: { es: 'Seguridad y datos', en: 'Security and data' }, items: 'Cloudflare · ISO/IEC 27001 · PostgreSQL · Redis · RabbitMQ · SQS' },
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

export const certs: { name: string; issuer: string }[] = [
  { name: 'Designing Event-Driven Architectures', issuer: 'AWS' },
  { name: 'Scrum Foundation Professional Certificate (SFPC)', issuer: 'CertiProf' },
  { name: 'MIPG — Modelo Integrado de Planeación y Gestión', issuer: 'Gobierno de Colombia' },
  { name: 'AWS Educate — Introduction to Cloud 101', issuer: 'AWS' },
  { name: 'Design Thinking for Innovation', issuer: 'University of Virginia · Coursera' },
];

export const learningNow: L[] = [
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
    title: { es: 'Automatización con IA', en: 'AI automation' },
    body: {
      es: 'Agentes y chats con IA que se conectan a tus sistemas y saben cuándo pasarle el caso a una persona.',
      en: 'AI agents and chats that connect to your systems and know when to hand the case to a person.',
    },
  },
];

export const links = {
  email: 'juanpablo@yconsultores.com',
  linkedin: 'https://www.linkedin.com/in/juan-pablo-sanchez-villegas/',
  github: 'https://github.com/juanpabl0svn',
  cv: { es: '/cv/Juan-Pablo-Sanchez-CV-ES.pdf', en: '/cv/Juan-Pablo-Sanchez-CV-EN.pdf' } as L,
};
