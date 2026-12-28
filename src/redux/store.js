import { configureStore } from "@reduxjs/toolkit";
import watchlistReducer from "./slices/watchlistSlice";

// membuat redux store
export const store = configureStore({
	// berisi kumpulan reducer berbagai slice
	reducer: { watchlist: watchlistReducer },
});
