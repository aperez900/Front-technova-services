// TechNova Services - Services Catalog JavaScript

// Extended services data with more services
const allServices = [
  {
    id: 1,
    name: "Desarrollo Web Personalizado",
    description: "Creamos sitios web únicos y funcionales adaptados a las necesidades específicas de tu negocio.",
    price: 2500,
    image: "public/modern-web-development.png",
    category: "desarrollo",
    featured: true,
    available: 15,
    promotion: false,
    tags: ["responsive", "seo", "cms"],
  },
  {
    id: 2,
    name: "Aplicaciones Móviles",
    description: "Desarrollamos apps nativas e híbridas para iOS y Android con la mejor experiencia de usuario.",
    price: 4500,
    image: "public/mobile-app-development.png",
    category: "desarrollo",
    featured: true,
    available: 8,
    promotion: true,
    tags: ["ios", "android", "react-native"],
  },
  {
    id: 3,
    name: "Consultoría Tecnológica",
    description: "Asesoramiento experto para optimizar tu infraestructura tecnológica y procesos digitales.",
    price: 1800,
    image: "public/technology-consulting-business-strategy.jpg",
    category: "consultoria",
    featured: true,
    available: 20,
    promotion: false,
    tags: ["estrategia", "optimización", "análisis"],
  },
  {
    id: 4,
    name: "E-commerce Avanzado",
    description: "Tiendas online completas con sistemas de pago, inventario y análisis de ventas.",
    price: 3200,
    image: "public/modern-web-development.png",
    category: "desarrollo",
    featured: false,
    available: 12,
    promotion: true,
    tags: ["shopify", "woocommerce", "pagos"],
  },
  {
    id: 5,
    name: "Desarrollo de APIs",
    description: "APIs RESTful y GraphQL robustas para integrar sistemas y aplicaciones.",
    price: 2800,
    image: "public/api-development-coding.jpg",
    category: "desarrollo",
    featured: false,
    available: 18,
    promotion: false,
    tags: ["rest", "graphql", "microservicios"],
  },
  {
    id: 6,
    name: "Diseño UX/UI",
    description: "Interfaces intuitivas y atractivas que mejoran la experiencia del usuario.",
    price: 2200,
    image: "public/ux-ui-design-interface.jpg",
    category: "diseno",
    featured: false,
    available: 25,
    promotion: false,
    tags: ["figma", "prototipado", "usabilidad"],
  },
  {
    id: 7,
    name: "SEO y Marketing Digital",
    description: "Estrategias de posicionamiento web y marketing digital para aumentar tu visibilidad.",
    price: 1500,
    image: "public/seo-marketing-digital-analytics.jpg",
    category: "marketing",
    featured: false,
    available: 30,
    promotion: true,
    tags: ["seo", "sem", "analytics"],
  },
  {
    id: 8,
    name: "Soporte Técnico 24/7",
    description: "Mantenimiento y soporte continuo para garantizar el funcionamiento óptimo de tus sistemas.",
    price: 800,
    image: "public/technology-consulting-business-strategy.jpg",
    category: "soporte",
    featured: false,
    available: 50,
    promotion: false,
    tags: ["mantenimiento", "monitoreo", "backup"],
  },
  {
    id: 9,
    name: "Desarrollo de Software a Medida",
    description: "Soluciones de software personalizadas para automatizar procesos empresariales específicos.",
    price: 5500,
    image: "public/api-development-coding.jpg",
    category: "desarrollo",
    featured: false,
    available: 6,
    promotion: false,
    tags: ["custom", "automatización", "erp"],
  },
  {
    id: 10,
    name: "Auditoría de Seguridad",
    description: "Evaluación completa de la seguridad de tus sistemas y aplicaciones web.",
    price: 2000,
    image: "public/technology-consulting-business-strategy.jpg",
    category: "consultoria",
    featured: false,
    available: 15,
    promotion: false,
    tags: ["seguridad", "pentesting", "vulnerabilidades"],
  },
  {
    id: 11,
    name: "Migración a la Nube",
    description: "Migración segura y eficiente de tus sistemas a plataformas cloud como AWS, Azure o GCP.",
    price: 3800,
    image: "public/technology-consulting-business-strategy.jpg",
    category: "consultoria",
    featured: false,
    available: 10,
    promotion: true,
    tags: ["aws", "azure", "cloud"],
  },
  {
    id: 12,
    name: "Branding Digital",
    description: "Creación de identidad visual completa para tu marca en el entorno digital.",
    price: 1800,
    image: "public/ux-ui-design-interface.jpg",
    category: "diseno",
    featured: false,
    available: 20,
    promotion: false,
    tags: ["logo", "identidad", "brand"],
  },
]

// Current filters and sorting
let currentFilters = {
  search: "",
  category: "all",
  sort: "name",
}

let currentView = "grid"
let filteredServices = [...allServices]

// DOM Content Loaded
document.addEventListener("DOMContentLoaded", () => {
  // Initialize page
  initServicesPage()

  // Load all services initially
  loadServices()

  // Setup event listeners
  setupEventListeners()

  // Initialize icons
  window.lucide.createIcons()
})

// Initialize services page
function initServicesPage() {
  // Mobile menu functionality (reuse from main.js)
  window.initMobileMenu()

  // Update results count
  updateResultsInfo()
}

// Setup event listeners
function setupEventListeners() {
  // Search input
  const searchInput = document.getElementById("search-input")
  if (searchInput) {
    searchInput.addEventListener("input", debounce(handleSearch, 300))
  }

  // Category filters
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", handleCategoryFilter)
  })

  // Sort select
  const sortSelect = document.getElementById("sort-select")
  if (sortSelect) {
    sortSelect.addEventListener("change", handleSort)
  }

  // View toggles
  const gridView = document.getElementById("grid-view")
  const listView = document.getElementById("list-view")

  if (gridView) {
    gridView.addEventListener("click", () => setView("grid"))
  }

  if (listView) {
    listView.addEventListener("click", () => setView("list"))
  }

  // Clear filters
  const clearFilters = document.getElementById("clear-filters")
  if (clearFilters) {
    clearFilters.addEventListener("click", clearAllFilters)
  }
}

// Handle search
function handleSearch(e) {
  currentFilters.search = e.target.value.toLowerCase()
  filterAndDisplayServices()
}

// Handle category filter
function handleCategoryFilter(e) {
  // Update active state
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.remove("active")
  })
  e.target.classList.add("active")

  // Update filter
  currentFilters.category = e.target.dataset.category
  filterAndDisplayServices()
}

// Handle sort
function handleSort(e) {
  currentFilters.sort = e.target.value
  filterAndDisplayServices()
}

// Set view mode
function setView(view) {
  currentView = view

  // Update button states
  const gridBtn = document.getElementById("grid-view")
  const listBtn = document.getElementById("list-view")

  if (view === "grid") {
    gridBtn.classList.add("bg-primary", "text-primary-foreground")
    gridBtn.classList.remove("border", "border-border", "hover:bg-muted")
    listBtn.classList.remove("bg-primary", "text-primary-foreground")
    listBtn.classList.add("border", "border-border", "hover:bg-muted")
  } else {
    listBtn.classList.add("bg-primary", "text-primary-foreground")
    listBtn.classList.remove("border", "border-border", "hover:bg-muted")
    gridBtn.classList.remove("bg-primary", "text-primary-foreground")
    gridBtn.classList.add("border", "border-border", "hover:bg-muted")
  }

  // Re-render services with new view
  displayServices(filteredServices)
}

// Filter and display services
function filterAndDisplayServices() {
  showLoading()

  setTimeout(() => {
    // Apply filters
    filteredServices = allServices.filter((service) => {
      // Search filter
      const matchesSearch =
        currentFilters.search === "" ||
        service.name.toLowerCase().includes(currentFilters.search) ||
        service.description.toLowerCase().includes(currentFilters.search) ||
        service.tags.some((tag) => tag.toLowerCase().includes(currentFilters.search))

      // Category filter
      const matchesCategory = currentFilters.category === "all" || service.category === currentFilters.category

      return matchesSearch && matchesCategory
    })

    // Apply sorting
    filteredServices.sort((a, b) => {
      switch (currentFilters.sort) {
        case "name":
          return a.name.localeCompare(b.name)
        case "price-low":
          return a.price - b.price
        case "price-high":
          return b.price - a.price
        case "availability":
          return b.available - a.available
        default:
          return 0
      }
    })

    hideLoading()
    displayServices(filteredServices)
    updateResultsInfo()
  }, 500)
}

// Load services initially
function loadServices() {
  filteredServices = [...allServices]
  displayServices(filteredServices)
  updateResultsInfo()
}

// Display services
function displayServices(services) {
  const container = document.getElementById("services-container")
  const noResults = document.getElementById("no-results")

  if (!container) return

  if (services.length === 0) {
    container.classList.add("hidden")
    noResults.classList.remove("hidden")
    return
  }

  container.classList.remove("hidden")
  noResults.classList.add("hidden")

  // Update grid classes based on view
  if (currentView === "grid") {
    container.className = "grid md:grid-cols-2 lg:grid-cols-3 gap-8"
  } else {
    container.className = "space-y-6"
  }

  container.innerHTML = services
    .map((service) => {
      if (currentView === "grid") {
        return createServiceCard(service)
      } else {
        return createServiceListItem(service)
      }
    })
    .join("")

  // Reinitialize icons
  window.lucide.createIcons()
}

// Create service card (grid view)
function createServiceCard(service) {
  return `
        <div class="card p-6 hover-lift hover-glow animate-fade-in">
            <div class="aspect-video bg-muted rounded-lg mb-4 overflow-hidden relative">
                <img src="${service.image}" alt="${service.name}" class="w-full h-full object-cover">
                ${service.promotion ? '<div class="absolute top-2 right-2 bg-destructive text-destructive-foreground text-xs px-2 py-1 rounded-full">Oferta</div>' : ""}
            </div>
            <div class="space-y-4">
                <div class="flex items-start justify-between">
                    <h3 class="text-xl font-semibold text-balance">${service.name}</h3>
                    <span class="text-xs px-2 py-1 bg-muted rounded-full">${getCategoryName(service.category)}</span>
                </div>
                <p class="text-muted-foreground text-pretty">${service.description}</p>
                <div class="flex flex-wrap gap-1">
                    ${service.tags.map((tag) => `<span class="text-xs px-2 py-1 bg-primary/10 text-primary rounded">${tag}</span>`).join("")}
                </div>
                <div class="flex items-center justify-between">
                    <div class="text-2xl font-bold text-primary">$${service.price.toLocaleString()}</div>
                    <div class="text-sm text-muted-foreground">${service.available} disponibles</div>
                </div>
                <a href="servicio-detalle.html?id=${service.id}" class="btn btn-primary w-full text-center block">
                    Ver Más
                </a>
            </div>
        </div>
    `
}

// Create service list item (list view)
function createServiceListItem(service) {
  return `
        <div class="card p-6 hover-glow animate-fade-in">
            <div class="flex flex-col lg:flex-row gap-6">
                <div class="lg:w-64 flex-shrink-0">
                    <div class="aspect-video bg-muted rounded-lg overflow-hidden relative">
                        <img src="${service.image}" alt="${service.name}" class="w-full h-full object-cover">
                        ${service.promotion ? '<div class="absolute top-2 right-2 bg-destructive text-destructive-foreground text-xs px-2 py-1 rounded-full">Oferta</div>' : ""}
                    </div>
                </div>
                <div class="flex-1 space-y-4">
                    <div class="flex items-start justify-between">
                        <div>
                            <h3 class="text-2xl font-semibold text-balance">${service.name}</h3>
                            <span class="text-sm px-2 py-1 bg-muted rounded-full">${getCategoryName(service.category)}</span>
                        </div>
                        <div class="text-right">
                            <div class="text-3xl font-bold text-primary">$${service.price.toLocaleString()}</div>
                            <div class="text-sm text-muted-foreground">${service.available} disponibles</div>
                        </div>
                    </div>
                    <p class="text-muted-foreground text-pretty">${service.description}</p>
                    <div class="flex flex-wrap gap-1">
                        ${service.tags.map((tag) => `<span class="text-xs px-2 py-1 bg-primary/10 text-primary rounded">${tag}</span>`).join("")}
                    </div>
                    <div class="flex gap-4">
                        <a href="servicio-detalle.html?id=${service.id}" class="btn btn-primary">
                            Ver Detalles
                        </a>
                        <button class="btn btn-outline" onclick="addToCart(${service.id})">
                            Agregar al Carrito
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `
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

// Update results info
function updateResultsInfo() {
  const resultsCount = document.getElementById("results-count")
  if (resultsCount) {
    resultsCount.textContent = filteredServices.length
  }
}

// Show loading state
function showLoading() {
  const container = document.getElementById("services-container")
  const loading = document.getElementById("loading-state")
  const noResults = document.getElementById("no-results")

  if (container) container.classList.add("hidden")
  if (loading) loading.classList.remove("hidden")
  if (noResults) noResults.classList.add("hidden")
}

// Hide loading state
function hideLoading() {
  const loading = document.getElementById("loading-state")
  if (loading) loading.classList.add("hidden")
}

// Clear all filters
function clearAllFilters() {
  // Reset search
  const searchInput = document.getElementById("search-input")
  if (searchInput) {
    searchInput.value = ""
  }

  // Reset category
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.remove("active")
  })
  document.querySelector('.filter-btn[data-category="all"]').classList.add("active")

  // Reset sort
  const sortSelect = document.getElementById("sort-select")
  if (sortSelect) {
    sortSelect.value = "name"
  }

  // Reset filters
  currentFilters = {
    search: "",
    category: "all",
    sort: "name",
  }

  // Reload services
  filterAndDisplayServices()
}

// Add to cart functionality (placeholder)
function addToCart(serviceId) {
  const service = allServices.find((s) => s.id === serviceId)
  if (service) {
    window.TechNovaServices.showNotification(`${service.name} agregado al carrito`, "success")
  }
}

// Debounce utility function
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Export for other scripts
window.ServicesData = {
  allServices,
  filteredServices,
  currentFilters,
}

// Declare variables before using them
window.lucide = window.lucide || {}
window.initMobileMenu = window.initMobileMenu || (() => {})
