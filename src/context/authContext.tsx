import { createContext, useContext, useCallback, useState } from 'react';
import type { ReactNode } from 'react';
import { authService } from '@/features/auth/autService';
//import type {User} from '../types/user';
import type { LoginRequest, User } from '@/features/auth/types';

interface AuthContextValue {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    login: (credentials: LoginRequest) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {

    const [token, setToken] = useState<string | null>(null);
    const [user, setUser] = useState<User | null>(null);

    const login = useCallback(async (credentials: LoginRequest) => {
        // Call your login API here and get the token and user data
        const response = await authService.login(credentials);
        setToken(response.token);
        setUser(response.user);
    }, []);

    const logout = useCallback(() => {
        setToken(null);
        setUser(null);
    }, []);

    return <AuthContext.Provider value={{ token, user, isAuthenticated: !!token, login, logout }}>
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