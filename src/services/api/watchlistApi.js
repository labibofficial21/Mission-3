import supabase from "../supabase";

// read
export async function getWatchlist() {
	const { data, error } = await supabase.from("watchlist").select("*").order("created_at", { ascending: false });

	if (error) {
		throw error;
	}

	return data;
}

// add
export async function addToWatchlist(item, mediaType) {
	const { data, error } = await supabase
		.from("watchlist")
		.insert({
			tmdb_id: item.id,
			title: item.title || item.name,
			poster_path: item.poster_path,
			media_type: mediaType,
		})
		.select()
		.single();

	if (error) {
		throw error;
	}

	return data;
}

// delete
export async function removeFromWatchlist(id) {
	const { error } = await supabase.from("watchlist").delete().eq("id", id);

	if (error) {
		throw error;
	}
}
