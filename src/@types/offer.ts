import { MatchFilter } from "./api/offerAPI";
import { Pricebook } from "./global";
import { MeansOfPayment, PaymentData, PaymentMethod } from "./payment";
import { Medal, PublicUser } from "./user";

export type FundingStatus = {
  status: "NULL" | "MEMPOOL" | "FUNDED" | "WRONG_FUNDING_AMOUNT" | "CANCELED";
  confirmations?: number;
  txIds: string[];
  vouts: number[];
  amounts: number[];
  expiry: number;
  derivationPath?: string;
};

export type TradeStatus =
  | "confirmCancelation"
  | "confirmPaymentRequired"
  | "dispute"
  | "escrowWaitingForConfirmation"
  | "fundEscrow"
  | "fundingAmountDifferent"
  | "hasMatchesAvailable"
  | "offerCanceled"
  | "offerHidden"
  | "offerHiddenWithMatchesAvailable"
  | "paymentRequired"
  | "paymentTooLate"
  | "payoutPending"
  | "rateUser"
  | "refundAddressRequired"
  | "refundOrReviveRequired"
  | "refundTxSignatureRequired"
  | "releaseEscrow"
  // escrow v4: the buyer won the dispute and has to claim the coins
  | "claimEscrowRequired"
  | "searchingForPeer"
  | "tradeCanceled"
  | "tradeCompleted"
  | "fundingExpired"
  | "createEscrow"
  | "waitingForFunding"
  // status for peach69
  | "waitingForTradeRequest"
  | "acceptTradeRequest"
  | "wrongAmountFundedOnContractRefundWaiting";

export type PaymentMethodCountry =
  | "BG"
  | "CZ"
  | "DK"
  | "HU"
  | "NO"
  | "PL"
  | "RO"
  | "TR"
  | "NG"
  | "DE"
  | "CH"
  | "ISK"
  | "SE"
  | "IT"
  | "ES"
  | "FR"
  | "NL"
  | "UK"
  | "BE"
  | "PT"
  | "GR"
  | "UK"
  | "GB"
  | "CY"
  | "SI"
  | "LV"
  | "US"
  | "FI";

export type OfferPaymentData = Partial<
  Record<
    PaymentMethod,
    {
      hashes: string[];
      hash?: string;
      country?: PaymentMethodCountry;
      encrypted?: string;
      signature?: string;
    }
  >
>;

export type Offer = {
  type: "ask" | "bid";
  meansOfPayment: MeansOfPayment;
  paymentData: OfferPaymentData;

  id: string;
  creationDate: Date;
  lastModified: Date;
  publishingDate?: Date;
  online: boolean;

  user: PublicUser;
  matches: string[];
  doubleMatched: boolean;
  contractId?: string;
  escrowFee: number;
  freeTrade: boolean;

  tradeStatus: TradeStatus;
};

export type SellOffer = Offer & {
  type: "ask";
  amount: number;
  premium: number;
  fixedPrice?: number;
  /** currency code; kept as string to stay assignable across the app's
   * diverging Currency unions (may include discontinued currencies) */
  fixedPriceCurrency?: string;
  returnAddress: string;
  funding: FundingStatus;
  multi?: number;

  escrow?: string;
  escrowNotifiedUser?: boolean;
  tx?: string;
  refundTx?: string;
  releaseTx?: string;
  txId?: string;
  refunded: boolean;
  released: boolean;
  fundingAmountDifferent: boolean;
  publicKey: string;
  /** 2 = single-sig taproot escrow owned by the seller alone.
   * 5 = the same escrow for a non-VIP Sell Offer: moved to an escrow v4
   * when a trade starts, refund only.
   * 0/1/undefined = legacy 2-of-2 P2WSH escrow shared with Peach. */
  escrowVersion?: number;
  /** escrowVersion 5: sat/vB of the move, fixed at creation */
  moveFeeRate?: number;
  /** escrowVersion 5: the whole network fee of the move, funded on top of
   * the amount */
  moveFee?: number;
  /** the exact sats to fund: amount + moveFee (amount for the others) */
  fundingAmount?: number;
  /** escrowVersion 5: the move to the contract's escrow v4, once sent */
  moveTxId?: string;

  oldOfferId?: string;
  newOfferId?: string;
  prices?: Pricebook;

  expiryDate?: number;
  /** owner only: signed instant trade declaration, null if not signed yet */
  instantTradeSignature?: string | null;
  /** owner only, revived offers: PGP signature over "<oldOfferId>-<id>" */
  oldOfferIdSignature?: string | null;
  /** owner only: when true, the seller must validate oldOfferIdSignature
   * before using the escrow key of oldOfferId */
  validateOldOfferIdSignature?: boolean;
};

export type BuyOffer = Offer & {
  type: "bid";
  releaseAddress: string;
  amount: [number, number];
  message: string;
  messageSignature?: string;
} & Required<MatchFilter>;

type EscrowType = "bitcoin" | "liquid";

export type BuyOfferSummary = {
  id: string;
  type: "bid";
  escrowType: EscrowType;
  newTradeId?: string;
  lastModified: Date;
  creationDate: Date;
  amount: [number, number];
  matches: string[];
  tradeStatus: TradeStatus;
  tradeStatusNew?: TradeStatus;
};
export type SellOfferSummary = {
  id: string;
  type: "ask";
  escrowType: EscrowType;
  newTradeId?: string;
  lastModified: Date;
  creationDate: Date;
  amount: number;
  matches: string[];
  prices?: Pricebook;
  /** live-derived from fixedPrice for fixed-price offers */
  premium: number;
  fixedPrice?: number;
  fixedPriceCurrency?: string;
  tradeStatus: TradeStatus;
  txId?: string;
  fundingTxId: string;
  refunded: boolean;
  /** 2 = single-sig taproot escrow, 0/1 = legacy P2WSH escrow. Absent on
   * servers that do not send it yet - never assume legacy from a missing
   * value here, see [[isLegacyEscrowSummary]]. */
  escrowVersion?: number;
  tradeStatusNew?: TradeStatus;
};

export type OfferSummary = BuyOfferSummary | SellOfferSummary;

type BuySorter = "highestAmount" | "lowestPremium" | "bestReputation";
type SellSorter = "highestPrice" | "bestReputation";

export type Sorter = BuySorter | SellSorter;

export type InstantTradeCriteria = {
  minReputation: number;
  minTrades: number;
  badges: Medal[];
};

export type ExperienceLevel = "newUsersOnly" | "experiencedUsersOnly";

export type BuyOffer69 = {
  id: number;
  amountSats: number;
  userId: string;
  status: string;
  releaseAddress: string;
  releaseAddressMessageSignature: string;
  minReputation?: number;
  premium: number;
  freeTrade: boolean;
  paymentData: PaymentData;
  meansOfPayment: MeansOfPayment;
  instantTradeCriteria?: InstantTradeCriteria;
  creationDate: Date;
  expiryDate?: number
  experienceLevelCriteria?: ExperienceLevel;
  /** owner only: null until submitted. Absent on other users' offers */
  publicKey?: string | null;
  publicKeyOwnershipProof?: unknown;
  /** owner only: the signed instant trade declaration, null until submitted */
  instantTradeSignature?: string | null;
};

export type Offer69TradeRequestChatMessage = {
  id: number;
  encryptedMessage: string;
  creationDate: string;
  seen: boolean;
  sender: "offerOwner" | "tradeRequester";
};

export type BuyOffer69TradeRequest = {
  id: number;
  buyOfferId: number;
  userId: string;
  paymentMethod: string;
  paymentDataHashed: string;
  paymentDataEncrypted: string;
  paymentDataSignature: string;
  symmetricKeyEncrypted: string;
  symmetricKeySignature: string;
  maxMiningFeeRate: number;
  currency: string;
  price: number;
  creationDate: Date;
  /** the trade details, encrypted to both traders. Absent on instant trades */
  encryptedTradeDetails?: string | null;
  /** detached PGP signature by the seller over their plaintext */
  encryptedTradeDetailsSellerSignature?: string | null;
};

export type SellOffer69TradeRequest = {
  id: number;
  sellOfferId: string;
  userId: string;
  paymentMethod: string;
  paymentDataHashed: string;
  paymentDataEncrypted: string;
  paymentDataSignature: string;
  symmetricKeyEncrypted: string;
  symmetricKeySignature: string;
  maxMiningFeeRate: number;
  currency: string;
  price: number;
  creationDate: Date;
  /** armored PGP message of the trade details, encrypted to the seller */
  encryptedTradeDetails?: string;
  /** armored detached PGP signature by the buyer over the plaintext */
  encryptedTradeDetailsBuyerSignature?: string;
};

/** the seller's part of an escrow v4, sent from the phone once the contract
 * exists (POST /v1/contract/:id/escrowV4/seller) */
export type EscrowV4SellerData = {
  /** the seller's MuSig2 key */
  sellerPublicKey: string;
  /** the seller's key for the seller leaf (refund) */
  sellerLeafPublicKey: string;
  escrowSecretEncrypted: string;
  escrowSecretSignature: string;
  /** 66 bytes hex */
  musigPublicNonce: string;
  /** the 97 byte secret nonce, sealed with a key only the phone has */
  musigSecretNonceSealed: string;
  returnAddress: string;
  /** sat/vB, an integer: the release is pinned to it */
  releaseFeeRate: number;
  /** Peach ID signature over getEscrowV4SellerDataMessage, or over
   * getEscrowV4SellerDataFromSellOfferMessage for a trade on a non-VIP Sell
   * Offer */
  sellerDataSignature: string;
  /** trade on a non-VIP Sell Offer only: the signed move of the Sell Offer's
   * escrow to this escrow v4, raw transaction hex */
  moveTx?: string;
};

/** the buyer's half of the escrow v4 of a trade on a non-VIP Sell Offer
 * (escrowVersion 5), sent with the trade request or the instant trade */
export type SellOfferTradeEscrowV4BuyerData = {
  /** 4 */
  escrowVersion: number;
  /** the buyer's key, see getSellOfferTradeBuyerWallet */
  publicKey: string;
  escrowSecretEncrypted: string;
  escrowSecretSignature: string;
};
