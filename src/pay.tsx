import "./pay.css";

import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Pay = () => {

       useEffect(() => {
          AOS.init({
            duration: 1000,
            once: false,
            offset: 120,
          });
        }, []);
            
        return ( 
<section className="pmt-wrapper" data-aos="fade-up">
    <div className="pmt-container">

        <header className="pmt-header-block">
            <span className="pmt-overline">Payment Methods</span>
            <h1 className="pmt-main-title">HOW TO <span className="pmt-accent">PAY</span></h1>
            <p className="pmt-description">
                I've made payment as easy as possible. Choose whatever works best for you — all transactions are secure and fully documented.
            </p>
        </header>


        <div className="pmt-options-grid">
            <article className="pmt-card-item">
                <div className="pmt-card-icon pmt-color-gold">
                    <i className="fa-solid fa-credit-card"></i>
                </div>
                <h3 className="pmt-card-label">CREDIT / DEBIT CARD</h3>
                <p className="pmt-card-text">Visa, Mastercard, Amex accepted via Stripe's secure checkout. Instant processing.</p>
            </article>

            <article className="pmt-card-item">
                <div className="pmt-card-icon pmt-color-blue">
                    <i className="fa-brands fa-paypal"></i>
                </div>
                <h3 className="pmt-card-label">PAYPAL</h3>
                <p className="pmt-card-text">Pay via PayPal balance, linked bank, or card. Buyer protection included on all transactions.</p>
            </article>

            <article className="pmt-card-item">
                <div className="pmt-card-icon pmt-color-white">
                    <i className="fa-solid fa-building-columns"></i>
                </div>
                <h3 className="pmt-card-label">BANK TRANSFER</h3>
                <p className="pmt-card-text">Direct bank transfer for larger projects. Invoice provided. US, UK, EU & India supported.</p>
            </article>

            <article className="pmt-card-item">
                <div className="pmt-card-icon pmt-color-white">
                    <i className="fa-brands fa-bitcoin"></i>
                </div>
                <h3 className="pmt-card-label">CRYPTO</h3>
                <p className="pmt-card-text">Bitcoin, Ethereum, and USDT accepted. Perfect for international clients avoiding conversion fees.</p>
            </article>
        </div>


        <footer className="pmt-security-bar">
            <i className="fa-solid fa-lock pmt-lock-icon"></i>
            <p className="pmt-security-text">
                <strong className="pmt-accent">100% Secure & Transparent:</strong> All payments are documented with professional invoices. A 50% deposit is required to begin, with the balance due on delivery. No hidden fees, ever. Your satisfaction is guaranteed.
            </p>
        </footer>
    </div>


    <div className="pmt-fab-button">
        <i className="fa-solid fa-plus"></i>
    </div>
</section>
        );
}

export default Pay;