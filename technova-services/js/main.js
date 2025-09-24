// TechNova Services - Main JavaScript

// Import Lucide icons library
import lucide from "lucide"

// Services data
const services = [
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
  },
]

// DOM Content Loaded
document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide icons
  lucide.createIcons()

  // Mobile menu functionality
  initMobileMenu()

  // Load featured services on homepage
  if (document.getElementById("featured-services")) {
    loadFeaturedServices()
  }

  // Contact form functionality
  initContactForm()

  // Smooth scrolling for anchor links
  initSmoothScrolling()

  // Initialize animations
  initAnimations()
})

// Mobile menu functionality
function initMobileMenu() {
  const mobileMenuButton = document.getElementById("mobile-menu-button")
  const mobileMenu = document.getElementById("mobile-menu")

  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden")

      // Toggle icon
      const icon = mobileMenuButton.querySelector("[data-lucide]")
      if (mobileMenu.classList.contains("hidden")) {
        icon.setAttribute("data-lucide", "menu")
      } else {
        icon.setAttribute("data-lucide", "x")
      }
      lucide.createIcons()
    })
  }
}

// Load featured services
function loadFeaturedServices() {
  const container = document.getElementById("featured-services")
  if (!container) return

  const featuredServices = services.filter((service) => service.featured)

  container.innerHTML = featuredServices
    .map(
      (service) => `
        <div class="card p-6 hover-lift hover-glow animate-fade-in">
            <div class="aspect-video bg-muted rounded-lg mb-4 overflow-hidden">
                <img src="${service.image}" alt="${service.name}" class="w-full h-full object-cover">
            </div>
            <div class="space-y-4">
                <div class="flex items-start justify-between">
                    <h3 class="text-xl font-semibold text-balance">${service.name}</h3>
                    ${service.promotion ? '<span class="bg-destructive text-destructive-foreground text-xs px-2 py-1 rounded-full">Oferta</span>' : ""}
                </div>
                <p class="text-muted-foreground text-pretty">${service.description}</p>
                <div class="flex items-center justify-between">
                    <div class="text-2xl font-bold text-primary">$${service.price.toLocaleString()}</div>
                    <div class="text-sm text-muted-foreground">${service.available} disponibles</div>
                </div>
                <a href="servicio-detalle.html?id=${service.id}" class="btn btn-primary w-full text-center block">
                    Ver Más
                </a>
            </div>
        </div>
    `,
    )
    .join("")

  // Reinitialize icons
  lucide.createIcons()
}

// Contact form functionality
function initContactForm() {
  const contactForm = document.getElementById("contact-form")
  if (!contactForm) return

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    // Get form data
    const formData = new FormData(contactForm)
    const data = Object.fromEntries(formData)

    // Show loading state
    const submitButton = contactForm.querySelector('button[type="submit"]')
    const originalText = submitButton.textContent
    submitButton.textContent = "Enviando..."
    submitButton.disabled = true

    // Simulate form submission
    setTimeout(() => {
      alert("¡Mensaje enviado correctamente! Te contactaremos pronto.")
      contactForm.reset()
      submitButton.textContent = originalText
      submitButton.disabled = false
    }, 2000)
  })
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })
}

// Initialize animations
function initAnimations() {
  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-fade-in")
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  // Observe elements that should animate
  document.querySelectorAll(".card, .hero-content, .stats-item").forEach((el) => {
    observer.observe(el)
  })
}

// Utility functions
function formatPrice(price) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "USD",
  }).format(price)
}

function showNotification(message, type = "success") {
  // Create notification element
  const notification = document.createElement("div")
  notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg transition-all duration-300 ${
    type === "success" ? "bg-primary text-primary-foreground" : "bg-destructive text-destructive-foreground"
  }`
  notification.textContent = message

  // Add to DOM
  document.body.appendChild(notification)

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.opacity = "0"
    notification.style.transform = "translateX(100%)"
    setTimeout(() => {
      document.body.removeChild(notification)
    }, 300)
  }, 3000)
}

// Export services data for other pages
window.TechNovaServices = {
  services,
  formatPrice,
  showNotification,
}
