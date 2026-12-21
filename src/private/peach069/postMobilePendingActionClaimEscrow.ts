import { APIError } from "../../@types/global";
import { parseResponse } from "../../helpers/parseResponse";
import { PeachAPIHelpers, PeachAPIOptions, RequestProps } from "../../types";

type Props = RequestProps & {
  id: string;
  /** the unsigned buyer leaf spend, hex */
  releaseTx: string;
  /** one 64 byte schnorr signature (hex) per input, over the buyer leaf hash */
  signatures: string[];
};

export const postMobilePendingActionClaimEscrow =
  ({ url }: PeachAPIOptions, helpers: PeachAPIHelpers) =>
  async ({ id, releaseTx, signatures }: Props) => {
    const response = await helpers.fetchWithAuth(
      `${url}/v069/selfUser/pendingAction/claimEscrow/${id}`,
      {
        headers: helpers.getPrivateHeaders(url),
        method: "POST",
        body: JSON.stringify({ releaseTx, signatures }),
      },
    );

    return parseResponse<
      { success: boolean; txId: string },
      APIError<"UNAUTHORIZED" | "FORBIDDEN" | "NOT_FOUND" | "FORM_INVALID">
    >(response);
  };
