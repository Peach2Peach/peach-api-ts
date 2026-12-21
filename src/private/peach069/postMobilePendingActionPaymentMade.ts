import { APIError } from "../../@types/global";
import { parseResponse } from "../../helpers/parseResponse";
import { PeachAPIHelpers, PeachAPIOptions, RequestProps } from "../../types";

export type PostMobilePendingActionPaymentMadeRequestParams = {id:string};
export type PostMobilePendingActionPaymentMadeRequestQuery = {};
export type PostMobilePendingActionPaymentMadeRequestBody = {
    releaseAddress?: string;
  releaseAddressMessageSignature?: string;
  peachUserSignature?: string;
  buyerOnlyEscrowReleaseTx?: string;
  escrowV4ReleaseTx?: string;
  musigPublicNonce?: string;
  musigPartialSignature?: string;
  /** escrowVersion 4: the buyer's Peach ID signature binding the release
   * address to this contract */
  releaseAddressContractSignature?: string;
};

type Props = RequestProps &
  PostMobilePendingActionPaymentMadeRequestParams &
  PostMobilePendingActionPaymentMadeRequestQuery &
  PostMobilePendingActionPaymentMadeRequestBody;

/** on escrow v4 trades the server requires it: it tells an updated app from an
 * older one, which signs a buyer release message that is no longer accepted */
const PAYMENT_MADE_ACTION_VERSION = 2;

export const postMobilePendingActionPaymentMade =
  ({ url }: PeachAPIOptions, helpers: PeachAPIHelpers) =>
  async ({id, releaseAddress, releaseAddressMessageSignature, peachUserSignature, buyerOnlyEscrowReleaseTx, escrowV4ReleaseTx, musigPublicNonce, musigPartialSignature, releaseAddressContractSignature}: Props) => {
    const endpointUrl = `${url}/v069/selfUser/pendingAction/paymentMade/${id}`;

    const response = await helpers.fetchWithAuth(endpointUrl, {
      headers: helpers.getPrivateHeaders(url),
      method: "POST",
      body: JSON.stringify({
          version: PAYMENT_MADE_ACTION_VERSION,
          releaseAddress,
          releaseAddressMessageSignature,
          peachUserSignature,
          buyerOnlyEscrowReleaseTx,
          escrowV4ReleaseTx,
          musigPublicNonce,
          musigPartialSignature,
          releaseAddressContractSignature,
        }),

    });

    return parseResponse<
      {success:boolean},
      APIError<"UNAUTHORIZED">
    >(response);
  };
