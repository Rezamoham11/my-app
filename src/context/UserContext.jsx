import { createContext, useState } from "react";
import users from "../data/users";

export const UserContext = createContext();

export default function UserProvider({ children }) {
  const SavedItems = localStorage.getItem("user");
  const getData = SavedItems ? JSON.parse(SavedItems) : [];
  const [user, setUser] = useState(null);

  const isLogin = (email, password) => {
    const userFound = users.find((item) => item.email === email && item.password === password);

    if (userFound) {
      const loggedUser = {
        id: userFound.id,
        fullName: userFound.name,
        email: userFound.email,
        role: userFound.role,
        purchasedCourses: userFound.purchasedCourses || [],
      };

      setUser(loggedUser);
      return { success: true, user: loggedUser };
      localStorage.setItem("user", JSON.stringify(user));
    }

    setUser(null);
    return {
      success: false,
      message: "ایمیل یا رمز عبور اشتباه است",
    };
  };

  const isLogOut = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <UserContext.Provider value={{ user, isLogin, isLogOut }}>{children}</UserContext.Provider>
  );
}
