import { APIError } from "../../@types/global";
import { parseResponse } from "../../helpers/parseResponse";
import { PeachAPIHelpers, PeachAPIOptions, RequestProps } from "../../types";

export type PostMobilePendingActionPaymentConfirmedRequestParams = {id:string};
export type PostMobilePendingActionPaymentConfirmedRequestQuery = {};
export type PostMobilePendingActionPaymentConfirmedRequestBody = {
   /** not needed for escrowVersion 3 */
   releaseTransactionSignature?: string;
  batchReleasePsbt?: string;
  /** escrowVersion 4 */
  musigPartialSignature?: string;
};

type Props = RequestProps &
  PostMobilePendingActionPaymentConfirmedRequestParams &
  PostMobilePendingActionPaymentConfirmedRequestQuery &
  PostMobilePendingActionPaymentConfirmedRequestBody;

export const postMobilePendingActionPaymentConfirmed =
  ({ url }: PeachAPIOptions, helpers: PeachAPIHelpers) =>
  async ({id, releaseTransactionSignature, batchReleasePsbt, musigPartialSignature}: Props) => {
    const endpointUrl = `${url}/v069/selfUser/pendingAction/paymentConfirmed/${id}`;

    const response = await helpers.fetchWithAuth(endpointUrl, {
      headers: helpers.getPrivateHeaders(url),
      method: "POST",
      body: JSON.stringify({
          releaseTransactionSignature,
          batchReleasePsbt,
          musigPartialSignature,
        }),

    });

    return parseResponse<
      {success:boolean},
      APIError<"UNAUTHORIZED">
    >(response);
  };
