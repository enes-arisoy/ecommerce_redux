import { createSlice } from "@reduxjs/toolkit";

const saveUser = (user) => {
  localStorage.setItem("user", JSON.stringify(user));
};

const getUser = () => JSON.parse(localStorage.getItem("user")) || null;

const clearUser = () => {
  localStorage.removeItem("user");
};

const saveUsers = (users) => {
  localStorage.setItem("users", JSON.stringify(users));
};

const getUsers = () => JSON.parse(localStorage.getItem("users")) || [];

const storedUser = getUser();

const initialState = {
  user: storedUser,
  isAuthenticated: storedUser !== null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signUp(state, action) {
      const { name, email, password } = action.payload;
      const users = getUsers();
      const existing = users.find((item) => item.email === email);

      if (existing) return;

      const newUser = {
        id: Date.now(),
        name,
        email,
        password,
      };
      const updatedUsers = [...users, newUser];
      saveUsers(updatedUsers);
      const safeUser = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
      };
      state.user = safeUser;
      state.isAuthenticated = true;
      saveUser(safeUser);
    },

    signIn(state, action) {
      const { email, password } = action.payload;
      const users = getUsers();
      const found = users.find(
        (item) => item.email === email && item.password === password,
      );

      if (!found) return;

      const safeUser = { id: found.id, name: found.name, email: found.email };
      state.user = safeUser;
      state.isAuthenticated = true;
      saveUser(safeUser);
    },

    signOut(state) {
      state.user = null;
      state.isAuthenticated = false;
      clearUser();
    },
  },
});

export const { signIn, signOut, signUp } = authSlice.actions;
export default authSlice.reducer;
