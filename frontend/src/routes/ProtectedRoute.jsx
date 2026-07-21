import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../provider/AuthProvider';

function ProtectedRoute() {
    const { token } = useAuth();

    if (!token) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;