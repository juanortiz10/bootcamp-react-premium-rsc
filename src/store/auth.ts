import type { Session, User } from "@supabase/supabase-js";
import { create } from "zustand";
import { supabase } from "../utils/supabase";

type AuthState = {
    session: Session | null;
    user: User | null;
    isLoading: boolean;
    error: string | null; 
    clearError: () => void;
    initialize: () => void;
    signOut: () => Promise<{ error: string | null }>;
    signIn: ({ email, password }: { email: string; password: string }) => Promise<{ error: string | null }>;
    signUp: ({
        email,
        password,
        fullName
    }: {
        email: string;
        password: string;
        fullName: string;
    }) => Promise<{ error: string | null }>;
};

export const useAuthStore = create<AuthState>((set) => ({
    session: null,
    user: null,
    isLoading: true,
    error: null,
    initialize: async () => {
        try {
            set({ isLoading: true, error: null });

            const { data, error } = await supabase.auth.getSession();

            if (error) {
                set({ isLoading: false, error: error.message });
                return;
            }

            set({ isLoading: false, session: data.session, user: data.session?.user });

            const { data: authData } = supabase.auth.onAuthStateChange((_, session) => {
                set({ session, user: session?.user, isLoading: false });
            });

            return () => {
               authData.subscription.unsubscribe();
            };
        } catch (error) {
            set({ isLoading: false, error: "Ha ocurrido un error al autenticar el usuario y/o obtener las credenciales" });
        }
    },
    clearError: () => set({ error: null }),
    signIn: async ({ email, password }) => {
        try {
            set({ isLoading: true, error: null });

            const { data, error } = await supabase.auth.signInWithPassword({ email, password });

            if (error) {
                set({ isLoading: false, error: error.message });
                return { error: error.message };
            }

            set({ session: data.session, user: data.user, isLoading: false, error: null });
            return { error: null };
        } catch (error) {
            set({ isLoading: false, error: error.message });
            return { error: error.message };
        }
    },
    signUp: async ({ email, password, fullName }) => {
        try {
            set({ isLoading: true, error: null });
            const { data, error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        full_name: fullName,
                    },
                },
            });

            if (error) {
                set({ isLoading: false, error: error.message });
                return { error: error.message };  
            }

            set({
               session: data.session,
               user: data.user,
               isLoading: false,
               error: null 
            });

            return { error: null };
        } catch (error) {
            set({ isLoading: false, error: error.message });
            return { error: error.message };
        }

    },
    signOut: async () => {
        try {
            set({ isLoading: true, error: null });

            const { error } = await supabase.auth.signOut();

            if (error) {
                set({ isLoading: false, error: error.message });
                return { error: error.message };
            }

            set({ session: null, user: null, isLoading: false, error: null });

            return { error: null };
        } catch (error) {
            return { error: error.message };
        }
    },
}));
