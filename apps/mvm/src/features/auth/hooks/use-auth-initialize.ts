import {
  useEffect,
} from "react";

import {
  useAuthStore,
} from "../store/auth.store";


export function useAuthInitialize() {
  const initialize =
    useAuthStore(
      (state) => state.initialize
    );


  useEffect(() => {
    initialize();
  }, [initialize]);
}