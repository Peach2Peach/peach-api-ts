import { PeachAPIHelpers, PeachAPIOptions } from "../../types";
import { acknowledgeDispute } from "./acknowledgeDispute";
import { acknowledgeDisputeOutcome } from "./acknowledgeDisputeOutcome";
import { cancelContract } from "./cancelContract";
import { confirmContractCancelation } from "./confirmContractCancelation";
import { confirmPaymentBuyer } from "./confirmPaymentBuyer";
import { confirmPaymentSeller } from "./confirmPaymentSeller";
import { extendPaymentTimer } from "./extendPaymentTimer";
import { getChat } from "./getChat";
import { getContract } from "./getContract";
import { getContractSignedReleasePSBT } from "./getContractSignedReleasePSBT";
import { getContractSummaries } from "./getContractSummaries";
import { getBuyerOnlyEscrowRefundPsbt } from "./getBuyerOnlyEscrowRefundPsbt";
import { postBuyerOnlyEscrowRefund } from "./postBuyerOnlyEscrowRefund";
import { postEscrowV4DisputeRelease } from "./postEscrowV4DisputeRelease";
import { postEscrowV4Refund } from "./postEscrowV4Refund";
import { postEscrowV4SellerData } from "./postEscrowV4SellerData";
import { postChat } from "./postChat";
import { raiseDispute } from "./raiseDispute";
import { rateUser } from "./rateUser";
import { rejectContractCancelation } from "./rejectContractCancelation";
import { setMessageRead } from "./setMessageRead";

export const privateContractAPI = (
  options: PeachAPIOptions,
  helpers: PeachAPIHelpers,
) => ({
  acknowledgeDispute: acknowledgeDispute(options, helpers),
  acknowledgeDisputeOutcome: acknowledgeDisputeOutcome(options, helpers),
  cancelContract: cancelContract(options, helpers),
  confirmContractCancelation: confirmContractCancelation(options, helpers),
  confirmPaymentBuyer: confirmPaymentBuyer(options, helpers),
  confirmPaymentSeller: confirmPaymentSeller(options, helpers),
  extendPaymentTimer: extendPaymentTimer(options, helpers),
  getChat: getChat(options, helpers),
  getContract: getContract(options, helpers),
  getContractSignedReleasePSBT: getContractSignedReleasePSBT(options, helpers),
  getContractSummaries: getContractSummaries(options, helpers),
  getBuyerOnlyEscrowRefundPsbt: getBuyerOnlyEscrowRefundPsbt(options, helpers),
  postBuyerOnlyEscrowRefund: postBuyerOnlyEscrowRefund(options, helpers),
  postEscrowV4DisputeRelease: postEscrowV4DisputeRelease(options, helpers),
  postEscrowV4Refund: postEscrowV4Refund(options, helpers),
  postEscrowV4SellerData: postEscrowV4SellerData(options, helpers),
  postChat: postChat(options, helpers),
  raiseDispute: raiseDispute(options, helpers),
  rateUser: rateUser(options, helpers),
  rejectContractCancelation: rejectContractCancelation(options, helpers),
  setMessageRead: setMessageRead(options, helpers),
});
