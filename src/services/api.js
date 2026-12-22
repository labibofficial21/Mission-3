const API_PREFIX = "https://6b18148e130972d84bdcfb74.mockapi.io/api";

export async function getMovies() {
	const response = await fetch(`${API_PREFIX}/movies`);

	if (!response.ok) {
		throw new Error("Gagal mengambil data film");
	}

	return await response.json();
}
