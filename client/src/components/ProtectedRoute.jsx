import { useContext } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { UserContext } from '../App'

const PROTECTED_PATHS = ['/dashboard', '/transactions', '/accounts', '/credit-cards', '/settings']

const ProtectedRoute = ({ children }) => {
    const location = useLocation()
    const { currentUser } = useContext(UserContext)


    const needsVerification = Boolean(
        currentUser && currentUser.two_factor_authentication && !currentUser.is_email_verified
    )

    console.log(needsVerification)

    if (location.pathname === '/') {
        if (needsVerification) {
            return <Navigate to="/verification" replace />
        }
        if (currentUser) {
            return <Navigate to="/dashboard" replace />
        }
    }

    if (location.pathname === '/verification') {
        if (!currentUser) {
            return <Navigate to="/" replace />
        }
        if (!needsVerification) {
            return <Navigate to="/dashboard" replace />
        }
    }

    const isProtected =
        PROTECTED_PATHS.includes(location.pathname) ||
        location.pathname.startsWith('/credit-cards')

    if (isProtected) {
        if (!currentUser) {
            return <Navigate to="/" replace />
        }
        if (needsVerification) {
            return <Navigate to="/verification" replace />
        }
    }

    return children
}

export default ProtectedRoute