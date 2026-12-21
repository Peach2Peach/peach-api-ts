import { SellOfferTradeEscrowV4BuyerData } from "../../@types/offer";
import { APIError, Currency } from "../../@types/global";
import { SellOffer69TradeRequest } from "../../@types/offer";
import { PaymentMethod } from "../../@types/payment";
import { parseResponse } from "../../helpers/parseResponse";
import { PeachAPIHelpers, PeachAPIOptions, RequestProps } from "../../types";

export type PerformSellOfferTradeRequestRequestParams = { sellOfferId: string };
export type PerformSellOfferTradeRequestRequestQuery = {};
export type PerformSellOfferTradeRequestRequestBody = {
  paymentMethod: PaymentMethod;
  currency: Currency;
  paymentDataHashed: any;
  paymentDataEncrypted: string;
  paymentDataSignature: string;
  symmetricKeyEncrypted: string;
  symmetricKeySignature: string;
  maxMiningFeeRate?: number;
  /** armored PGP message of the trade details, encrypted to the seller's PGP keys */
  encryptedTradeDetails: string;
  /** armored detached PGP signature by the buyer over the trade details plaintext */
  encryptedTradeDetailsBuyerSignature: string;
  // releaseAddress: string;
  // releaseAddressMessageSignature: string;
};

type Props = RequestProps &
  /** a non-VIP Sell Offer (escrowVersion 5) only: the buyer's half of the
   * contract's escrow v4 */
  Partial<SellOfferTradeEscrowV4BuyerData> &
  PerformSellOfferTradeRequestRequestParams &
  PerformSellOfferTradeRequestRequestQuery &
  PerformSellOfferTradeRequestRequestBody;

export const performSellOfferTradeRequest =
  ({ url }: PeachAPIOptions, helpers: PeachAPIHelpers) =>
  async ({
    sellOfferId,
    paymentMethod,
    currency,
    paymentDataHashed,
    paymentDataEncrypted,
    paymentDataSignature,
    symmetricKeyEncrypted,
    symmetricKeySignature,
    maxMiningFeeRate,
    escrowVersion,
    publicKey,
    escrowSecretEncrypted,
    escrowSecretSignature,
    encryptedTradeDetails,
    encryptedTradeDetailsBuyerSignature,
    // releaseAddress,
    // releaseAddressMessageSignature,
  }: Props) => {
    const finalUrl = `${url}/v069/sellOffer/${sellOfferId}/tradeRequestPerformed`;

    const response = await helpers.fetchWithAuth(finalUrl, {
      headers: helpers.getPrivateHeaders(url),
      method: "POST",
      body: JSON.stringify({
        paymentMethod,
        currency,
        paymentDataHashed,
        paymentDataEncrypted,
        paymentDataSignature,
        symmetricKeyEncrypted,
        symmetricKeySignature,
        maxMiningFeeRate,
        escrowVersion,
        publicKey,
        escrowSecretEncrypted,
        escrowSecretSignature,
        encryptedTradeDetails,
        encryptedTradeDetailsBuyerSignature,
        // releaseAddress,
        // releaseAddressMessageSignature,
      }),
    });

    return parseResponse<
      SellOffer69TradeRequest,
      APIError<"UNAUTHORIZED" | "NOT_FOUND">
    >(response);
  };
