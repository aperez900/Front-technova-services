// TechNova Services - Admin Authentication JavaScript

// Demo credentials
const DEMO_CREDENTIALS = {
  username: "admin",
  password: "technova2024",
}

// Security settings
const SECURITY_CONFIG = {
  maxAttempts: 3,
  lockoutDuration: 5 * 60 * 1000, // 5 minutes in milliseconds
  sessionDuration: 24 * 60 * 60 * 1000, // 24 hours in milliseconds
}

// State management
let loginAttempts = 0
let isLockedOut = false
let lockoutTimer = null

// DOM Content Loaded
document.addEventListener("DOMContentLoaded", () => {
  // Initialize admin auth page
  initAdminAuth()

  // Check if already logged in
  checkExistingSession()

  // Setup event listeners
  setupEventListeners()

  // Initialize icons
  window.lucide.createIcons()

  // Check lockout status
  checkLockoutStatus()
})

// Initialize admin authentication
function initAdminAuth() {
  // Load login attempts from localStorage
  const storedAttempts = localStorage.getItem("admin_login_attempts")
  if (storedAttempts) {
    loginAttempts = Number.parseInt(storedAttempts)
  }

  // Auto-fill demo credentials for easier testing
  if (window.location.search.includes("demo=true")) {
    document.getElementById("username").value = DEMO_CREDENTIALS.username
    document.getElementById("password").value = DEMO_CREDENTIALS.password
  }
}

// Check existing session
function checkExistingSession() {
  const session = getAdminSession()
  if (session && session.isValid) {
    // Redirect to dashboard if already logged in
    showSuccessMessage("Sesión activa detectada. Redirigiendo...")
    setTimeout(() => {
      window.location.href = "dashboard.html"
    }, 1500)
  }
}

// Setup event listeners
function setupEventListeners() {
  // Login form submission
  const loginForm = document.getElementById("login-form")
  if (loginForm) {
    loginForm.addEventListener("submit", handleLogin)
  }

  // Password toggle
  const togglePassword = document.getElementById("toggle-password")
  if (togglePassword) {
    togglePassword.addEventListener("click", togglePasswordVisibility)
  }

  // Security modal close
  const closeSecurityModal = document.getElementById("close-security-modal")
  if (closeSecurityModal) {
    closeSecurityModal.addEventListener("click", hideSecurityModal)
  }

  // Auto-fill demo credentials on demo button click
  document.addEventListener("click", (e) => {
    if (e.target.tagName === "CODE") {
      const username = document.getElementById("username")
      const password = document.getElementById("password")

      if (e.target.textContent === "admin") {
        username.value = DEMO_CREDENTIALS.username
        username.focus()
      } else if (e.target.textContent === "technova2024") {
        password.value = DEMO_CREDENTIALS.password
        password.focus()
      }
    }
  })
}

// Handle login form submission
async function handleLogin(e) {
  e.preventDefault()

  // Check if locked out
  if (isLockedOut) {
    showSecurityModal()
    return
  }

  const formData = new FormData(e.target)
  const credentials = {
    username: formData.get("username").trim(),
    password: formData.get("password"),
    rememberMe: formData.get("remember-me") === "on",
  }

  // Show loading state
  showLoadingState()

  // Simulate authentication delay
  setTimeout(() => {
    authenticateUser(credentials)
  }, 1500)
}

// Authenticate user
function authenticateUser(credentials) {
  const isValid = validateCredentials(credentials)

  if (isValid) {
    // Successful login
    loginAttempts = 0
    localStorage.removeItem("admin_login_attempts")
    localStorage.removeItem("admin_lockout_time")

    // Create session
    createAdminSession(credentials)

    // Show success message
    showSuccessMessage("¡Acceso autorizado! Redirigiendo al panel...")

    // Redirect to dashboard
    setTimeout(() => {
      window.location.href = "dashboard.html"
    }, 2000)
  } else {
    // Failed login
    loginAttempts++
    localStorage.setItem("admin_login_attempts", loginAttempts.toString())

    hideLoadingState()

    if (loginAttempts >= SECURITY_CONFIG.maxAttempts) {
      // Lock out user
      initiateSecurityLockout()
    } else {
      // Show error message
      const remainingAttempts = SECURITY_CONFIG.maxAttempts - loginAttempts
      showErrorMessage(`Credenciales incorrectas. Te quedan ${remainingAttempts} intentos.`)
    }
  }
}

// Validate credentials
function validateCredentials(credentials) {
  return credentials.username === DEMO_CREDENTIALS.username && credentials.password === DEMO_CREDENTIALS.password
}

// Create admin session
function createAdminSession(credentials) {
  const session = {
    username: credentials.username,
    loginTime: Date.now(),
    expiresAt: Date.now() + SECURITY_CONFIG.sessionDuration,
    rememberMe: credentials.rememberMe,
    isValid: true,
  }

  // Store session
  if (credentials.rememberMe) {
    localStorage.setItem("admin_session", JSON.stringify(session))
  } else {
    sessionStorage.setItem("admin_session", JSON.stringify(session))
  }
}

// Get admin session
function getAdminSession() {
  let session = null

  // Try localStorage first (remember me)
  const localSession = localStorage.getItem("admin_session")
  if (localSession) {
    session = JSON.parse(localSession)
  }

  // Try sessionStorage
  if (!session) {
    const sessionSession = sessionStorage.getItem("admin_session")
    if (sessionSession) {
      session = JSON.parse(sessionSession)
    }
  }

  // Validate session
  if (session && session.expiresAt > Date.now()) {
    session.isValid = true
    return session
  }

  // Clean up expired session
  if (session) {
    clearAdminSession()
  }

  return null
}

// Clear admin session
function clearAdminSession() {
  localStorage.removeItem("admin_session")
  sessionStorage.removeItem("admin_session")
}

// Initiate security lockout
function initiateSecurityLockout() {
  isLockedOut = true
  const lockoutEndTime = Date.now() + SECURITY_CONFIG.lockoutDuration
  localStorage.setItem("admin_lockout_time", lockoutEndTime.toString())

  showSecurityModal()
  startLockoutTimer(lockoutEndTime)
}

// Check lockout status
function checkLockoutStatus() {
  const lockoutTime = localStorage.getItem("admin_lockout_time")
  if (lockoutTime) {
    const lockoutEndTime = Number.parseInt(lockoutTime)
    if (Date.now() < lockoutEndTime) {
      isLockedOut = true
      startLockoutTimer(lockoutEndTime)
    } else {
      // Lockout expired
      localStorage.removeItem("admin_lockout_time")
      localStorage.removeItem("admin_login_attempts")
      loginAttempts = 0
    }
  }
}

// Start lockout timer
function startLockoutTimer(endTime) {
  const timerElement = document.getElementById("lockout-timer")

  lockoutTimer = setInterval(() => {
    const remaining = endTime - Date.now()

    if (remaining <= 0) {
      // Lockout expired
      clearInterval(lockoutTimer)
      isLockedOut = false
      loginAttempts = 0
      localStorage.removeItem("admin_lockout_time")
      localStorage.removeItem("admin_login_attempts")
      hideSecurityModal()
      return
    }

    // Update timer display
    const minutes = Math.floor(remaining / 60000)
    const seconds = Math.floor((remaining % 60000) / 1000)
    timerElement.textContent = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
  }, 1000)
}

// Toggle password visibility
function togglePasswordVisibility() {
  const passwordInput = document.getElementById("password")
  const toggleIcon = document.querySelector("#toggle-password i")

  if (passwordInput.type === "password") {
    passwordInput.type = "text"
    toggleIcon.setAttribute("data-lucide", "eye-off")
  } else {
    passwordInput.type = "password"
    toggleIcon.setAttribute("data-lucide", "eye")
  }

  // Reinitialize icons
  window.lucide.createIcons()
}

// Show loading state
function showLoadingState() {
  const button = document.getElementById("login-button")
  const loginText = document.getElementById("login-text")
  const loginSpinner = document.getElementById("login-spinner")

  button.disabled = true
  loginText.classList.add("hidden")
  loginSpinner.classList.remove("hidden")

  hideErrorMessage()
  hideSuccessMessage()
}

// Hide loading state
function hideLoadingState() {
  const button = document.getElementById("login-button")
  const loginText = document.getElementById("login-text")
  const loginSpinner = document.getElementById("login-spinner")

  button.disabled = false
  loginText.classList.remove("hidden")
  loginSpinner.classList.add("hidden")
}

// Show error message
function showErrorMessage(message) {
  const errorDiv = document.getElementById("error-message")
  const errorText = document.getElementById("error-text")

  errorText.textContent = message
  errorDiv.classList.remove("hidden")

  // Reinitialize icons
  window.lucide.createIcons()

  // Auto-hide after 5 seconds
  setTimeout(() => {
    hideErrorMessage()
  }, 5000)
}

// Hide error message
function hideErrorMessage() {
  const errorDiv = document.getElementById("error-message")
  errorDiv.classList.add("hidden")
}

// Show success message
function showSuccessMessage(message) {
  const successDiv = document.getElementById("success-message")
  const successText = successDiv.querySelector("span")

  successText.textContent = message
  successDiv.classList.remove("hidden")

  // Reinitialize icons
  window.lucide.createIcons()
}

// Hide success message
function hideSuccessMessage() {
  const successDiv = document.getElementById("success-message")
  successDiv.classList.add("hidden")
}

// Show security modal
function showSecurityModal() {
  const modal = document.getElementById("security-modal")
  modal.classList.remove("hidden")
  document.body.style.overflow = "hidden"

  // Reinitialize icons
  window.lucide.createIcons()
}

// Hide security modal
function hideSecurityModal() {
  const modal = document.getElementById("security-modal")
  modal.classList.add("hidden")
  document.body.style.overflow = "auto"
}

// Logout function (for use in dashboard)
function adminLogout() {
  clearAdminSession()
  window.location.href = "login.html"
}

// Check admin authentication (for use in dashboard)
function requireAdminAuth() {
  const session = getAdminSession()
  if (!session || !session.isValid) {
    window.location.href = "login.html"
    return false
  }
  return session
}

// Export functions for use in other admin pages
window.AdminAuth = {
  getAdminSession,
  clearAdminSession,
  adminLogout,
  requireAdminAuth,
  DEMO_CREDENTIALS,
}

// Auto-logout on tab visibility change (security feature)
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    // Check if session is still valid when tab becomes visible
    const session = getAdminSession()
    if (!session && window.location.pathname.includes("dashboard")) {
      window.location.href = "login.html"
    }
  }
})
