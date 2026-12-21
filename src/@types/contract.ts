import { DisputeOutcome, DisputeReason } from "./dispute";
import { Country, Currency } from "./global";
import { GetBatchStatusResponseBody } from "./groupHugAPI/batch";
import { TradeStatus } from "./offer";
import { PaymentData, PaymentMethod } from "./payment";
import { PublicUser } from "./user";

export type PaymentReminder = "sixHours" | "oneHour" | "final";

export type TradeParticipant = "seller" | "buyer";

export type EncryptionMethod = "aes256" | "asymmetric";

export type Contract = {
  creationDate: Date;
  lastModified: Date;
  id: string;
  seller: PublicUser;
  buyer: PublicUser;

  symmetricKeyEncrypted: string;
  symmetricKeySignature: string;

  amount: number;
  currency: Currency;
  price: number;
  priceCHF: number;
  premium: number;
  paymentMethod: PaymentMethod;
  paymentDataEncrypted: string;
  paymentDataSignature: string;
  paymentData?: PaymentData;
  buyerPaymentDataEncrypted: string;
  buyerPaymentDataSignature: string;
  buyerPaymentData?: PaymentData;
  hashedPaymentData: string[];
  buyerHashedPaymentData: string[];
  country?: Country;

  paymentMade: Date | null;
  paymentConfirmed: Date | null;
  paymentExpectedBy: Date;
  lastReminderSent?: PaymentReminder;

  escrow: string;
  /** 3 = single-sig taproot escrow only the buyer can spend, 2 = same but only
   * the seller, 0/1/undefined = legacy P2WSH escrow */
  escrowVersion?: number;
  /** escrowVersion 3 and 4, for the buyer, once the escrow is funded */
  buyerOnlyEscrowRelease?: { peachFeeAddress?: string; peachFeeSats: number };
  /** escrowVersion 4: MuSig2(buyer, seller) + hashlocked dispute leaves */
  escrowV4?: EscrowV4ContractInfo;
  releaseAddress: string;
  /** seller only: signed by the release address key */
  releaseAddressMessageSignature?: string;
  /** seller only: same message, signed by the buyer's Peach ID key */
  peachUserSignature?: string;
  /** seller only: when true, the seller must validate the buyer's release
   * address proofs before confirming the payment */
  mustValidateBuyerReleaseProofs?: boolean;
  /** seller only: when true, the seller must validate the encrypted trade
   * details before releasing the escrow (skipped for instant trades) */
  validateEncryptedTradeDetails?: boolean;
  /** armored PGP message of the trade details: encrypted to the seller, and
   * on a Contract from a Buy Offer to both traders */
  encryptedTradeDetails?: string;
  /** armored detached PGP signature by the buyer over the trade details plaintext */
  encryptedTradeDetailsBuyerSignature?: string;
  /** armored detached PGP signature by the seller over the same plaintext */
  encryptedTradeDetailsSellerSignature?: string;
  /** Contracts from a Buy Offer: the buyer's signed instant trade
   * declaration, null if the Buy Offer was never declared */
  buyOfferInstantTradeSignature?: string | null;
  releaseTransaction?: string;
  releaseTxId?: string;

  releasePsbt: string;
  batchId?: string;

  disputeActive: boolean;
  disputeDate: Date | null;
  disputeReason?: DisputeReason;
  disputeClaim?: string;
  disputeInitiator?: string;
  disputeAcknowledgedByCounterParty?: boolean;
  disputeOutcome?: DisputeOutcome;
  disputeOutcomeAcknowledgedBy: TradeParticipant[];
  disputeWinner?: TradeParticipant;
  disputeResolvedDate: Date | null;

  disputeTicketId?: string;
  disputeTicketIdCounterParty?: string;

  cancelationRequested?: boolean;
  canceled: boolean;
  canceledBy?: TradeParticipant | "mediator";

  ratingBuyer: 1 | 0 | -1;
  ratingSeller: 1 | 0 | -1;
  messages: number;

  buyerFee: number;
  sellerFee: number;

  tradeStatus: TradeStatus;
  batchReleasePsbt?: string;
  batchInfo?: GetBatchStatusResponseBody;
  isEmailRequired: boolean;
  unreadMessages: number;
  isChatActive: boolean;
  paymentDataEncryptionMethod: EncryptionMethod;

  buyOffer69Id?: number;
};

export type ContractSummary = {
  id: string;
  offerId: string;
  newTradeId?: string;
  type: "bid" | "ask";
  creationDate: Date;
  lastModified: Date;
  paymentMade?: Date;
  tradeStatus: TradeStatus;
  amount: number;
  price: number;
  currency: Currency;
  disputeWinner?: Contract["disputeWinner"];
  disputeOutcomeAcknowledged: boolean;
  unreadMessages: number;
  releaseTxId?: string;
  isChatActive: boolean;
  refunded?: boolean;
  tradeStatusNew?: TradeStatus;
  premium: number;
};

export type EscrowV4Release = {
  /** the unsigned release written by the buyer, hex */
  releaseTx: string;
  buyerPublicNonce: string;
  /** the buyer's Peach ID signature binding the release address to this
   * contract, see getEscrowV4BuyerReleaseMessage */
  releaseAddressContractSignature: string;
  sellerPublicNonce: string;
  /** sealed on the seller's phone, see nonceSeal */
  sellerSecretNonceSealed: string;
};

export type EscrowV4ContractInfo = {
  buyerPublicKey: string;
  /** hash160 of the buyer's secret, locks the seller leaf */
  buyerSecretHash: string;
  /** the Peach fee address of the release, pinned at contract creation */
  peachFeeAddress?: string;
  /** false until the seller's phone sent the seller's part of the escrow */
  sellerDataSubmitted: boolean;
  /** the seller's MuSig2 key */
  sellerPublicKey?: string;
  /** the seller's key for the seller leaf (refund) */
  sellerLeafPublicKey?: string;
  /** hash160 of the seller's secret, locks the buyer leaf */
  sellerSecretHash?: string;
  sellerPublicNonce?: string;
  /** where a refund pays to */
  returnAddress?: string;
  /** sat/vB, the release is pinned to it */
  releaseFeeRate?: number;
  /** the seller's Peach ID signature over getEscrowV4SellerDataMessage */
  sellerDataSignature?: string;
  buyerHasSigned: boolean;
  /** seller (mobile session) only, once the buyer signed and until the
   * payment is confirmed */
  release?: EscrowV4Release;
  /** a trade on a non-VIP Sell Offer: the Sell Offer the buyer saw. Both
   * traders' keys are derived from it, and the seller moves its escrow here */
  originSellOfferId?: number;
  /** the seller's move to this escrow, once sent */
  moveTxId?: string;
  /** seller only, before the move: what the move spends */
  preTradeEscrow?: EscrowV4PreTradeEscrow;
};

/** the funding of a non-VIP Sell Offer's escrow, which the move spends */
export type EscrowV4PreTradeEscrow = {
  txId: string;
  vout: number;
  /** amount + moveFee */
  value: number;
  moveFee: number;
};
