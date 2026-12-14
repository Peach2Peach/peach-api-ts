export const PREFETCH_ACCESS_TOKEN = 1000 * 60 * 5;

/** escrow version every newly created sell offer must use: the single-sig
 * taproot escrow the seller owns alone. The server rejects anything else. */
export const ESCROW_VERSION = 2;

/** escrow version of every trade on a Buy Offer (trade request or instant
 * trade): MuSig2(buyer, seller) plus two hashlocked dispute leaves */
export const BUY_OFFER_ESCROW_VERSION = 4;

/** version of newly created Buy Offers (escrow v4 ready) */
export const BUY_OFFER_VERSION = 3;
