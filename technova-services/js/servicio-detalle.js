// TechNova Services - Service Detail JavaScript

// Service detail data with extended information
const serviceDetails = {
  1: {
    features: [
      "Diseño responsive para todos los dispositivos",
      "Optimización SEO avanzada",
      "Sistema de gestión de contenidos",
      "Integración con redes sociales",
      "Formularios de contacto personalizados",
      "Análisis de rendimiento web",
    ],
    detailedDescription: `
      <p>Nuestro servicio de desarrollo web personalizado está diseñado para crear sitios web únicos que reflejen perfectamente la identidad de tu marca y cumplan con todos tus objetivos comerciales.</p>
      
      <p>Utilizamos las últimas tecnologías y mejores prácticas de la industria para garantizar que tu sitio web no solo se vea increíble, sino que también funcione de manera óptima en todos los dispositivos y navegadores.</p>
      
      <p>Cada proyecto incluye una fase de consultoría inicial donde analizamos tus necesidades específicas, tu audiencia objetivo y tus objetivos comerciales para crear una solución completamente personalizada.</p>
    `,
    process: [
      { step: 1, title: "Consultoría Inicial", description: "Análisis de necesidades y objetivos del proyecto" },
      { step: 2, title: "Diseño y Prototipado", description: "Creación de mockups y prototipos interactivos" },
      { step: 3, title: "Desarrollo", description: "Programación del sitio web con las mejores prácticas" },
      { step: 4, title: "Testing y Optimización", description: "Pruebas exhaustivas y optimización de rendimiento" },
      { step: 5, title: "Lanzamiento", description: "Puesta en producción y configuración final" },
      { step: 6, title: "Soporte", description: "Mantenimiento y soporte técnico continuo" },
    ],
    deliveryTime: "2-4 semanas",
  },
  2: {
    features: [
      "Desarrollo nativo para iOS y Android",
      "Interfaz de usuario intuitiva",
      "Integración con APIs externas",
      "Notificaciones push",
      "Almacenamiento offline",
      "Análisis de uso y métricas",
    ],
    detailedDescription: `
      <p>Desarrollamos aplicaciones móviles de alta calidad que ofrecen una experiencia de usuario excepcional en dispositivos iOS y Android.</p>
      
      <p>Nuestro enfoque se centra en crear aplicaciones que no solo sean visualmente atractivas, sino también funcionales, rápidas y fáciles de usar.</p>
      
      <p>Utilizamos tecnologías modernas como React Native y Flutter para garantizar un desarrollo eficiente y un rendimiento óptimo en ambas plataformas.</p>
    `,
    process: [
      { step: 1, title: "Análisis de Requisitos", description: "Definición de funcionalidades y arquitectura" },
      { step: 2, title: "Diseño UX/UI", description: "Creación de interfaces intuitivas y atractivas" },
      { step: 3, title: "Desarrollo MVP", description: "Desarrollo del producto mínimo viable" },
      { step: 4, title: "Testing Beta", description: "Pruebas con usuarios reales y feedback" },
      { step: 5, title: "Publicación", description: "Lanzamiento en App Store y Google Play" },
      { step: 6, title: "Mantenimiento", description: "Actualizaciones y mejoras continuas" },
    ],
    deliveryTime: "6-10 semanas",
  },
  3: {
    features: [
      "Análisis de infraestructura actual",
      "Recomendaciones estratégicas",
      "Plan de implementación detallado",
      "Optimización de procesos",
      "Capacitación del equipo",
      "Seguimiento y evaluación",
    ],
    detailedDescription: `
      <p>Nuestro servicio de consultoría tecnológica ayuda a las empresas a optimizar su infraestructura tecnológica y procesos digitales para mejorar la eficiencia y competitividad.</p>
      
      <p>Realizamos un análisis exhaustivo de tu situación actual y proporcionamos recomendaciones estratégicas basadas en las mejores prácticas de la industria.</p>
      
      <p>Nuestro equipo de expertos te acompañará durante todo el proceso de implementación para garantizar el éxito de la transformación digital.</p>
    `,
    process: [
      { step: 1, title: "Evaluación Inicial", description: "Análisis de la situación tecnológica actual" },
      { step: 2, title: "Identificación de Oportunidades", description: "Detección de áreas de mejora" },
      { step: 3, title: "Estrategia Personalizada", description: "Desarrollo de plan de acción específico" },
      { step: 4, title: "Implementación", description: "Ejecución de las recomendaciones" },
      { step: 5, title: "Capacitación", description: "Formación del equipo interno" },
      { step: 6, title: "Seguimiento", description: "Monitoreo y ajustes continuos" },
    ],
    deliveryTime: "3-6 semanas",
  },
  4: {
    features: [
      "Plataforma de e-commerce completa",
      "Sistema de pagos integrado",
      "Gestión de inventario",
      "Panel de administración",
      "Análisis de ventas",
      "Optimización para conversiones",
    ],
    detailedDescription: `
      <p>Creamos tiendas online completas y funcionales que maximizan las conversiones y proporcionan una experiencia de compra excepcional.</p>
      
      <p>Nuestras soluciones de e-commerce incluyen todas las funcionalidades necesarias para gestionar un negocio online exitoso.</p>
      
      <p>Integramos sistemas de pago seguros, gestión de inventario automatizada y herramientas de análisis para optimizar las ventas.</p>
    `,
    process: [
      { step: 1, title: "Planificación", description: "Definición de catálogo y funcionalidades" },
      { step: 2, title: "Diseño de Tienda", description: "Creación de la experiencia de compra" },
      { step: 3, title: "Desarrollo", description: "Programación de la plataforma" },
      { step: 4, title: "Integración de Pagos", description: "Configuración de métodos de pago" },
      { step: 5, title: "Testing", description: "Pruebas de funcionalidad y seguridad" },
      { step: 6, title: "Lanzamiento", description: "Puesta en marcha de la tienda" },
    ],
    deliveryTime: "4-8 semanas",
  },
  5: {
    features: [
      "APIs RESTful y GraphQL",
      "Documentación completa",
      "Autenticación y autorización",
      "Versionado de APIs",
      "Monitoreo y logging",
      "Escalabilidad automática",
    ],
    detailedDescription: `
      <p>Desarrollamos APIs robustas y escalables que permiten la integración perfecta entre diferentes sistemas y aplicaciones.</p>
      
      <p>Nuestras APIs están diseñadas siguiendo las mejores prácticas de la industria, garantizando seguridad, rendimiento y facilidad de uso.</p>
      
      <p>Proporcionamos documentación completa y herramientas de testing para facilitar la integración por parte de los desarrolladores.</p>
    `,
    process: [
      { step: 1, title: "Análisis de Requisitos", description: "Definición de endpoints y funcionalidades" },
      { step: 2, title: "Diseño de Arquitectura", description: "Estructura y patrones de la API" },
      { step: 3, title: "Desarrollo", description: "Implementación de endpoints" },
      { step: 4, title: "Documentación", description: "Creación de documentación técnica" },
      { step: 5, title: "Testing", description: "Pruebas de funcionalidad y rendimiento" },
      { step: 6, title: "Despliegue", description: "Puesta en producción y monitoreo" },
    ],
    deliveryTime: "3-6 semanas",
  },
  6: {
    features: [
      "Investigación de usuarios",
      "Wireframes y prototipos",
      "Diseño visual moderno",
      "Sistema de diseño",
      "Testing de usabilidad",
      "Guías de implementación",
    ],
    detailedDescription: `
      <p>Creamos interfaces de usuario intuitivas y atractivas que mejoran significativamente la experiencia del usuario y aumentan las conversiones.</p>
      
      <p>Nuestro proceso de diseño UX/UI se basa en investigación de usuarios y testing continuo para garantizar resultados óptimos.</p>
      
      <p>Desarrollamos sistemas de diseño completos que aseguran consistencia visual en todos los puntos de contacto con el usuario.</p>
    `,
    process: [
      { step: 1, title: "Investigación", description: "Análisis de usuarios y competencia" },
      { step: 2, title: "Wireframing", description: "Estructura y flujos de usuario" },
      { step: 3, title: "Prototipado", description: "Prototipos interactivos" },
      { step: 4, title: "Diseño Visual", description: "Aplicación de identidad visual" },
      { step: 5, title: "Testing", description: "Pruebas de usabilidad" },
      { step: 6, title: "Entrega", description: "Assets y guías de implementación" },
    ],
    deliveryTime: "2-4 semanas",
  },
  7: {
    features: [
      "Auditoría SEO completa",
      "Optimización on-page",
      "Estrategia de contenidos",
      "Link building",
      "Análisis de competencia",
      "Reportes mensuales",
    ],
    detailedDescription: `
      <p>Implementamos estrategias de SEO y marketing digital que aumentan significativamente la visibilidad online y el tráfico orgánico.</p>
      
      <p>Nuestro enfoque integral incluye optimización técnica, creación de contenido de calidad y estrategias de link building.</p>
      
      <p>Proporcionamos reportes detallados y análisis continuos para medir el progreso y ajustar las estrategias según sea necesario.</p>
    `,
    process: [
      { step: 1, title: "Auditoría Inicial", description: "Análisis completo del sitio web" },
      { step: 2, title: "Investigación de Keywords", description: "Identificación de palabras clave" },
      { step: 3, title: "Optimización On-Page", description: "Mejoras técnicas y de contenido" },
      { step: 4, title: "Estrategia de Contenidos", description: "Plan de creación de contenido" },
      { step: 5, title: "Link Building", description: "Construcción de autoridad" },
      { step: 6, title: "Monitoreo", description: "Seguimiento y optimización continua" },
    ],
    deliveryTime: "Ongoing",
  },
  8: {
    features: [
      "Soporte 24/7 disponible",
      "Monitoreo proactivo",
      "Actualizaciones de seguridad",
      "Backups automáticos",
      "Resolución rápida de incidencias",
      "Reportes de rendimiento",
    ],
    detailedDescription: `
      <p>Ofrecemos soporte técnico completo las 24 horas del día para garantizar el funcionamiento óptimo de todos tus sistemas tecnológicos.</p>
      
      <p>Nuestro equipo de expertos monitorea proactivamente tu infraestructura para prevenir problemas antes de que afecten a tu negocio.</p>
      
      <p>Incluimos actualizaciones de seguridad, backups automáticos y resolución rápida de cualquier incidencia técnica.</p>
    `,
    process: [
      { step: 1, title: "Configuración Inicial", description: "Setup de monitoreo y alertas" },
      { step: 2, title: "Monitoreo Continuo", description: "Vigilancia 24/7 de sistemas" },
      { step: 3, title: "Mantenimiento Preventivo", description: "Actualizaciones y optimizaciones" },
      { step: 4, title: "Resolución de Incidencias", description: "Respuesta rápida a problemas" },
      { step: 5, title: "Backups", description: "Copias de seguridad automáticas" },
      { step: 6, title: "Reportes", description: "Informes mensuales de rendimiento" },
    ],
    deliveryTime: "Ongoing",
  },
}

// Current service data
let currentService = null

// DOM Content Loaded
document.addEventListener("DOMContentLoaded", () => {
  // Initialize page
  initServiceDetailPage()

  // Load service from URL parameter
  loadServiceFromURL()

  // Setup event listeners
  setupEventListeners()

  // Initialize icons
  window.lucide.createIcons()
})

// Initialize service detail page
function initServiceDetailPage() {
  // Mobile menu functionality (reuse from main.js)
  if (window.initMobileMenu) {
    window.initMobileMenu()
  }
}

// Load service from URL parameter
function loadServiceFromURL() {
  const urlParams = new URLSearchParams(window.location.search)
  const serviceId = urlParams.get("id")

  if (serviceId) {
    loadService(Number.parseInt(serviceId))
  } else {
    showServiceNotFound()
  }
}

// Load service data
function loadService(serviceId) {
  // Show loading state
  showLoading()

  // Simulate API call delay
  setTimeout(() => {
    // Get service from services data (from servicios.js)
    const service =
      window.ServicesData?.allServices?.find((s) => s.id === serviceId) ||
      window.TechNovaServices?.services?.find((s) => s.id === serviceId)

    if (service) {
      currentService = service
      displayService(service)
      hideLoading()
    } else {
      hideLoading()
      showServiceNotFound()
    }
  }, 1000)
}

// Display service data
function displayService(service) {
  // Update page title
  document.title = `${service.name} - TechNova Services`

  // Update breadcrumb
  document.getElementById("service-breadcrumb").textContent = service.name

  // Update service info
  document.getElementById("service-image").src = service.image
  document.getElementById("service-image").alt = service.name
  document.getElementById("service-title").textContent = service.name
  document.getElementById("service-description").textContent = service.description
  document.getElementById("service-price").textContent = `$${service.price.toLocaleString()}`
  document.getElementById("service-category").textContent = getCategoryName(service.category)
  document.getElementById("service-availability").querySelector("span").textContent = `${service.available} disponibles`

  // Show promotion badge if applicable
  if (service.promotion) {
    document.getElementById("promotion-badge").classList.remove("hidden")
  }

  // Load extended service details
  const details = serviceDetails[service.id]
  if (details) {
    loadServiceFeatures(details.features)
    loadServiceDescription(details.detailedDescription)
    loadServiceProcess(details.process)
    document.getElementById("delivery-time").textContent = details.deliveryTime
  }

  // Load service tags
  loadServiceTags(service.tags)

  // Load related services
  loadRelatedServices(service.id, service.category)

  // Show service content
  document.getElementById("service-content").classList.remove("hidden")
}

// Load service features
function loadServiceFeatures(features) {
  const container = document.getElementById("service-features")
  container.innerHTML = features
    .map(
      (feature) => `
    <div class="flex items-start space-x-3 p-4 bg-card rounded-lg border border-border">
      <div class="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-0.5">
        <i data-lucide="check" class="w-4 h-4 text-primary"></i>
      </div>
      <span class="text-sm">${feature}</span>
    </div>
  `,
    )
    .join("")

  // Reinitialize icons
  window.lucide.createIcons()
}

// Load detailed description
function loadServiceDescription(description) {
  document.getElementById("service-detailed-description").innerHTML = description
}

// Load service process
function loadServiceProcess(process) {
  const container = document.getElementById("service-process")
  container.innerHTML = process
    .map(
      (step) => `
    <div class="flex items-start space-x-4 p-4 bg-card rounded-lg border border-border">
      <div class="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-semibold text-sm">
        ${step.step}
      </div>
      <div>
        <h4 class="font-semibold mb-1">${step.title}</h4>
        <p class="text-sm text-muted-foreground">${step.description}</p>
      </div>
    </div>
  `,
    )
    .join("")
}

// Load service tags
function loadServiceTags(tags) {
  const container = document.getElementById("service-tags")
  container.innerHTML = tags
    .map(
      (tag) => `
    <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">${tag}</span>
  `,
    )
    .join("")
}

// Load related services
function loadRelatedServices(currentServiceId, category) {
  const container = document.getElementById("related-services")

  // Get related services from the same category
  const allServices = window.ServicesData?.allServices || window.TechNovaServices?.services || []
  const relatedServices = allServices
    .filter((service) => service.id !== currentServiceId && service.category === category)
    .slice(0, 3)

  if (relatedServices.length === 0) {
    container.innerHTML = '<p class="text-sm text-muted-foreground">No hay servicios relacionados disponibles.</p>'
    return
  }

  container.innerHTML = relatedServices
    .map(
      (service) => `
    <a href="servicio-detalle.html?id=${service.id}" class="block p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
      <h4 class="font-medium text-sm mb-1">${service.name}</h4>
      <p class="text-xs text-muted-foreground mb-2">${service.description.substring(0, 60)}...</p>
      <div class="text-sm font-semibold text-primary">$${service.price.toLocaleString()}</div>
    </a>
  `,
    )
    .join("")
}

// Setup event listeners
function setupEventListeners() {
  // Hire service button
  const hireBtn = document.getElementById("hire-service-btn")
  if (hireBtn) {
    hireBtn.addEventListener("click", showHireModal)
  }

  // Modal close button
  const closeModal = document.getElementById("close-modal")
  if (closeModal) {
    closeModal.addEventListener("click", hideHireModal)
  }

  // Modal background click
  const modal = document.getElementById("hire-modal")
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        hideHireModal()
      }
    })
  }

  // Hire form submission
  const hireForm = document.getElementById("hire-form")
  if (hireForm) {
    hireForm.addEventListener("submit", handleHireFormSubmission)
  }
}

// Show hire modal
function showHireModal() {
  const modal = document.getElementById("hire-modal")
  if (modal) {
    modal.classList.remove("hidden")
    document.body.style.overflow = "hidden"
  }
}

// Hide hire modal
function hideHireModal() {
  const modal = document.getElementById("hire-modal")
  if (modal) {
    modal.classList.add("hidden")
    document.body.style.overflow = "auto"
  }
}

// Handle hire form submission
function handleHireFormSubmission(e) {
  e.preventDefault()

  const formData = new FormData(e.target)
  const data = Object.fromEntries(formData)

  // Show loading state
  const submitBtn = e.target.querySelector('button[type="submit"]')
  const originalText = submitBtn.textContent
  submitBtn.textContent = "Enviando..."
  submitBtn.disabled = true

  // Simulate form submission
  setTimeout(() => {
    hideHireModal()

    // Show success notification
    if (window.TechNovaServices?.showNotification) {
      window.TechNovaServices.showNotification(
        `¡Solicitud enviada! Te contactaremos pronto para ${currentService?.name}`,
        "success",
      )
    } else {
      alert(`¡Solicitud enviada! Te contactaremos pronto para ${currentService?.name}`)
    }

    // Reset form
    e.target.reset()
    submitBtn.textContent = originalText
    submitBtn.disabled = false
  }, 2000)
}

// Show loading state
function showLoading() {
  document.getElementById("loading-state").classList.remove("hidden")
  document.getElementById("service-content").classList.add("hidden")
  document.getElementById("service-not-found").classList.add("hidden")
}

// Hide loading state
function hideLoading() {
  document.getElementById("loading-state").classList.add("hidden")
}

// Show service not found
function showServiceNotFound() {
  document.getElementById("service-not-found").classList.remove("hidden")
  document.getElementById("service-content").classList.add("hidden")
  document.getElementById("loading-state").classList.add("hidden")
}

// Get category display name
function getCategoryName(category) {
  const categories = {
    desarrollo: "Desarrollo",
    diseno: "Diseño",
    consultoria: "Consultoría",
    marketing: "Marketing",
    soporte: "Soporte",
  }
  return categories[category] || category
}

// Export for other scripts
window.ServiceDetail = {
  currentService,
  loadService,
  showHireModal,
  hideHireModal,
}
