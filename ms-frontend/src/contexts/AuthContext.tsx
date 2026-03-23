import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface User {
    id: string;
    name: string;
    email: string;
    role: 'user' | 'admin' | 'shop';
    avatarUrl?: string;
}

interface AuthContextType {
    user: User | undefined;
    isAuthenticated: boolean;
    login: (email: string, name?: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | undefined>(undefined);

    // Verifica se já existe uma sessão salva ao carregar o app
    useEffect(() => {
        const storedUser = localStorage.getItem('@rouppa:user');
        // Futuro: const token = localStorage.getItem('@rouppa:token');

        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    // 2. Função de Login
    const login = async (email: string, name?: string) => {
        // Simulando um delay de rede
        await new Promise(resolve => setTimeout(resolve, 800));

        // MOCK de criação de usuário falso. 
        // Substituir por POST para /api/login, recebendo o JWT e fazendo a decodificação
        const fakeUser: User = {
            id: Math.random().toString(36).substr(2, 9),
            name: name || email.split('@')[0], // Pega a primeira parte do email se não tiver nome
            email: email,
            role: 'user',
        };

        setUser(fakeUser);
        localStorage.setItem('@rouppa:user', JSON.stringify(fakeUser));
        // Futuro: localStorage.setItem('@rouppa:token', response.data.token);
    };

    // 3. Função de Logout
    const logout = () => {
        setUser(undefined);
        localStorage.removeItem('@rouppa:user');
        // Futuro: localStorage.removeItem('@rouppa:token');
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

// Hook customizado para facilitar o uso nos componentes
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth deve ser usado dentro de um AuthProvider');
    }
    return context;
};