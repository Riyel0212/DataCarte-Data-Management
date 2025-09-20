import React, { useReducer, useEffect } from "react";
import {
  AuthContext,
  authReducer,
  initialState,
  AUTH_ACTIONS,
} from "../contexts/AuthContext";
import { authAPI } from "../services/auth";

// Auth provider component
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Load user on mount if token exists - FIX: Add dependency array and prevent infinite loop
  useEffect(() => {
    const loadInitialUser = async () => {
      const token =
        typeof window !== "undefined" ? localStorage.getItem("token") : null;

      if (token) {
        try {
          const response = await authAPI.getMe();
          dispatch({
            type: AUTH_ACTIONS.LOAD_USER,
            payload: response.data,
          });
        } catch (error) {
          console.error("Load user error:", error);
          dispatch({
            type: AUTH_ACTIONS.AUTH_ERROR,
            payload: { message: "Failed to load user" },
          });
        }
      } else {
        dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: false });
      }
    };

    loadInitialUser();
  }, []); // Empty dependency array - only run once on mount

  // Load user function
  const loadUser = async () => {
    try {
      const response = await authAPI.getMe();
      dispatch({
        type: AUTH_ACTIONS.LOAD_USER,
        payload: response.data,
      });
    } catch (error) {
      console.error("Load user error:", error);
      dispatch({
        type: AUTH_ACTIONS.AUTH_ERROR,
        payload: { message: "Failed to load user" },
      });
    }
  };

  // Login function
  const login = async (credentials) => {
    try {
      dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });
      const response = await authAPI.login(credentials);

      dispatch({
        type: AUTH_ACTIONS.LOGIN_SUCCESS,
        payload: response.data,
      });

      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || "Login failed";
      dispatch({
        type: AUTH_ACTIONS.AUTH_ERROR,
        payload: { message },
      });
      return { success: false, error: message };
    }
  };

  // Register function
  const register = async (userData) => {
    try {
      dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });
      const response = await authAPI.register(userData);

      dispatch({
        type: AUTH_ACTIONS.REGISTER_SUCCESS,
        payload: response.data,
      });

      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || "Registration failed";
      dispatch({
        type: AUTH_ACTIONS.AUTH_ERROR,
        payload: { message },
      });
      return { success: false, error: message };
    }
  };

  // Logout function
  const logout = async () => {
    try {
      await authAPI.logout();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      dispatch({ type: AUTH_ACTIONS.LOGOUT });
    }
  };

  // Clear error function - memoized to prevent infinite loops
  const clearError = React.useCallback(() => {
    dispatch({ type: AUTH_ACTIONS.CLEAR_ERROR });
  }, []);

  const value = {
    ...state,
    login,
    register,
    logout,
    clearError,
    loadUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
