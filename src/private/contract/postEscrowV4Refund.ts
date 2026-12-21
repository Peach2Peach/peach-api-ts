import { APIError } from "../../@types/global";
import { parseResponse } from "../../helpers/parseResponse";
import { PeachAPIHelpers, PeachAPIOptions, RequestProps } from "../../types";

type Props = RequestProps & {
  contractId: string;
  /** the unsigned refund the seller wrote, hex */
  refundTx: string;
  /** one 64 byte schnorr signature (hex) per input, over the seller leaf hash */
  signatures: string[];
};

export const postEscrowV4Refund =
  ({ url }: PeachAPIOptions, helpers: PeachAPIHelpers) =>
  async ({ contractId, refundTx, signatures, signal }: Props) => {
    const response = await helpers.fetchWithAuth(
      `${url}/v1/contract/${contractId}/escrowV4Refund`,
      {
        headers: helpers.getPrivateHeaders(url),
        method: "POST",
        body: JSON.stringify({ refundTx, signatures }),
        signal,
      },
    );

    return parseResponse<
      { success: boolean; txId: string },
      APIError<"FORBIDDEN" | "NOT_FOUND" | "TRANSACTION_INVALID" | "FORM_INVALID">
    >(response);
  };
