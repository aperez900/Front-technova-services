import { Chart } from "@/components/ui/chart"
// TechNova Services - Admin Dashboard JavaScript

// Mock data for demonstration
const mockData = {
  services: [
    {
      id: 1,
      name: "Desarrollo Web Personalizado",
      category: "desarrollo",
      price: 2500,
      available: 15,
      status: "active",
    },
    { id: 2, name: "Aplicaciones Móviles", category: "desarrollo", price: 4500, available: 8, status: "active" },
    { id: 3, name: "Consultoría Tecnológica", category: "consultoria", price: 1800, available: 20, status: "active" },
    { id: 4, name: "E-commerce Avanzado", category: "desarrollo", price: 3200, available: 12, status: "active" },
    { id: 5, name: "Desarrollo de APIs", category: "desarrollo", price: 2800, available: 18, status: "active" },
    { id: 6, name: "Diseño UX/UI", category: "diseno", price: 2200, available: 25, status: "active" },
  ],
  clients: [
    { id: 1, name: "María González", email: "maria@example.com", phone: "+1-555-0101", orders: 3, totalSpent: 7500 },
    { id: 2, name: "Carlos Rodríguez", email: "carlos@example.com", phone: "+1-555-0102", orders: 2, totalSpent: 5200 },
    { id: 3, name: "Ana Martínez", email: "ana@example.com", phone: "+1-555-0103", orders: 1, totalSpent: 2500 },
    { id: 4, name: "Luis Fernández", email: "luis@example.com", phone: "+1-555-0104", orders: 4, totalSpent: 12800 },
    { id: 5, name: "Sofia López", email: "sofia@example.com", phone: "+1-555-0105", orders: 2, totalSpent: 4600 },
  ],
  orders: [
    {
      id: 1001,
      client: "María González",
      service: "Desarrollo Web",
      date: "2024-01-15",
      total: 2500,
      status: "completed",
    },
    {
      id: 1002,
      client: "Carlos Rodríguez",
      service: "App Móvil",
      date: "2024-01-14",
      total: 4500,
      status: "in-progress",
    },
    { id: 1003, client: "Ana Martínez", service: "Consultoría", date: "2024-01-13", total: 1800, status: "pending" },
    { id: 1004, client: "Luis Fernández", service: "E-commerce", date: "2024-01-12", total: 3200, status: "completed" },
    {
      id: 1005,
      client: "Sofia López",
      service: "Diseño UX/UI",
      date: "2024-01-11",
      total: 2200,
      status: "in-progress",
    },
  ],
}

// Current section
let currentSection = "dashboard"

// Charts instances
let salesChart = null
let servicesChart = null
let categoryRevenueChart = null
let clientTrendChart = null

// DOM Content Loaded
document.addEventListener("DOMContentLoaded", () => {
  // Check authentication
  const session = window.AdminAuth?.requireAdminAuth()
  if (!session) return

  // Initialize dashboard
  initDashboard(session)

  // Setup event listeners
  setupEventListeners()

  // Initialize icons
  window.lucide.createIcons()

  // Start real-time updates
  startRealTimeUpdates()
})

// Initialize dashboard
function initDashboard(session) {
  // Update admin username
  document.getElementById("admin-username").textContent = session.username

  // Load initial section
  showSection("dashboard")

  // Initialize charts
  setTimeout(() => {
    initCharts()
  }, 100)

  // Load data
  loadServicesTable()
  loadClientsTable()
  loadOrdersTable()
}

// Setup event listeners
function setupEventListeners() {
  // Sidebar navigation
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault()
      const section = e.currentTarget.dataset.section
      showSection(section)
    })
  })

  // Sidebar toggle (mobile)
  const sidebarToggle = document.getElementById("sidebar-toggle")
  const sidebar = document.getElementById("sidebar")
  const sidebarOverlay = document.getElementById("sidebar-overlay")

  if (sidebarToggle) {
    sidebarToggle.addEventListener("click", () => {
      sidebar.classList.toggle("-translate-x-full")
      sidebarOverlay.classList.toggle("hidden")
    })
  }

  if (sidebarOverlay) {
    sidebarOverlay.addEventListener("click", () => {
      sidebar.classList.add("-translate-x-full")
      sidebarOverlay.classList.add("hidden")
    })
  }

  // Logout button
  const logoutBtn = document.getElementById("logout-btn")
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      if (confirm("¿Estás seguro de que quieres cerrar sesión?")) {
        window.AdminAuth?.adminLogout()
      }
    })
  }

  // Order status filter
  const orderStatusFilter = document.getElementById("order-status-filter")
  if (orderStatusFilter) {
    orderStatusFilter.addEventListener("change", (e) => {
      filterOrders(e.target.value)
    })
  }

  // Add buttons
  document.getElementById("add-service-btn")?.addEventListener("click", () => {
    alert("Funcionalidad de agregar servicio - En desarrollo")
  })

  document.getElementById("add-client-btn")?.addEventListener("click", () => {
    alert("Funcionalidad de agregar cliente - En desarrollo")
  })
}

// Show section
function showSection(sectionName) {
  // Update current section
  currentSection = sectionName

  // Hide all sections
  document.querySelectorAll(".section").forEach((section) => {
    section.classList.remove("active")
  })

  // Show target section
  const targetSection = document.getElementById(`${sectionName}-section`)
  if (targetSection) {
    targetSection.classList.add("active")
  }

  // Update navigation
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.remove("active")
  })
  document.querySelector(`[data-section="${sectionName}"]`)?.classList.add("active")

  // Update page title
  updatePageTitle(sectionName)

  // Initialize section-specific functionality
  if (sectionName === "analytics") {
    setTimeout(() => {
      initAnalyticsCharts()
    }, 100)
  }
}

// Update page title
function updatePageTitle(section) {
  const titles = {
    dashboard: { title: "Dashboard", subtitle: "Resumen general del sistema" },
    services: { title: "Gestión de Servicios", subtitle: "Administra tu catálogo de servicios" },
    clients: { title: "Gestión de Clientes", subtitle: "Administra tu base de clientes" },
    orders: { title: "Gestión de Pedidos", subtitle: "Administra pedidos y solicitudes" },
    analytics: { title: "Analíticas Avanzadas", subtitle: "Métricas y estadísticas detalladas" },
    settings: { title: "Configuración", subtitle: "Ajustes del sistema y preferencias" },
  }

  const titleInfo = titles[section] || titles.dashboard
  document.getElementById("page-title").textContent = titleInfo.title
  document.getElementById("page-subtitle").textContent = titleInfo.subtitle
}

// Initialize charts
function initCharts() {
  // Sales Chart
  const salesCtx = document.getElementById("salesChart")
  if (salesCtx) {
    salesChart = new Chart(salesCtx, {
      type: "line",
      data: {
        labels: ["Ene", "Feb", "Mar", "Abr", "May", "Jun"],
        datasets: [
          {
            label: "Ventas ($)",
            data: [32000, 38000, 35000, 42000, 39000, 45000],
            borderColor: "rgb(59, 130, 246)",
            backgroundColor: "rgba(59, 130, 246, 0.1)",
            tension: 0.4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: (value) => "$" + value.toLocaleString(),
            },
          },
        },
      },
    })
  }

  // Services Chart
  const servicesCtx = document.getElementById("servicesChart")
  if (servicesCtx) {
    servicesChart = new Chart(servicesCtx, {
      type: "doughnut",
      data: {
        labels: ["Desarrollo Web", "Apps Móviles", "Consultoría", "Diseño UX/UI"],
        datasets: [
          {
            data: [35, 25, 20, 20],
            backgroundColor: ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"],
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom",
          },
        },
      },
    })
  }
}

// Initialize analytics charts
function initAnalyticsCharts() {
  // Category Revenue Chart
  const categoryCtx = document.getElementById("categoryRevenueChart")
  if (categoryCtx && !categoryRevenueChart) {
    categoryRevenueChart = new Chart(categoryCtx, {
      type: "bar",
      data: {
        labels: ["Desarrollo", "Diseño", "Consultoría", "Marketing", "Soporte"],
        datasets: [
          {
            label: "Ingresos ($)",
            data: [28000, 15000, 12000, 8000, 5000],
            backgroundColor: "rgba(59, 130, 246, 0.8)",
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: (value) => "$" + value.toLocaleString(),
            },
          },
        },
      },
    })
  }

  // Client Trend Chart
  const clientCtx = document.getElementById("clientTrendChart")
  if (clientCtx && !clientTrendChart) {
    clientTrendChart = new Chart(clientCtx, {
      type: "line",
      data: {
        labels: ["Ene", "Feb", "Mar", "Abr", "May", "Jun"],
        datasets: [
          {
            label: "Nuevos Clientes",
            data: [15, 22, 18, 28, 25, 32],
            borderColor: "rgb(16, 185, 129)",
            backgroundColor: "rgba(16, 185, 129, 0.1)",
            tension: 0.4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
        },
        scales: {
          y: {
            beginAtZero: true,
          },
        },
      },
    })
  }
}

// Load services table
function loadServicesTable() {
  const tbody = document.getElementById("services-table-body")
  if (!tbody) return

  tbody.innerHTML = mockData.services
    .map(
      (service) => `
    <tr class="border-b border-border hover:bg-muted/30">
      <td class="py-3 px-4">
        <div class="font-medium">${service.name}</div>
      </td>
      <td class="py-3 px-4">
        <span class="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs">${getCategoryName(service.category)}</span>
      </td>
      <td class="py-3 px-4 font-medium">$${service.price.toLocaleString()}</td>
      <td class="py-3 px-4">${service.available}</td>
      <td class="py-3 px-4">
        <span class="px-2 py-1 bg-green-500/10 text-green-500 rounded-full text-xs">Activo</span>
      </td>
      <td class="py-3 px-4">
        <div class="flex space-x-2">
          <button class="p-1 text-primary hover:bg-primary/10 rounded" onclick="editService(${service.id})">
            <i data-lucide="edit" class="w-4 h-4"></i>
          </button>
          <button class="p-1 text-destructive hover:bg-destructive/10 rounded" onclick="deleteService(${service.id})">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      </td>
    </tr>
  `,
    )
    .join("")

  // Reinitialize icons
  window.lucide.createIcons()
}

// Load clients table
function loadClientsTable() {
  const tbody = document.getElementById("clients-table-body")
  if (!tbody) return

  tbody.innerHTML = mockData.clients
    .map(
      (client) => `
    <tr class="border-b border-border hover:bg-muted/30">
      <td class="py-3 px-4">
        <div class="font-medium">${client.name}</div>
      </td>
      <td class="py-3 px-4">${client.email}</td>
      <td class="py-3 px-4">${client.phone}</td>
      <td class="py-3 px-4">${client.orders}</td>
      <td class="py-3 px-4 font-medium">$${client.totalSpent.toLocaleString()}</td>
      <td class="py-3 px-4">
        <div class="flex space-x-2">
          <button class="p-1 text-primary hover:bg-primary/10 rounded" onclick="viewClient(${client.id})">
            <i data-lucide="eye" class="w-4 h-4"></i>
          </button>
          <button class="p-1 text-primary hover:bg-primary/10 rounded" onclick="editClient(${client.id})">
            <i data-lucide="edit" class="w-4 h-4"></i>
          </button>
        </div>
      </td>
    </tr>
  `,
    )
    .join("")

  // Reinitialize icons
  window.lucide.createIcons()
}

// Load orders table
function loadOrdersTable(filter = "all") {
  const tbody = document.getElementById("orders-table-body")
  if (!tbody) return

  let filteredOrders = mockData.orders
  if (filter !== "all") {
    filteredOrders = mockData.orders.filter((order) => order.status === filter)
  }

  tbody.innerHTML = filteredOrders
    .map(
      (order) => `
    <tr class="border-b border-border hover:bg-muted/30">
      <td class="py-3 px-4 font-medium">#${order.id}</td>
      <td class="py-3 px-4">${order.client}</td>
      <td class="py-3 px-4">${order.service}</td>
      <td class="py-3 px-4">${formatDate(order.date)}</td>
      <td class="py-3 px-4 font-medium">$${order.total.toLocaleString()}</td>
      <td class="py-3 px-4">
        <span class="px-2 py-1 rounded-full text-xs ${getStatusClass(order.status)}">${getStatusText(order.status)}</span>
      </td>
      <td class="py-3 px-4">
        <div class="flex space-x-2">
          <button class="p-1 text-primary hover:bg-primary/10 rounded" onclick="viewOrder(${order.id})">
            <i data-lucide="eye" class="w-4 h-4"></i>
          </button>
          <button class="p-1 text-primary hover:bg-primary/10 rounded" onclick="editOrder(${order.id})">
            <i data-lucide="edit" class="w-4 h-4"></i>
          </button>
        </div>
      </td>
    </tr>
  `,
    )
    .join("")

  // Reinitialize icons
  window.lucide.createIcons()
}

// Filter orders
function filterOrders(status) {
  loadOrdersTable(status)
}

// Utility functions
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

function getStatusClass(status) {
  const classes = {
    pending: "bg-yellow-500/10 text-yellow-500",
    "in-progress": "bg-blue-500/10 text-blue-500",
    completed: "bg-green-500/10 text-green-500",
    cancelled: "bg-red-500/10 text-red-500",
  }
  return classes[status] || "bg-gray-500/10 text-gray-500"
}

function getStatusText(status) {
  const texts = {
    pending: "Pendiente",
    "in-progress": "En Progreso",
    completed: "Completado",
    cancelled: "Cancelado",
  }
  return texts[status] || status
}

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString("es-ES", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

// Action functions (placeholders)
function editService(id) {
  alert(`Editar servicio ID: ${id} - Funcionalidad en desarrollo`)
}

function deleteService(id) {
  if (confirm("¿Estás seguro de que quieres eliminar este servicio?")) {
    alert(`Servicio ID: ${id} eliminado - Funcionalidad en desarrollo`)
  }
}

function viewClient(id) {
  alert(`Ver cliente ID: ${id} - Funcionalidad en desarrollo`)
}

function editClient(id) {
  alert(`Editar cliente ID: ${id} - Funcionalidad en desarrollo`)
}

function viewOrder(id) {
  alert(`Ver pedido ID: ${id} - Funcionalidad en desarrollo`)
}

function editOrder(id) {
  alert(`Editar pedido ID: ${id} - Funcionalidad en desarrollo`)
}

// Real-time updates
function startRealTimeUpdates() {
  // Update current time
  function updateTime() {
    const now = new Date()
    const timeString = now.toLocaleString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
    const timeElement = document.getElementById("current-time")
    if (timeElement) {
      timeElement.textContent = timeString
    }
  }

  // Update time immediately and then every second
  updateTime()
  setInterval(updateTime, 1000)
}

// Export for global access
window.AdminDashboard = {
  showSection,
  loadServicesTable,
  loadClientsTable,
  loadOrdersTable,
  filterOrders,
}
