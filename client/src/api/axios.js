import axios from 'axios'

const rawBaseURL = import.meta.env.VITE_API_URL || 'http://localhost:8000'
const baseURL = `${rawBaseURL.replace(/\/+$/, '')}/api`

const CSRF_EXEMPT_PATHS = ['/login/', '/send-verification-code/', '/verify-email/']

const api = axios.create({
    baseURL,
    withCredentials: true,
})

api.interceptors.request.use(
    (config) => {
        const method = config.method ? config.method.toUpperCase() : ''
        const url = config.url || ''
        const isCsrfExempt = CSRF_EXEMPT_PATHS.some((path) => url.includes(path))

        if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(method) && !isCsrfExempt) {
            const csrfToken = localStorage.getItem('csrftoken')
            if (csrfToken) {
                config.headers['X-CSRFToken'] = csrfToken
            }
        }
        return config
    },
    (error) => Promise.reject(error)
)

export default api