import { Routes, Route, BrowserRouter } from 'react-router-dom';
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
                <Route index path="/" element={<LandingPage />} />
                <Route path="/login"
                    element={
                        <ProtectedRoute isAuthenticated={!isAuthenticated}>
                            <LoginPage />
                        </ProtectedRoute>}
                />
                <Route path="/balance"
                    element={
                        <ProtectedRoute isAuthenticated={isAuthenticated}>
                            <BalancePage />
                        </ProtectedRoute>}
                />
                <Route path="/transfer"
                    element={
                        <ProtectedRoute isAuthenticated={isAuthenticated}>
                            <TransferPage />
                        </ProtectedRoute>}
                />
            </Routes>
        </BrowserRouter>
    )
}