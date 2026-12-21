import { APIError, APISuccess } from "../../@types/global";
import { parseResponse } from "../../helpers/parseResponse";
import { PeachAPIHelpers, PeachAPIOptions, RequestProps } from "../../types";

export type SubmitBuyOfferInstantTradeSignatureRequestParams = {
  buyOfferId: string;
};
export type SubmitBuyOfferInstantTradeSignatureRequestQuery = {};
export type SubmitBuyOfferInstantTradeSignatureRequestBody = {
  /** compact hex ECDSA signature (Peach ID key) over sha256 of the declaration, or an armored detached PGP signature */
  instantTradeSignature: string;
};

type Props = RequestProps &
  SubmitBuyOfferInstantTradeSignatureRequestParams &
  SubmitBuyOfferInstantTradeSignatureRequestQuery &
  SubmitBuyOfferInstantTradeSignatureRequestBody;

export const submitBuyOfferInstantTradeSignature =
  ({ url }: PeachAPIOptions, helpers: PeachAPIHelpers) =>
  async ({ buyOfferId, instantTradeSignature }: Props) => {
    const finalUrl = `${url}/v069/buyOffer/${buyOfferId}/instantTradeSignature`;

    const response = await helpers.fetchWithAuth(finalUrl, {
      headers: helpers.getPrivateHeaders(url),
      method: "POST",
      body: JSON.stringify({ instantTradeSignature }),
    });

    return parseResponse<
      APISuccess,
      APIError<"UNAUTHORIZED" | "NOT_FOUND">
    >(response);
  };
