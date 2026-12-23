export type Medal = "fastTrader" | "superTrader" | "ambassador" | "vipSeller";

export type FeeRate =
  | "fastestFee"
  | "halfHourFee"
  | "hourFee"
  | "economyFee"
  | number;

export type Disputes = {
  opened: number;
  won: number;
  lost: number;
  resolved: number;
};

type PGPPublicKeyProofPair = {
  publicKey: string;
  proof: string;
};

export type User = {
  banned: boolean;
  bonusPoints: number;
  creationDate: Date;
  disabled: boolean;
  disputes: Disputes;
  fcmToken?: string;
  feeRate: FeeRate;
  freeTrades?: number;
  historyRating: number;
  id: string;
  isBatchingEnabled: boolean;
  kyc: boolean;
  lastModified: Date;
  linkedIds: string[];
  maxFreeTrades?: number;
  medals: Medal[];
  peachRating: number;

  /** @deprecated as of 0.4.2, use `pgpPublicKeys` */
  pgpPublicKey: string;

  /** @deprecated as of 0.4.2, use `pgpPublicKeys` */
  pgpPublicKeyProof: string;

  pgpPublicKeys: PGPPublicKeyProofPair[];

  rating: number;
  ratingCount: number;
  recentRating: number;
  referralCode?: string;
  referredTradingAmount: number;
  openedTrades: number;
  canceledTrades: number;
  trades: number;
  uniqueId: string;
  usedReferralCode?: string;
  userRating: number;
  /** only returned to the user themselves by `GET /v1/user/me` */
  whitelisted?: boolean;
};

export type NewUser = User & {
  newUser: true;
};

export type PublicUser = Omit<
  User,
  | "disabled"
  | "banned"
  | "linkedIds"
  | "lastModified"
  | "kyc"
  | "uniqueId"
  | "referredTradingAmount"
  | "bonusPoints"
  | "feeRate"
  | "freeTrades"
  | "maxFreeTrades"
  | "isBatchingEnabled"
  | "whitelisted"
>;

export type Rating = {
  creationDate: Date;
  rating: -1 | 1;
  ratedBy: string;
  signature: string;
};

export type TradingLimit = {
  daily: number;
  dailyAmount: number;
  yearly: number;
  yearlyAmount: number;
  yearlyWithoutKyc?: number;
  yearlyAmountWithoutKyc?: number;
  monthlyAnonymous: number;
  monthlyAnonymousAmount: number;
};
