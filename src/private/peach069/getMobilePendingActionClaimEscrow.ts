import { APIError } from "../../@types/global";
import { MobilePendingActionContract } from "../../@types/mobilePendingAction";
import { parseResponse } from "../../helpers/parseResponse";
import { PeachAPIHelpers, PeachAPIOptions, RequestProps } from "../../types";

type Props = RequestProps & { id: string };

/** escrow v4: the desktop app asked us to claim the escrow of a won dispute */
export const getMobilePendingActionClaimEscrow =
  ({ url }: PeachAPIOptions, helpers: PeachAPIHelpers) =>
  async ({ id }: Props) => {
    const response = await helpers.fetchWithAuth(
      `${url}/v069/selfUser/pendingAction/claimEscrow/${id}`,
      { headers: helpers.getPrivateHeaders(url), method: "GET" },
    );

    return parseResponse<
      MobilePendingActionContract,
      APIError<"UNAUTHORIZED" | "NOT_FOUND">
    >(response);
  };
