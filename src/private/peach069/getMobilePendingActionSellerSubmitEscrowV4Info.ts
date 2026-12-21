import { APIError } from "../../@types/global";
import { MobilePendingActionContract } from "../../@types/mobilePendingAction";
import { parseResponse } from "../../helpers/parseResponse";
import { PeachAPIHelpers, PeachAPIOptions, RequestProps } from "../../types";

type Props = RequestProps & { id: string };

/** escrow v4: the desktop app asked us to send the seller's escrow data */
export const getMobilePendingActionSellerSubmitEscrowV4Info =
  ({ url }: PeachAPIOptions, helpers: PeachAPIHelpers) =>
  async ({ id }: Props) => {
    const response = await helpers.fetchWithAuth(
      `${url}/v069/selfUser/pendingAction/sellerSubmitEscrowV4Info/${id}`,
      { headers: helpers.getPrivateHeaders(url), method: "GET" },
    );

    return parseResponse<
      MobilePendingActionContract,
      APIError<"UNAUTHORIZED" | "NOT_FOUND">
    >(response);
  };
