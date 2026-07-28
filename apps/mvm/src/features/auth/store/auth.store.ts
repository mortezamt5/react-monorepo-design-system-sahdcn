import { create } from "zustand";

import type {
  AuthState,
  LoginRequest,
  User,
} from "../types/auth.types";


export const useAuthStore = create<AuthState>((set) => ({
  status: "idle",

  user: null,

  accessToken: null,


  initialize: async () => {
    const token = localStorage.getItem(
      "access_token"
    );


    if (!token) {
      set({
        status: "unauthenticated",
        user: null,
        accessToken: null,
      });

      return;
    }


    set({
      status: "authenticated",
      accessToken: token,
    });
  },


  login: async (
    request: LoginRequest
  ) => {
    console.log(request);

    throw new Error(
      "login() has not been implemented."
    );
  },


  logout: async () => {
    localStorage.removeItem(
      "access_token"
    );

    set({
      status: "unauthenticated",
      user: null,
      accessToken: null,
    });
  },


  setUser: (
    user: User | null
  ) =>
    set({
      user,
    }),


  setAccessToken: (
    token: string | null
  ) => {
    if (token) {
      localStorage.setItem(
        "access_token",
        token
      );
    } else {
      localStorage.removeItem(
        "access_token"
      );
    }


    set({
      accessToken: token,
      status: token
        ? "authenticated"
        : "unauthenticated",
    });
  },
}));