import "../styles/main2.css";
import "../styles/token.css";
import { Link } from "react-router-dom";
// import { movieLandscape } from "../data/moviesData.js";
import { useState, useEffect } from "react";
import { tvGenres } from "../data/genres";
import { YOUTUBE_SERIES_TRAILERS } from "../data/youtubeSeriesTrailers";
import CarouselSection from "./CarouselSection";
import { useDispatch, useSelector } from "react-redux";
import { addSeriesToWatchlist } from "../redux/slices/watchlistSlice";

const API_KEY = "c3a26236bc9cfae94eab024a8680ac80";

function Series() {
	const [landscapeSeries, setLandscapeSeries] = useState([]);
	const [trendingSeries, setTrendingSeries] = useState([]);
	const [topRatedSeries, setTopRatedSeries] = useState([]);
	const [upcomingSeries, setUpcomingSeries] = useState([]);
	const [watchlistSeries, setWatchlistSeries] = useState([]);
	const [featuredSeries, setFeaturedSeries] = useState(null);
	const [selectedSeries, setSelectedSeries] = useState(null);
	const [showDetail, setShowDetail] = useState(false);
	const [trailerKey, setTrailerKey] = useState(null);
	const [trailerTitle, setTrailerTitle] = useState("");
	const [isLoadingTrailer, setIsLoadingTrailer] = useState(false);

	const dispatch = useDispatch();

	const reduxWatchlistSeries = useSelector((state) => state.watchlist.series);

	async function handlePlaySeriesTrailer(series) {
		if (!series?.id) return;

		const title = series.name || series.title || "Trailer Series";
		setTrailerTitle(title);

		// 1. Cek mapping manual dulu
		if (YOUTUBE_SERIES_TRAILERS[series.id]) {
			setTrailerKey(YOUTUBE_SERIES_TRAILERS[series.id]);
			return;
		}

		// 2. Fallback ke TMDB /tv/{id}/videos
		setIsLoadingTrailer(true);
		try {
			const res = await fetch(`https://api.themoviedb.org/3/tv/${series.id}/videos?api_key=${API_KEY}`);
			const data = await res.json();
			const ytVideo =
				data.results?.find((item) => item.site === "YouTube" && item.type === "Trailer") || data.results?.find((item) => item.site === "YouTube");

			if (ytVideo?.key) {
				setTrailerKey(ytVideo.key);
			} else {
				alert("Trailer YouTube untuk series ini belum tersedia.");
			}
		} catch {
			alert("Gagal mengambil trailer series.");
		} finally {
			setIsLoadingTrailer(false);
		}
	}

	async function handleAddSeriesToWatchlist() {
		if (!selectedSeries) return;

		const alreadyExists = reduxWatchlistSeries.some((series) => series.tmdb_id === selectedSeries.id);

		if (alreadyExists) {
			alert("Sudah ada di Watchlist!");
			setSelectedSeries(null);
			return;
		}

		try {
			await dispatch(addSeriesToWatchlist(selectedSeries)).unwrap();

			alert("Series berhasil ditambahkan!");
			setSelectedSeries(null);
		} catch (error) {
			console.error("Gagal menambahkan series:", error);
			alert("Gagal menambahkan series!");
		}
	}

	useEffect(() => {
		console.log(selectedSeries);
	}, [selectedSeries]);

	useEffect(() => {
		async function fetchBannerSeries() {
			const response = await fetch(`https://api.themoviedb.org/3/tv/airing_today?api_key=${API_KEY}`);
			const data = await response.json();

			const randomIndex = Math.floor(Math.random() * data.results.length);
			setFeaturedSeries(data.results[randomIndex]);
		}
		fetchBannerSeries();
	}, []);

	useEffect(() => {
		async function fetchSeriesLandscape() {
			const response = await fetch(`https://api.themoviedb.org/3/tv/airing_today?api_key=${API_KEY}`);
			const data = await response.json();

			// console.log(data.results);
			return setLandscapeSeries(data.results);
		}
		fetchSeriesLandscape();
	}, []);

	useEffect(() => {
		async function fetchSeriesTrending() {
			const response = await fetch(`https://api.themoviedb.org/3/tv/popular?api_key=${API_KEY}`);
			const data = await response.json();

			// console.log(data.results);
			return setTrendingSeries(data.results);
		}
		fetchSeriesTrending();
	}, []);

	useEffect(() => {
		async function fetchSeriesRating() {
			const response = await fetch(`https://api.themoviedb.org/3/tv/top_rated?api_key=${API_KEY}`);
			const data = await response.json();

			// console.log(data.results);
			return setTopRatedSeries(data.results);
		}
		fetchSeriesRating();
	}, []);

	useEffect(() => {
		async function fetchUpcomingSeries() {
			const response = await fetch(`https://api.themoviedb.org/3/tv/airing_today?api_key=${API_KEY}`);
			const data = await response.json();

			// console.log(data.results);
			return setUpcomingSeries(data.results);
		}
		fetchUpcomingSeries();
	}, []);

	useEffect(() => {
		async function fetchWatchListSeries() {
			const response = await fetch(`https://api.themoviedb.org/3/tv/on_the_air?api_key=${API_KEY}`);
			const data = await response.json();

			// console.log(data.results);
			return setWatchlistSeries(data.results);
		}
		fetchWatchListSeries();
	}, []);

	let dataLandscape = landscapeSeries.map((movie) => {
		return (
			<div className="banner-tag-continue" key={movie.id} onClick={() => setSelectedSeries(movie)}>
				<img src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`} alt={movie.title} />
				<div>
					<p>
						<b>{movie.name}</b>
					</p>
					<p>★ {movie.rating}/5</p>
				</div>
			</div>
		);
	});

	let dataTrendingSeries = trendingSeries.map((movie) => {
		return (
			<div className="banner-tag-continue" key={movie.id} onClick={() => setSelectedSeries(movie)}>
				<img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
				<div>
					<p>
						<b>{movie.name}</b>
					</p>
					<p>★ {Math.floor(movie.vote_average)}/10</p>
				</div>
			</div>
		);
	});

	let dataTopRatedSeries = topRatedSeries.map((movie) => {
		return (
			<div className="banner-tag-continue" key={movie.id} onClick={() => setSelectedSeries(movie)}>
				<img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
				<div>
					<p>
						<b>{movie.name}</b>
					</p>
					<p>★ {Math.floor(movie.vote_average)}/10</p>
				</div>
			</div>
		);
	});

	let dataUpcomingSeries = upcomingSeries.map((movie) => {
		return (
			<div className="banner-tag-continue" key={movie.id} onClick={() => setSelectedSeries(movie)}>
				<img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
				<div>
					<p>
						<b>{movie.name}</b>
					</p>
					<p>★ {Math.floor(movie.vote_average)}/10</p>
				</div>
			</div>
		);
	});

	let dataWatchListSeries = watchlistSeries.map((movie) => {
		return (
			<div className="banner-tag-continue" key={movie.id} onClick={() => setSelectedSeries(movie)}>
				<img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
				<div>
					<p>
						<b>{movie.name}</b>
					</p>
					<p>★ {Math.floor(movie.vote_average)}/10</p>
				</div>
			</div>
		);
	});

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
								<Link to="/profile">
									<span className="icon">👤</span> Profil Saya
								</Link>
							</li>
							<li>
								<Link to="/subscription">
									<span className="icon">★</span> Ubah Premium
								</Link>
							</li>
							<li>
								<Link to="/signin">
									<span className="icon">⍈</span> Keluar
								</Link>
							</li>
						</ul>
					</details>
				</nav>

				{featuredSeries && (
					<div className="banner">
						<img
							src={featuredSeries.backdrop_path ? `https://image.tmdb.org/t/p/w1280${featuredSeries.backdrop_path}` : "/images/front.png"}
							alt={featuredSeries.name}
						/>

						<div className="banner-text wrapper">
							<h1>{featuredSeries.name}</h1>

							<p>{featuredSeries.overview}</p>

							<div>
								<button
									className="btn-primary-contained"
									type="button"
									title="Play"
									disabled={isLoadingTrailer}
									onClick={() => handlePlaySeriesTrailer(featuredSeries)}>
									<b>{isLoadingTrailer ? "..." : "Mulai"}</b>
								</button>

								<button
									type="button"
									className="btn-secondary-outlined"
									onClick={() => {
										setSelectedSeries(featuredSeries);
										setShowDetail(true);
									}}>
									<b>Selengkapnya</b>
								</button>

								<button className="btn-secondary-outlined">18+</button>
							</div>
						</div>
					</div>
				)}

				<div>
					<div>
						<CarouselSection title="Melanjutkan Tonton Series" variant="landscape">
							{dataLandscape}
						</CarouselSection>

						<CarouselSection title="Series Persembahan Chill" variant="portrait">
							{dataWatchListSeries}
						</CarouselSection>

						<CarouselSection title="Top Rating Series Hari ini" variant="portrait">
							{dataTopRatedSeries}
						</CarouselSection>

						<CarouselSection title="Series Trending" variant="portrait">
							{dataTrendingSeries}
						</CarouselSection>

						<CarouselSection title="Series Rilis Baru" variant="portrait">
							{dataUpcomingSeries}
						</CarouselSection>
					</div>
				</div>
				{/* Popup */}
				{selectedSeries && (
					<>
						<div
							className="overlay"
							onClick={() => {
								setSelectedSeries(null);
								setShowDetail(false);
								setTrailerKey(null);
							}}
						/>

						<div className="popup" onClick={(e) => e.stopPropagation()}>
							<h2>{selectedSeries.title || selectedSeries.name}</h2>

							<div className="genre-list">
								{selectedSeries.genre_ids?.map((id) => (
									<span className="genre-tag" key={id}>
										{tvGenres[id] || "Unknown"}
									</span>
								))}
							</div>

							<img src={`https://image.tmdb.org/t/p/w780${selectedSeries.backdrop_path}`} alt={selectedSeries.title || selectedSeries.name} />
							<div className="popup-buttons">
								<button type="button" title="Play" disabled={isLoadingTrailer} onClick={() => handlePlaySeriesTrailer(selectedSeries)}>
									{isLoadingTrailer ? "..." : "▶"}
								</button>
								<button type="button" title="Watchlist" onClick={handleAddSeriesToWatchlist}>
									Add to Watchlist
								</button>
								<button type="button" title="Scroll Down" onClick={() => setShowDetail(!showDetail)}>
									Details
								</button>
							</div>
							{showDetail && (
								<div className="movie-detail">
									<h3>Synopsis</h3>
									<p>{selectedSeries.overview || "Sinopsis belum tersedia."}</p>
								</div>
							)}
						</div>
					</>
				)}

				{/* Modal Trailer Series Full-Screen */}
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
						<p className="footer-info">@2027 Chill All Rights Reserved.</p>
					</section>
					<section>
						<div>
							<p className="footer-title">
								<b>Genre</b>
							</p>
						</div>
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
						<div>
							<p className="footer-title">
								<b>Bantuan</b>
							</p>
						</div>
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

export default Series;
