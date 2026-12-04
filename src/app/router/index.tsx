import { Routes, Route, BrowserRouter, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { BalancePage } from '@/features/balance/pages/BalancePage';
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { TransferPage } from '@/features/transfers/pages/TransferPage';
import { CreateTransferPage } from '@/features/transfers/pages/CreateTransferPage';
import { LandingPage } from '@/app/Landing';
import { DashboardLayout } from '@/shared/components/DashboardLayout';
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
                    <Route element={<DashboardLayout />}>
                        <Route path="/balance" element={<BalancePage />} />
                        <Route path="/transfer" element={<TransferPage />} />
                        <Route path="/transfer/new" element={<CreateTransferPage />} />
                    </Route>
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
};