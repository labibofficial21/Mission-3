import "../styles/main2.css";
import "../styles/token.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import { movieGenres } from "../data/genres";
import { YOUTUBE_TRAILERS } from "../data/youtubeTrailers";
import { YOUTUBE_SERIES_TRAILERS } from "../data/youtubeSeriesTrailers";
import { useSelector, useDispatch } from "react-redux";

import { useEffect } from "react";
import { fetchWatchlist, deleteWatchlistItem } from "../redux/slices/watchlistSlice";

const API_KEY = "c3a26236bc9cfae94eab024a8680ac80";

function MyList() {
	const [selectedMovie, setSelectedMovie] = useState(null);
	const [selectedSeries, setSelectedSeries] = useState(null);
	const [detailItem, setDetailItem] = useState(null);
	const activeItem = selectedMovie || selectedSeries;
	const [showDetail, setShowDetail] = useState(false);

	const movieWatchlist = useSelector((state) => state.watchlist.movies);
	const seriesWatchlist = useSelector((state) => state.watchlist.series);
	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(fetchWatchlist());
	}, [dispatch]);

	const [trailerKey, setTrailerKey] = useState(null);
	const [trailerTitle, setTrailerTitle] = useState("");
	const [isLoadingTrailer, setIsLoadingTrailer] = useState(false);

	async function fetchItemDetail(item) {
		if (!item?.tmdb_id) return;

		const mediaType = item.media_type === "series" ? "tv" : "movie";

		try {
			const res = await fetch(`https://api.themoviedb.org/3/${mediaType}/${item.tmdb_id}?api_key=${API_KEY}`);

			if (!res.ok) {
				throw new Error("Gagal mengambil detail TMDB");
			}

			const data = await res.json();
			setDetailItem(data);
		} catch (error) {
			console.error("Gagal mengambil detail:", error);
			setDetailItem(null);
		}
	}

	async function handlePlayTrailer(item) {
		if (!item?.tmdb_id) return;

		const isSeries = Boolean(selectedSeries);
		const mediaType = isSeries ? "tv" : "movie";
		const manualMap = isSeries ? YOUTUBE_SERIES_TRAILERS : YOUTUBE_TRAILERS;

		setTrailerTitle(item.title || item.name || "Trailer");

		// 1. Cek mapping manual sesuai tipe (movie / tv)
		if (manualMap[item.tmdb_id]) {
			setTrailerKey(manualMap[item.tmdb_id]);
			return;
		}

		// 2. Fallback ke endpoint TMDB /movie/{id}/videos atau /tv/{id}/videos
		setIsLoadingTrailer(true);
		try {
			const res = await fetch(`https://api.themoviedb.org/3/${mediaType}/${item.tmdb_id}/videos?api_key=${API_KEY}`);
			const data = await res.json();
			const ytVideo = data.results?.find((v) => v.site === "YouTube" && v.type === "Trailer") || data.results?.find((v) => v.site === "YouTube");

			if (ytVideo?.key) {
				setTrailerKey(ytVideo.key);
			} else {
				alert("Trailer YouTube belum tersedia.");
			}
		} catch {
			alert("Gagal memuat trailer.");
		} finally {
			setIsLoadingTrailer(false);
		}
	}

	// Menghapus Movie atau Series
	async function removeFromWatchlist() {
		if (!activeItem) return;

		try {
			await dispatch(
				deleteWatchlistItem({
					id: activeItem.id,
					mediaType: activeItem.media_type,
				}),
			).unwrap();

			setSelectedMovie(null);
			setSelectedSeries(null);
			setShowDetail(false);

			alert("Berhasil dihapus dari Watchlist!");
		} catch (error) {
			console.error("Gagal menghapus Watchlist:", error);
			alert("Gagal menghapus dari Watchlist!");
		}
	}

	// Menampilkan Movie
	const dataWatchListMovies = movieWatchlist.map((movie) => (
		<div
			className="banner-tag-continue"
			key={movie.id}
			onClick={() => {
				setSelectedMovie(movie);
				setSelectedSeries(null);
				setDetailItem(null);
				fetchItemDetail(movie);
			}}>
			<img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />

			<div>
				<p>
					<b>{movie.title}</b>
				</p>
				<p>★ {Math.floor(movie.vote_average)}/10</p>
			</div>
		</div>
	));

	// Menampilkan Series
	const dataWatchListSeries = seriesWatchlist.map((series) => (
		<div
			className="banner-tag-continue"
			key={series.id}
			onClick={() => {
				setSelectedSeries(series);
				setSelectedMovie(null);
				setDetailItem(null);
				fetchItemDetail(series);
			}}>
			<img src={`https://image.tmdb.org/t/p/w500${series.poster_path}`} alt={series.name} />

			<div>
				<p>
					<b>{series.name}</b>
				</p>
				<p>★ {Math.floor(series.vote_average)}/10</p>
			</div>
		</div>
	));

	return (
		<>
			<main className="index">
				<nav className="navigation wrapper">
					<ul>
						<li>
							<Link to="/home">
								<img src="images/Logo.png" alt="" width="103" height="30" className="logo" />
							</Link>
						</li>
						<li>
							<Link to="/series">Series</Link>
						</li>
						<li>
							<Link to="/home">Film</Link>
						</li>
						<li>
							<Link to="/mylist">Daftar Saya</Link>
						</li>
					</ul>

					<details className="profile-dropdown">
						<summary>
							<img src="/images/profil.png" alt="Profil" width="48" height="48" className="profile" />
						</summary>
						<ul>
							<li>
								<Link to="/profile">👤 Profil Saya</Link>
							</li>
							<li>
								<Link to="/subscription">★ Ubah Premium</Link>
							</li>
							<li>
								<Link to="/signin">⍈ Keluar</Link>
							</li>
						</ul>
					</details>
				</nav>

				{/* Movie Watchlist */}
				<section className="wrapper mylist-section">
					<p>
						<b>Daftar Film Saya</b>
					</p>

					<div className="carousel-portrait">
						{dataWatchListMovies.length > 0 ? dataWatchListMovies : <p className="empty-watchlist">Belum ada film di daftar kamu.</p>}
					</div>
				</section>

				{/* Series Watchlist */}
				<section className="wrapper mylist-section">
					<p>
						<b>Daftar Series Saya</b>
					</p>

					<div className="carousel-portrait">
						{dataWatchListSeries.length > 0 ? dataWatchListSeries : <p className="empty-watchlist">Belum ada series di daftar kamu.</p>}
					</div>
				</section>

				{/* Popup Movie / Series */}
				{activeItem && (
					<>
						<div
							className="overlay"
							onClick={() => {
								setSelectedMovie(null);
								setSelectedSeries(null);
								setShowDetail(false);
								setTrailerKey(null);
							}}
						/>

						<div className="popup" onClick={(e) => e.stopPropagation()}>
							<h2>{activeItem.title || activeItem.name}</h2>

							<div className="genre-list">
								{activeItem.genre_ids?.map((id) => (
									<span className="genre-tag" key={id}>
										{movieGenres[id] || "Unknown"}
									</span>
								))}
							</div>

							<img
								src={`https://image.tmdb.org/t/p/w780${detailItem?.backdrop_path}`}
								alt={detailItem?.title || detailItem?.name || activeItem.title || activeItem.name}
							/>

							<div className="popup-buttons">
								<button type="button" title="Play" disabled={isLoadingTrailer} onClick={() => handlePlayTrailer(activeItem)}>
									{isLoadingTrailer ? "..." : "▶"}
								</button>

								<button title="Remove from Watchlist" onClick={removeFromWatchlist}>
									Remove from Watchlist
								</button>

								<button title="Scroll Down" onClick={() => setShowDetail(!showDetail)}>
									Details
								</button>
							</div>

							{showDetail && (
								<div className="movie-detail">
									<h3>Synopsis</h3>
									<p>{detailItem?.overview || "Sinopsis belum tersedia."}</p>
								</div>
							)}
						</div>
					</>
				)}

				{/* Modal Trailer Full-Screen */}
				{trailerKey && (
					<div className="trailer-modal-overlay" onClick={() => setTrailerKey(null)}>
						<div className="trailer-modal-content" onClick={(e) => e.stopPropagation()}>
							<div className="trailer-modal-header">
								<h3>{trailerTitle}</h3>
								<button type="button" className="trailer-close-btn" onClick={() => setTrailerKey(null)}>
									✕ Tutup
								</button>
							</div>

							<div className="trailer-video-wrapper">
								<iframe
									src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&rel=0`}
									title={`${trailerTitle} Trailer`}
									allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
									allowFullScreen
								/>
							</div>
						</div>
					</div>
				)}
			</main>

			<footer>
				<div className="footer-container wrapper">
					<section>
						<img src="images/Logo.png" alt="" width="103" height="30" className="logo" />
						<p className="footer-info">@2023 Chill All Rights Reserved.</p>
					</section>

					<section>
						<p className="footer-title">
							<b>Genre</b>
						</p>
						<div className="footer-genre">
							<p>Aksi</p>
							<p>Anak-anak</p>
							<p>Anime</p>
							<p>Britania</p>
							<p>Drama</p>
							<p>Fantasi Ilmiah & Fantasi</p>
							<p>Kejahatan</p>
							<p>KDrama</p>
							<p>Komedi</p>
							<p>Petualangan</p>
							<p>Perang</p>
							<p>Romantis</p>
							<p>Sains & Alam</p>
							<p>Thriller</p>
						</div>
					</section>

					<section>
						<p className="footer-title">
							<b>Bantuan</b>
						</p>
						<div className="footer-help">
							<p>FAQ</p>
							<p>Kontak Kami</p>
							<p>Privasi</p>
							<p>Syarat & Ketentuan</p>
						</div>
					</section>
				</div>
			</footer>
		</>
	);
}

export default MyList;
