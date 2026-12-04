import { createContext, useContext, useCallback, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { authService } from '@/features/auth/autService';
import type { LoginRequest, User } from '@/api/types';

interface AuthContextValue {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    login: (credentials: LoginRequest) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {

    const [token, setToken] = useState<string | null>(null);
    const [user, setUser] = useState<User | null>(null);

    const login = useCallback(async (credentials: LoginRequest) => {

        const response = await authService.login(credentials);
        setToken(response.token);
        setUser(response.user);
    }, []);

    const logout = useCallback(() => {
        authService.logout();
        setToken(null);
        setUser(null);
    }, []);

    const contextValue = useMemo(
        () => ({
            token,
            user,
            isAuthenticated: !!token,
            login,
            logout,
        }),
        [token, user, login, logout]
    );

    return <AuthContext.Provider value={contextValue}>
        {children}
    </AuthContext.Provider>

}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};