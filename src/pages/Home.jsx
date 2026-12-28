import "../styles/main2.css";
import "../styles/token.css";
import { Link } from "react-router-dom";
// import { movieLandscape } from "../data/moviesData.js";
import { useState, useEffect } from "react";
import { movieGenres } from "../data/genres";
import { YOUTUBE_TRAILERS } from "../data/youtubeTrailers";
import CarouselSection from "./CarouselSection";
import { useDispatch, useSelector } from "react-redux";
import { addMovieToWatchlist } from "../redux/slices/watchlistSlice";

const API_KEY = "c3a26236bc9cfae94eab024a8680ac80";

function Home() {
	const [landscapeMovies, setLandscapeMovies] = useState([]);
	const [trendingMovies, setTrendingMovies] = useState([]);
	const [topRatedMovies, setTopRatedMovies] = useState([]);
	const [upcomingMovies, setUpcomingMovies] = useState([]);
	const [watchlistMovies, setWatchlistMovies] = useState([]);
	const [featuredMovie, setFeaturedMovie] = useState(null);
	const [selectedMovie, setSelectedMovie] = useState(null);
	const [showDetail, setShowDetail] = useState(false);
	const [trailerKey, setTrailerKey] = useState(null);
	const [isLoadingTrailer, setIsLoadingTrailer] = useState(false);

	const dispatch = useDispatch();
	const reduxWatchlistMovies = useSelector((state) => state.watchlist.movies);

	async function handlePlayTrailer(movie) {
		if (!movie?.id) return;

		// 1. Cek mapping ID -> YouTube key dulu
		if (YOUTUBE_TRAILERS[movie.id]) {
			setTrailerKey(YOUTUBE_TRAILERS[movie.id]);
			return;
		}

		// 2. Kalau belum ada di mapping, ambil dari endpoint /videos TMDB
		setIsLoadingTrailer(true);
		try {
			const res = await fetch(`https://api.themoviedb.org/3/movie/${movie.id}/videos?api_key=${API_KEY}`);
			const data = await res.json();
			const video =
				data.results?.find((item) => item.site === "YouTube" && item.type === "Trailer") || data.results?.find((item) => item.site === "YouTube");

			if (video?.key) {
				setTrailerKey(video.key);
			} else {
				alert("Trailer belum tersedia untuk film ini.");
			}
		} catch {
			alert("Gagal mengambil trailer.");
		} finally {
			setIsLoadingTrailer(false);
		}
	}

	async function handleAddMovieToWatchlist() {
		if (!selectedMovie) return;

		const alreadyExists = reduxWatchlistMovies.some((movie) => movie.tmdb_id === selectedMovie.id);

		if (alreadyExists) {
			alert("Sudah ada di Watchlist!");
			setSelectedMovie(null);
			return;
		}

		try {
			await dispatch(addMovieToWatchlist(selectedMovie)).unwrap();

			alert("Film Berhasil ditambahkan!");
			setSelectedMovie(null);
		} catch (error) {
			console.error("Gagal menambahkan film:", error);
			alert("Gagal menambahkan film!");
		}
	}

	useEffect(() => {
		console.log(selectedMovie);
	}, [selectedMovie]);

	useEffect(() => {
		async function fetchBannerFilm() {
			const response = await fetch(`https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}`);
			const data = await response.json();

			const randomIndex = Math.floor(Math.random() * data.results.length);
			setFeaturedMovie(data.results[randomIndex]);
		}
		fetchBannerFilm();
	}, []);

	useEffect(() => {
		async function fetchMoviesLandscape() {
			const response = await fetch(`https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}`);
			const data = await response.json();

			// console.log(data.results);
			setLandscapeMovies(data.results);
		}
		fetchMoviesLandscape();
	}, []);

	useEffect(() => {
		async function fetchMoviesTrending() {
			const response = await fetch(`https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`);
			const data = await response.json();

			// console.log(data.results);
			setTrendingMovies(data.results);
		}
		fetchMoviesTrending();
	}, []);

	useEffect(() => {
		async function fetchMoviesRating() {
			const response = await fetch(`https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`);
			const data = await response.json();

			// console.log(data.results);
			setTopRatedMovies(data.results);
		}
		fetchMoviesRating();
	}, []);

	useEffect(() => {
		async function fetchUpcomingMovies() {
			const response = await fetch(`https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}`);
			const data = await response.json();

			// console.log(data.results);
			setUpcomingMovies(data.results);
		}
		fetchUpcomingMovies();
	}, []);

	useEffect(() => {
		async function fetchWatchListMovies() {
			const response = await fetch(`https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}`);
			const data = await response.json();

			// console.log(data.results);
			setWatchlistMovies(data.results);
		}
		fetchWatchListMovies();
	}, []);

	let dataLandscape = landscapeMovies.map((movie) => {
		return (
			<div className="banner-tag-continue" key={movie.id} onClick={() => setSelectedMovie(movie)}>
				<img src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`} alt={movie.title} />
				<div>
					<p>
						<b>{movie.title}</b>
					</p>
					<p>★ {movie.rating}/5</p>
				</div>
			</div>
		);
	});

	let dataTrendingMovies = trendingMovies.map((movie) => {
		return (
			<div className="banner-tag-continue" key={movie.id} onClick={() => setSelectedMovie(movie)}>
				<img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
				<div>
					<p>
						<b>{movie.title}</b>
					</p>
					<p>★ {Math.floor(movie.vote_average)}/10</p>
				</div>
			</div>
		);
	});

	let dataTopRatedMovies = topRatedMovies.map((movie) => {
		return (
			<div className="banner-tag-continue" key={movie.id} onClick={() => setSelectedMovie(movie)}>
				<img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
				<div>
					<p>
						<b>{movie.title}</b>
					</p>
					<p>★ {Math.floor(movie.vote_average)}/10</p>
				</div>
			</div>
		);
	});

	let dataUpcomingMovies = upcomingMovies.map((movie) => {
		return (
			<div className="banner-tag-continue" key={movie.id} onClick={() => setSelectedMovie(movie)}>
				<img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
				<div>
					<p>
						<b>{movie.title}</b>
					</p>
					<p>★ {Math.floor(movie.vote_average)}/10</p>
				</div>
			</div>
		);
	});

	let dataWatchListMovies = watchlistMovies.map((movie) => {
		return (
			<div className="banner-tag-continue" key={movie.id} onClick={() => setSelectedMovie(movie)}>
				<img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
				<div>
					<p>
						<b>{movie.title}</b>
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

				{featuredMovie && (
					<div className="banner">
						<img
							src={featuredMovie.backdrop_path ? `https://image.tmdb.org/t/p/w1280${featuredMovie.backdrop_path}` : "/images/front.png"}
							alt={featuredMovie.title}
						/>

						<div className="banner-text wrapper">
							<h1>{featuredMovie.title}</h1>

							<p>{featuredMovie.overview}</p>

							<div>
								<button
									className="btn-primary-contained"
									type="button"
									title="Play"
									disabled={isLoadingTrailer}
									onClick={() => handlePlayTrailer(featuredMovie)}>
									<b>{isLoadingTrailer ? "..." : "Mulai"}</b>
								</button>

								<button
									type="button"
									className="btn-secondary-outlined"
									onClick={() => {
										setSelectedMovie(featuredMovie);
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
						<CarouselSection title="Melanjutkan Tonton Film" variant="landscape">
							{dataLandscape}
						</CarouselSection>

						<CarouselSection title="Film Persembahan Chill" variant="portrait">
							{dataWatchListMovies}
						</CarouselSection>

						<CarouselSection title="Top Rating Film Hari ini" variant="portrait">
							{dataTopRatedMovies}
						</CarouselSection>

						<CarouselSection title="Film Trending" variant="portrait">
							{dataTrendingMovies}
						</CarouselSection>

						<CarouselSection title="Film Rilis Baru" variant="portrait">
							{dataUpcomingMovies}
						</CarouselSection>
					</div>
				</div>

				{/* Popup */}
				{selectedMovie && (
					<>
						<div
							className="overlay"
							onClick={() => {
								setSelectedMovie(null);
								setShowDetail(false);
							}}
						/>

						<div className="popup" onClick={(e) => e.stopPropagation()}>
							<h2>{selectedMovie.title || selectedMovie.name}</h2>

							<div className="genre-list">
								{selectedMovie.genre_ids?.map((id) => (
									<span className="genre-tag" key={id}>
										{movieGenres[id] || "Unknown"}
									</span>
								))}
							</div>

							<img src={`https://image.tmdb.org/t/p/w780${selectedMovie.backdrop_path}`} alt={selectedMovie.title || selectedMovie.name} />
							<div className="popup-buttons">
								<button type="button" title="Play" disabled={isLoadingTrailer} onClick={() => handlePlayTrailer(selectedMovie)}>
									{isLoadingTrailer ? "..." : "▶"}
								</button>

								<button title="Watchlist" onClick={handleAddMovieToWatchlist}>
									Add to Watchlist
								</button>
								<button title="Scroll Down" onClick={() => setShowDetail(!showDetail)}>
									Details
								</button>
							</div>

							{showDetail && (
								<div className="movie-detail">
									<h3>Synopsis</h3>
									<p>{selectedMovie.overview || "Sinopsis belum tersedia."}</p>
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
								<h3>{selectedMovie?.title || selectedMovie?.name || "Trailer"}</h3>
								<button type="button" className="trailer-close-btn" onClick={() => setTrailerKey(null)}>
									✕ Tutup
								</button>
							</div>

							<div className="trailer-video-wrapper">
								<iframe
									src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&rel=0`}
									title="YouTube Trailer"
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

export default Home;
