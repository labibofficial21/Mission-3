import "../styles/main2.css";
import "../styles/token.css";
import "../styles/subscription.css";
import { Link } from "react-router-dom";

const SUBSCRIPTION_BENEFITS = [
	{
		id: 1,
		text: "Download Konten Pilihan",
		icon: (
			<svg viewBox="0 0 24 24" fill="currentColor" className="benefit-icon">
				<path d="M12 16l-5-5h3V4h4v7h3l-5 5zm-7 2h14v2H5v-2z" />
			</svg>
		),
	},
	{
		id: 2,
		text: "Tidak Ada Iklan",
		icon: (
			<svg viewBox="0 0 24 24" fill="currentColor" className="benefit-icon">
				<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM4 12c0-4.42 3.58-8 8-8 1.85 0 3.55.63 4.9 1.69L5.69 16.9A7.902 7.902 0 014 12zm8 8c-1.85 0-3.55-.63-4.9-1.69L18.31 7.1A7.902 7.902 0 0120 12c0 4.42-3.58 8-8 8z" />
			</svg>
		),
	},
	{
		id: 3,
		text: "Tonton Semua Konten",
		icon: (
			<svg viewBox="0 0 24 24" fill="currentColor" className="benefit-icon">
				<path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z" />
			</svg>
		),
	},
	{
		id: 4,
		text: "Kualitas Maksimal Sampai Dengan 4K",
		icon: (
			<svg viewBox="0 0 24 24" fill="currentColor" className="benefit-icon">
				<path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-8 12H9.5v-2h-2v2H6V9h1.5v2.5h2V9H11v6zm7-1c0 .55-.45 1-1 1h-.75v1.5h-1.5V15H14c-.55 0-1-.45-1-1v-4c0-.55.45-1 1-1h3c.55 0 1 .45 1 1v4zm-3.5-.5h2v-3h-2v3z" />
			</svg>
		),
	},
	{
		id: 5,
		text: "Tonton di Tv, Tablet, Mobile, dan Laptop",
		icon: (
			<svg viewBox="0 0 24 24" fill="currentColor" className="benefit-icon">
				<path d="M21 2H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h7l-2 3v1h8v-1l-2-3h7c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 12H3V4h18v10z" />
			</svg>
		),
	},
	{
		id: 6,
		text: "Subtitle Untuk Konten Pilihan",
		icon: (
			<svg viewBox="0 0 24 24" fill="currentColor" className="benefit-icon">
				<path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM4 12h4v2H4v-2zm10 6H4v-2h10v2zm6 0h-4v-2h4v2zm0-4H10v-2h10v2z" />
			</svg>
		),
	},
];

const SUBSCRIPTION_PLANS = [
	{
		name: "Individual",
		price: "Rp49,990/bulan",
		accounts: "1 Akun",
		features: ["Tidak ada iklan", "Kualitas 720p", "Download konten pilihan"],
	},
	{
		name: "Berdua",
		price: "Rp79,990/bulan",
		accounts: "2 Akun",
		features: ["Tidak ada iklan", "Kualitas 1080p", "Download konten pilihan"],
	},
	{
		name: "Keluarga",
		price: "Rp159,990/bulan",
		accounts: "5-7 Akun",
		features: ["Tidak ada iklan", "Kualitas 4K", "Download konten pilihan"],
	},
];
function Subscription() {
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

				{/* selipkan disini */}
				<div className="subscription-wrapper">
					<section className="benefits-section">
						<h2 className="section-title">Kenapa Harus Berlangganan?</h2>
						<div className="benefits-grid">
							{SUBSCRIPTION_BENEFITS.map((item) => (
								<div key={item.id} className="benefit-item">
									<div className="benefit-icon-wrapper">{item.icon}</div>
									<p className="benefit-text">{item.text}</p>
								</div>
							))}
						</div>
					</section>

					<section className="pricing-section">
						<h2 className="section-title">Pilih Paketmu</h2>
						<p className="section-subtitle">Temukan paket sesuai kebutuhanmu!</p>

						<div className="plans-grid">
							{SUBSCRIPTION_PLANS.map((plan) => (
								<div key={plan.name} className="plan-card">
									<div className="plan-badge">{plan.name}</div>

									<div className="plan-meta">
										<p>Mulai dari {plan.price}</p>
										<p>{plan.accounts}</p>
									</div>

									<ul className="plan-features">
										{plan.features.map((feature, index) => (
											<li key={index} className="plan-feature-item">
												<svg
													viewBox="0 0 24 24"
													fill="none"
													stroke="currentColor"
													strokeWidth="2.5"
													strokeLinecap="round"
													strokeLinejoin="round"
													className="check-icon">
													<polyline points="20 6 9 17 4 12" />
												</svg>
												<span>{feature}</span>
											</li>
										))}
									</ul>

									<hr className="plan-divider" />

									<Link className="plan-button plan-change-plan" to={`/payment?plan=${encodeURIComponent(plan.name.toLowerCase())}`}>
										Langganan
									</Link>
									<p className="plan-terms">Syarat dan Ketentuan Berlaku</p>
								</div>
							))}
						</div>
					</section>
				</div>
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

export default Subscription;
