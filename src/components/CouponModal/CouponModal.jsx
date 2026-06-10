import PropTypes from "prop-types";
import styles from "./CouponModal.module.css";
import { useState } from "react";
import { useEffect } from "react";
import { fetchCoupons } from "../../services/couponService";
import axios from "axios";

/**
 * CouponModal — displays available coupons for the user to apply.
 *
 * Props:
 *   isOpen   – boolean, controls visibility
 *   onClose  – callback to close the modal
 *   onApply  – callback invoked with the selected coupon object
 */
const CouponModal = ({ isOpen, onClose, onApply }) => {
    const [couponList, setCouponList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!isOpen) return;

        const source = axios.CancelToken.source();
        let active = true;

        const getCoupon = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await fetchCoupons(source);
                if (active) {
                    setCouponList(data);
                }
            } catch (e) {
                if (active && !axios.isCancel(e)) {
                    console.error("Failed to fetch coupons:", e);
                    setError(e);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        getCoupon();

        return () => {
            active = false;
            source.cancel("Modal closed or component unmounted");
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <div className={styles.header}>
                    <h2 className={styles.title}>🎟️ Available Coupons</h2>
                    <button
                        className={styles.closeBtn}
                        onClick={onClose}
                        type="button"
                        aria-label="Close modal"
                    >
                        ✕
                    </button>
                </div>

                <div className={styles.content}>
                    {loading && <p className={styles.placeholder}>Loading coupons...</p>}
                    {error && (
                        <p className={styles.placeholder} style={{ color: "var(--color-error)" }}>
                            Failed to load coupons. Please try again.
                        </p>
                    )}
                    {!loading && !error && couponList.length === 0 && (
                        <p className={styles.placeholder}>No coupons available.</p>
                    )}
                    {!loading && !error && couponList.map((coupon) => (
                        <button
                            key={coupon.id}
                            className={styles.couponItem}
                            onClick={() => onApply(coupon)}
                        >
                            <span className={styles.couponCode}>{coupon.code}</span>
                            <span className={styles.couponDiscount}>- ₹{coupon.discount.toLocaleString("en-IN")}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CouponModal;

CouponModal.propTypes = {
    isOpen: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    onApply: PropTypes.func.isRequired,
};
