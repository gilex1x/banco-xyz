import { Navigate, Outlet } from 'react-router-dom';

type ProtectedRouteProps = {
    isAllowed: boolean;
    redirectTo?: string;
};

export const ProtectedRoute = ({ isAllowed, redirectTo = '/login' }: ProtectedRouteProps) => {
    return isAllowed ? <Outlet /> : <Navigate to={redirectTo} replace />;
};