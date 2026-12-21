import { EscrowV4SellerData } from "../../@types/offer";
import { APIError } from "../../@types/global";
import { parseResponse } from "../../helpers/parseResponse";
import { PeachAPIHelpers, PeachAPIOptions, RequestProps } from "../../types";

type Props = RequestProps & EscrowV4SellerData & { id: string };

export const postMobilePendingActionSellerSubmitEscrowV4Info =
  ({ url }: PeachAPIOptions, helpers: PeachAPIHelpers) =>
  async ({ id, signal, ...data }: Props) => {
    const response = await helpers.fetchWithAuth(
      `${url}/v069/selfUser/pendingAction/sellerSubmitEscrowV4Info/${id}`,
      {
        headers: helpers.getPrivateHeaders(url),
        method: "POST",
        body: JSON.stringify({
          sellerPublicKey: data.sellerPublicKey,
          sellerLeafPublicKey: data.sellerLeafPublicKey,
          escrowSecretEncrypted: data.escrowSecretEncrypted,
          escrowSecretSignature: data.escrowSecretSignature,
          musigPublicNonce: data.musigPublicNonce,
          musigSecretNonceSealed: data.musigSecretNonceSealed,
          returnAddress: data.returnAddress,
          releaseFeeRate: data.releaseFeeRate,
          sellerDataSignature: data.sellerDataSignature,
          moveTx: data.moveTx,
        }),
        signal,
      },
    );

    return parseResponse<
      { success: boolean; escrow: string; moveTxId?: string },
      APIError<"UNAUTHORIZED" | "FORBIDDEN" | "NOT_FOUND" | "FORM_INVALID">
    >(response);
  };
