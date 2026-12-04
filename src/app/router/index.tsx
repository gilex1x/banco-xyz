import { Routes, Route, BrowserRouter, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { BalancePage } from '@/features/balance/pages/BalancePage';
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { TransferPage } from '@/features/transfers/pages/TransferPage';
import { LandingPage } from '@/app/Landing';
import { useAuth } from '@/features/auth/context/authContext';

export const Router = () => {
    const { isAuthenticated } = useAuth();
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<LandingPage />} />

                <Route element={<ProtectedRoute isAllowed={!isAuthenticated} redirectTo="/balance" />}>
                    <Route path="/login" element={<LoginPage />} />
                </Route>

                <Route element={<ProtectedRoute isAllowed={isAuthenticated} redirectTo="/login" />}>
                    <Route path="/balance" element={<BalancePage />} />
                    <Route path="/transfer" element={<TransferPage />} />
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
};