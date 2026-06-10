import axios from "axios";

// Mock coupon data — simulates what GET /api/coupons would return
const COUPONS = [
  { id: 1, code: "SAVE500", discount: 500 },
  { id: 2, code: "SAVE1000", discount: 1000 },
];

/**
 * Simulates fetching available coupons from the API.
 * GET /api/coupons
 *
 * Uses axios CancelToken pattern to demonstrate realistic HTTP usage.
 */
export const fetchCoupons = async (cancelToken) => {
  // Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 300));

  // Check if the request was cancelled during the delay
  if (cancelToken?.token?.reason) {
    throw new axios.Cancel("Request cancelled");
  }

  return COUPONS;
};
