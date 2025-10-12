import React, { createContext, useState, useEffect } from "react";

type UserData = {
  userName: string;
  email: string;
  password: string;
  phone: string;
  role: string;
};

type AuthContextType = {
  user: UserData | null;
  setUser: React.Dispatch<React.SetStateAction<UserData | null>>;
};

export const AuthContext = createContext<AuthContextType>({
  user: null,
  setUser: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserData | null>(() => {
    const stored = localStorage.getItem("data");
    return stored ? JSON.parse(stored) : null;
  });

  // ✅ Keep localStorage synced when user changes
  useEffect(() => {
    if (user) {
      localStorage.setItem("data", JSON.stringify(user));
    } else {
      localStorage.removeItem("data");
    }
  }, [user]);

  // ✅ Sync between multiple tabs (login/logout in one tab updates others)
  useEffect(() => {
    const syncUserAcrossTabs = () => {
      const stored = localStorage.getItem("data");
      setUser(stored ? JSON.parse(stored) : null);
    };

    window.addEventListener("storage", syncUserAcrossTabs);
    return () => window.removeEventListener("storage", syncUserAcrossTabs);
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
