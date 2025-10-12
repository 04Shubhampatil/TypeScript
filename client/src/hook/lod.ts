// hooks.ts
import { useSelector } from "react-redux";
import type { TypedUseSelectorHook } from "react-redux";
import type { RootState } from "../Redux/Store";

// src/hook/hooks.ts
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../Redux/Store";

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export const useAppDispatch = () => useDispatch<AppDispatch>();
