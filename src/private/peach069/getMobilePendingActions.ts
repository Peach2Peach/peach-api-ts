import { APIError } from "../../@types/global";
import { MobilePendingActionContract, MobilePendingActionFundEscrow, MobilePendingActionFundMultipleEscrow, MobilePendingActionRefund, MobilePendingActionSubmitBuyOfferProof } from "../../@types/mobilePendingAction";
import { parseResponse } from "../../helpers/parseResponse";
import { PeachAPIHelpers, PeachAPIOptions, RequestProps } from "../../types";

export type GetMobilePendingActionsRequestParams = {};
export type GetMobilePendingActionsRequestQuery = {};
export type GetMobilePendingActionsRequestBody = {};

type Props = RequestProps &
  GetMobilePendingActionsRequestParams &
  GetMobilePendingActionsRequestQuery &
  GetMobilePendingActionsRequestBody;

export const getMobilePendingActions =
  ({ url }: PeachAPIOptions, helpers: PeachAPIHelpers) =>
  async ({}: Props) => {
    const endpointUrl = `${url}/v069/selfUser/pendingAction`;

    const response = await helpers.fetchWithAuth(endpointUrl, {
      headers: helpers.getPrivateHeaders(url),
      method: "GET",
    });

    return parseResponse<
      {
        refundPendingActions: MobilePendingActionRefund[];
        paymentMadePendingActions: MobilePendingActionContract[];
        paymentConfirmedPendingActions: MobilePendingActionContract[];
        fundEscrowPendingActions: MobilePendingActionFundEscrow[];
        fundMultipleEscrowPendingActions: MobilePendingActionFundMultipleEscrow[];
        fundEscrowContractPendingActions: MobilePendingActionContract[];
        refundEscrowContractPendingActions: MobilePendingActionContract[];
        submitBuyOfferProofPendingActions: MobilePendingActionSubmitBuyOfferProof[];
        /** escrow v4: the buyer claims after winning the dispute */
        claimEscrowPendingActions?: MobilePendingActionContract[];
        /** escrow v4: the seller sends the escrow data from the phone */
        sellerSubmitEscrowV4InfoPendingActions?: MobilePendingActionContract[];
      },
      APIError<"UNAUTHORIZED">
    >(response);
  };
