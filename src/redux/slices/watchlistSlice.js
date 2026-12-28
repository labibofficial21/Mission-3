import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getWatchlist, addToWatchlist, removeFromWatchlist } from "../../services/api/watchlistApi";

const initialState = {
	movies: [],
	series: [],
	loading: false,
	error: null,
};

// fungsi get
export const fetchWatchlist = createAsyncThunk("watchlist/fetchWatchlist", async () => {
	const data = await getWatchlist();
	return data;
});

// fungsi add
export const addMovieToWatchlist = createAsyncThunk("watchlist/addMovie", async (movie) => {
	const data = await addToWatchlist(movie, "movie");
	return data;
});

export const addSeriesToWatchlist = createAsyncThunk("watchlist/addSeries", async (series) => {
	const data = await addToWatchlist(series, "series");
	return data;
});

// fungsi delete
export const deleteWatchlistItem = createAsyncThunk("watchlist/deleteWatchlistItem", async ({ id, mediaType }) => {
	await removeFromWatchlist(id);

	return { id, mediaType };
});

const watchlistSlice = createSlice({
	name: "watchlist",
	// kondisi awal state
	initialState,
	// kumpulan fungsi perubahan state
	reducers: {
		addMovie: (state, action) => {
			// data yg dikirim melalui action
			state.movies.push(action.payload);
		},
		removeMovie: (state, action) => {
			state.movies = state.movies.filter((movie) => movie.id !== action.payload);
		},
		addSeries: (state, action) => {
			// data yg dikirim melalui action
			state.series.push(action.payload);
		},
		removeSeries: (state, action) => {
			state.series = state.series.filter((serial) => serial.id !== action.payload);
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(fetchWatchlist.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchWatchlist.fulfilled, (state, action) => {
				state.loading = false;

				state.movies = action.payload.filter((item) => item.media_type === "movie");

				state.series = action.payload.filter((item) => item.media_type === "series");
			})
			.addCase(fetchWatchlist.rejected, (state, action) => {
				state.loading = false;
				state.error = action.error.message;
			})
			.addCase(addMovieToWatchlist.fulfilled, (state, action) => {
				state.movies.push(action.payload);
			})
			.addCase(addSeriesToWatchlist.fulfilled, (state, action) => {
				state.series.push(action.payload);
			})
			.addCase(deleteWatchlistItem.fulfilled, (state, action) => {
				const { id, mediaType } = action.payload;

				if (mediaType === "movie") {
					state.movies = state.movies.filter((movie) => movie.id !== id);
				} else {
					state.series = state.series.filter((series) => series.id !== id);
				}
			});
	},
});

export const { addMovie, removeMovie, addSeries, removeSeries } = watchlistSlice.actions;

export default watchlistSlice.reducer;
