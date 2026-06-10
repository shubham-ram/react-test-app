import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import CouponModal from "../components/CouponModal";
import styles from "./CheckoutPage.module.css";

const ROOM_PRICE = 5000;
const TAXES = 500;

const CheckoutPage = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const [showCouponModal, setShowCouponModal] = useState(false);
    const [appliedCoupon, setAppliedCoupon] = useState(null);

    const discount = appliedCoupon ? appliedCoupon.discount : 0;
    const total = ROOM_PRICE + TAXES - discount;

    if (!state) {
        return (
            <div className={styles.page}>
                <div className={styles.empty}>
                    <h2>No booking found</h2>
                    <p>Please go back and make a booking first.</p>
                    <button
                        onClick={() => navigate("/q2")}
                        className={styles.backBtn}
                        type="button"
                    >
                        ← Go to Booking
                    </button>
                </div>
            </div>
        );
    }

    const handleApplyCoupon = (coupon) => {
        setAppliedCoupon(coupon);
        setShowCouponModal(false);
    };

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <button
                    onClick={() => navigate("/q2")}
                    className={styles.backBtn}
                    type="button"
                >
                    ← Back to Booking
                </button>

                <h1 className={styles.title}>Checkout</h1>

                <div className={styles.grid}>
                    {/* Booking Summary */}
                    <div className={styles.card}>
                        <h2 className={styles.cardTitle}>📋 Booking Summary</h2>
                        <div className={styles.summaryRow}>
                            <span className={styles.summaryLabel}>Location</span>
                            <span className={styles.summaryValue}>
                                {state.location.emoji} {state.location.name}
                            </span>
                        </div>
                        <div className={styles.summaryRow}>
                            <span className={styles.summaryLabel}>Check-in</span>
                            <span className={styles.summaryValue}>
                                {new Date(state.checkIn).toLocaleDateString("en-IN", {
                                    weekday: "short",
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                })}
                            </span>
                        </div>
                        <div className={styles.summaryRow}>
                            <span className={styles.summaryLabel}>Check-out</span>
                            <span className={styles.summaryValue}>
                                {new Date(state.checkOut).toLocaleDateString("en-IN", {
                                    weekday: "short",
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                })}
                            </span>
                        </div>
                    </div>

                    {/* Price Breakdown */}
                    <div className={styles.card}>
                        <h2 className={styles.cardTitle}>💰 Price Breakdown</h2>
                        <div className={styles.priceRow}>
                            <span>Room Price</span>
                            <span>₹{ROOM_PRICE.toLocaleString("en-IN")}</span>
                        </div>
                        <div className={styles.priceRow}>
                            <span>Taxes</span>
                            <span>₹{TAXES.toLocaleString("en-IN")}</span>
                        </div>

                        {appliedCoupon && (
                            <div className={`${styles.priceRow} ${styles.discountRow}`}>
                                <span>Discount ({appliedCoupon.code})</span>
                                <span>- ₹{appliedCoupon.discount.toLocaleString("en-IN")}</span>
                            </div>
                        )}

                        <div className={styles.divider} />

                        <div className={`${styles.priceRow} ${styles.totalRow}`}>
                            <span>Total</span>
                            <span>₹{total.toLocaleString("en-IN")}</span>
                        </div>

                        <button
                            className={styles.couponBtn}
                            onClick={() => setShowCouponModal(true)}
                            type="button"
                        >
                            🎟️ Apply Coupon
                        </button>

                        {appliedCoupon && (
                            <div className={styles.appliedBadge}>
                                🎟️ {appliedCoupon.code} Applied (-₹{appliedCoupon.discount})
                            </div>
                        )}
                    </div>
                </div>

                <button className={styles.payBtn} type="button">
                    Pay ₹{total.toLocaleString("en-IN")} →
                </button>
            </div>

            <CouponModal
                isOpen={showCouponModal}
                onClose={() => setShowCouponModal(false)}
                onApply={handleApplyCoupon}
            />
        </div>
    );
};

export default CheckoutPage;
