import { APIError } from "../../@types/global";
import { parseResponse } from "../../helpers/parseResponse";
import { PeachAPIHelpers, PeachAPIOptions, RequestProps } from "../../types";

type Props = RequestProps & {
  contractId: string;
  /** the unsigned release the buyer wrote, hex */
  releaseTx: string;
  /** one 64 byte schnorr signature (hex) per input, over the buyer leaf hash */
  signatures: string[];
};

export const postEscrowV4DisputeRelease =
  ({ url }: PeachAPIOptions, helpers: PeachAPIHelpers) =>
  async ({ contractId, releaseTx, signatures, signal }: Props) => {
    const response = await helpers.fetchWithAuth(
      `${url}/v1/contract/${contractId}/escrowV4DisputeRelease`,
      {
        headers: helpers.getPrivateHeaders(url),
        method: "POST",
        body: JSON.stringify({ releaseTx, signatures }),
        signal,
      },
    );

    return parseResponse<
      { success: boolean; txId: string },
      APIError<"FORBIDDEN" | "NOT_FOUND" | "TRANSACTION_INVALID" | "FORM_INVALID">
    >(response);
  };
