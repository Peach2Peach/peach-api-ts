export const PREFETCH_ACCESS_TOKEN = 1000 * 60 * 5;

/** escrow version every newly created sell offer must use: the single-sig
 * taproot escrow the seller owns alone. The server rejects anything else. */
export const ESCROW_VERSION = 2;

/** escrow version of every trade on a Buy Offer (trade request or instant
 * trade): MuSig2(buyer, seller) plus two hashlocked dispute leaves */
export const BUY_OFFER_ESCROW_VERSION = 4;

/** escrow version of a non-VIP Sell Offer: a seller-only escrow like
 * ESCROW_VERSION, whose coins the seller's phone moves to an escrow v4 made
 * for the contract when a trade starts. The server decides it, never the app */
export const PRE_TRADE_ESCROW_VERSION = 5;

/** sent when creating a Sell Offer: this app can handle a non-VIP Sell Offer
 * (PRE_TRADE_ESCROW_VERSION). Without it the server refuses one */
export const SELL_OFFER_APP_VERSION = 2;

/** version of newly created Buy Offers (escrow v4 ready) */
export const BUY_OFFER_VERSION = 3;
