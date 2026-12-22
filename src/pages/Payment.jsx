import "../styles/main2.css";
import "../styles/token.css";
import "../styles/payment.css";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { useState, useMemo, useEffect } from "react";

const PLANS_MAP = {
	individual: {
		name: "Individual",
		priceLabel: "Rp49,990/bulan",
		basePrice: 49990,
		adminFee: 2500,
		accounts: "1 Akun",
		features: ["Tidak ada iklan", "Kualitas 720p", "Download konten pilihan"],
		allowedMethods: ["card", "bca"],
	},
	berdua: {
		name: "Berdua",
		priceLabel: "Rp79,990/bulan",
		basePrice: 79990,
		adminFee: 3500,
		accounts: "2 Akun",
		features: ["Tidak ada iklan", "Kualitas 1080p", "Download konten pilihan"],
		allowedMethods: ["card", "bca"],
	},
	keluarga: {
		name: "Keluarga",
		priceLabel: "Rp159,990/bulan",
		basePrice: 159990,
		adminFee: 5000,
		accounts: "5-7 Akun",
		features: ["Tidak ada iklan", "Kualitas 4K", "Download konten pilihan"],
		allowedMethods: ["card", "bca"],
	},
};

const ADMIN_FEE = 2500;

function formatRupiah(num) {
	return `Rp${num.toLocaleString("id-ID")}`;
}

function Payment() {
	const { plan } = useParams();
	const [searchParams] = useSearchParams();
	const rawPlan = (plan || searchParams.get("plan") || "individual").toLowerCase();
	const activePlan = PLANS_MAP[rawPlan] || PLANS_MAP.individual;

	const [paymentMethod, setPaymentMethod] = useState("card");
	const [voucherInput, setVoucherInput] = useState("");
	const [discount, setDiscount] = useState(0);
	const [voucherMessage, setVoucherMessage] = useState("");

	useEffect(() => {
		window.scrollTo(0, 0);
	}, [plan, searchParams]);

	function handleApplyVoucher(e) {
		e.preventDefault();
		const code = voucherInput.trim().toUpperCase();

		if (!code) {
			setDiscount(0);
			setVoucherMessage("Masukkan kode voucher terlebih dahulu.");
			return;
		}

		if (code === "CHILL10") {
			setDiscount(Math.round(activePlan.basePrice * 0.1));
			setVoucherMessage("Voucher CHILL10 terpakai (diskon 10%).");
		} else {
			setDiscount(0);
			setVoucherMessage("Kode voucher tidak valid.");
		}
	}

	const totalPayment = useMemo(() => {
		return Math.max(0, activePlan.basePrice + activePlan.adminFee - discount);
	}, [activePlan.basePrice, activePlan.adminFee, discount]);

	function handlePay() {
		alert(`Paket: ${activePlan.name}\nMetode: ${paymentMethod === "card" ? "Kartu Kredit/Debit" : "BCA"}\nTotal: ${formatRupiah(totalPayment)}`);
	}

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

				{/* Bagian checkout */}
				<section className="checkout-section wrapper">
					<div className="plan-card checkout-plan-card">
						<div className="plan-badge">{activePlan.name}</div>
						<div className="plan-meta">
							<p>Mulai dari {activePlan.priceLabel}</p>
							<p>{activePlan.accounts}</p>
						</div>
						<ul className="plan-features">
							{activePlan.features.map((feature, index) => (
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
						<Link to="/subscription" className="plan-button checkout-change-plan">
							Ubah Paket
						</Link>
						<p className="plan-terms">Syarat dan Ketentuan Berlaku</p>
					</div>

					<div className="checkout-details">
						<div className="payment-methods">
							<label className={`payment-option ${paymentMethod === "card" ? "is-selected" : ""}`}>
								<input type="radio" name="paymentMethod" value="card" checked={paymentMethod === "card"} onChange={() => setPaymentMethod("card")} />
								<span className="payment-brands">VISA • MC • JCB • AMEX</span>
							</label>

							<label className={`payment-option ${paymentMethod === "bca" ? "is-selected" : ""}`}>
								<input type="radio" name="paymentMethod" value="bca" checked={paymentMethod === "bca"} onChange={() => setPaymentMethod("bca")} />
								<span className="payment-brands">BCA</span>
							</label>
						</div>

						<form className="voucher-row" onSubmit={handleApplyVoucher}>
							<input
								type="text"
								className="voucher-input"
								placeholder="Masukkan kode voucher"
								value={voucherInput}
								onChange={(e) => setVoucherInput(e.target.value)}
							/>
							<button type="submit" className="voucher-btn">
								Gunakan
							</button>
						</form>
						{voucherMessage && <p className="voucher-message">{voucherMessage}</p>}

						<div className="payment-summary">
							<div className="summary-row">
								<span>Paket Premium {activePlan.name}</span>
								<span>{formatRupiah(activePlan.basePrice)}</span>
							</div>
							<div className="summary-row">
								<span>Biaya Admin</span>
								<span>{formatRupiah(ADMIN_FEE)}</span>
							</div>
							{discount > 0 && (
								<div className="summary-row">
									<span>Diskon Voucher</span>
									<span>-{formatRupiah(discount)}</span>
								</div>
							)}
							<div className="summary-row summary-total">
								<span>Total Pembayaran</span>
								<span>{formatRupiah(totalPayment)}</span>
							</div>
						</div>

						<button type="button" className="pay-button" onClick={handlePay}>
							Bayar
						</button>
					</div>
				</section>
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

export default Payment;
