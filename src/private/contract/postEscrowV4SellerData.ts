import { EscrowV4SellerData } from "../../@types/offer";
import { APIError } from "../../@types/global";
import { parseResponse } from "../../helpers/parseResponse";
import { PeachAPIHelpers, PeachAPIOptions, RequestProps } from "../../types";

type Props = RequestProps & EscrowV4SellerData & { contractId: string };

/** escrow v4: the seller's phone sends the seller's part of the escrow, once */
export const postEscrowV4SellerData =
  ({ url }: PeachAPIOptions, helpers: PeachAPIHelpers) =>
  async ({ contractId, signal, ...data }: Props) => {
    const response = await helpers.fetchWithAuth(
      `${url}/v1/contract/${contractId}/escrowV4/seller`,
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
      { escrow: string; moveTxId?: string },
      APIError<"FORBIDDEN" | "NOT_FOUND" | "UNAUTHORIZED" | "FORM_INVALID">
    >(response);
  };
