import { PeachAPIHelpers, PeachAPIOptions } from "../../types";
import { acceptBuyOfferTradeRequestReceivedByIds } from "./acceptBuyOfferTradeRequestReceivedByIds";
import { acceptSellOfferTradeRequestReceivedByIds } from "./acceptSellOfferTradeRequestReceivedByIds";
import { canPerformInstantTradeWithBuyOfferById } from "./canPerformInstantTradeWithBuyOfferById";
import { canPerformInstantTradeWithSellOfferById } from "./canPerformInstantTradeWithSellOfferById";
import { createBuyOffer } from "./createBuyOffer";
import { getMobilePendingActionSubmitBuyOfferProof } from "./getMobilePendingActionSubmitBuyOfferProof";
import { postMobilePendingActionSubmitBuyOfferProof } from "./postMobilePendingActionSubmitBuyOfferProof";
import { submitBuyOfferPublicKey } from "./submitBuyOfferPublicKey";
import { deleteBuyOfferById } from "./deleteBuyOfferById";
import { getBlockedUsers } from "./getBlockedUsers";
import { getBuyOfferById } from "./getBuyOfferById";
import { getBuyOffers } from "./getBuyOffers";
import { getBuyOfferTradeRequestPerformedById } from "./getBuyOfferTradeRequestPerformedById";
import { getBuyOfferTradeRequestReceivedByIds } from "./getBuyOfferTradeRequestReceivedByIds";
import { getBuyOfferTradeRequestsReceivedById } from "./getBuyOfferTradeRequestsReceivedById";
import { getChatMessagesOfPerformedBuyOfferTradeRequest } from "./getChatMessagesOfPerformedBuyOfferTradeRequest";
import { getChatMessagesOfPerformedSellOfferTradeRequest } from "./getChatMessagesOfPerformedSellOfferTradeRequest";
import { getChatMessagesOfReceivedBuyOfferTradeRequest } from "./getChatMessagesOfReceivedBuyOfferTradeRequest";
import { getChatMessagesOfReceivedSellOfferTradeRequest } from "./getChatMessagesOfReceivedSellOfferTradeRequest";
import { getMobilePendingActionFundContractEscrow } from "./getMobilePendingActionFundContractEscrow";
import { getMobilePendingActionFundEscrow } from "./getMobilePendingActionFundEscrow";
import { getMobilePendingActionFundMultipleEscrow } from "./getMobilePendingActionFundMultipleEscrow";
import { getMobilePendingActionPaymentConfirmed } from "./getMobilePendingActionPaymentConfirmed";
import { getMobilePendingActionPaymentMade } from "./getMobilePendingActionPaymentMade";
import { getMobilePendingActionRefund } from "./getMobilePendingActionRefund";
import { getMobilePendingActionRefundContractEscrow } from "./getMobilePendingActionRefundContractEscrow";
import { getMobilePendingActionClaimEscrow } from "./getMobilePendingActionClaimEscrow";
import { postMobilePendingActionClaimEscrow } from "./postMobilePendingActionClaimEscrow";
import { getMobilePendingActionSellerSubmitEscrowV4Info } from "./getMobilePendingActionSellerSubmitEscrowV4Info";
import { postMobilePendingActionSellerSubmitEscrowV4Info } from "./postMobilePendingActionSellerSubmitEscrowV4Info";
import { getMobilePendingActions } from "./getMobilePendingActions";
import { getSelfUser69 } from "./getSelfUser69";
import { getSellOfferById } from "./getSellOfferById";
import { getSellOffers } from "./getSellOffers";
import { getSellOfferTradeRequestPerformedById } from "./getSellOfferTradeRequestPerformedById";
import { getSellOfferTradeRequestReceivedByIds } from "./getSellOfferTradeRequestReceivedByIds";
import { getSellOfferTradeRequestsReceivedById } from "./getSellOfferTradeRequestsReceivedById";
import { getUserOpenOffersByUserId } from "./getUserOpenOffersByUserId";
import { hasBuyOfferTurnedToMyContract } from "./hasBuyOfferTurnedToMyContract";
import { hasSellOfferTurnedToMyContract } from "./hasSellOfferTurnedToMyContract";
import { patchBuyOfferPremiumById } from "./patchBuyOfferPremiumById";
import { performBuyOfferTradeRequest } from "./performBuyOfferTradeRequest";
import { performInstantTradeWithBuyOfferById } from "./performInstantTradeWithBuyOfferById";
import { performInstantTradeWithSellOfferById } from "./performInstantTradeWithSellOfferById";
import { performSellOfferTradeRequest } from "./performSellOfferTradeRequest";
import { postMobilePendingActionFundContractEscrow } from "./postMobilePendingActionFundContractEscrow";
import { postMobilePendingActionFundEscrow } from "./postMobilePendingActionFundEscrow";
import { postMobilePendingActionFundMultipleEscrow } from "./postMobilePendingActionFundMultipleEscrow";
import { postMobilePendingActionPaymentConfirmed } from "./postMobilePendingActionPaymentConfirmed";
import { postMobilePendingActionPaymentMade } from "./postMobilePendingActionPaymentMade";
import { postMobilePendingActionRefund } from "./postMobilePendingActionRefund";
import { postMobilePendingActionRefundContractEscrow } from "./postMobilePendingActionRefundContractEscrow";
import { rejectBuyOfferTradeRequestReceivedByIds } from "./rejectBuyOfferTradeRequestReceivedByIds";
import { rejectSellOfferTradeRequestReceivedByIds } from "./rejectSellOfferTradeRequestByIds";
import { submitSellOfferInstantTradeSignature } from "./submitSellOfferInstantTradeSignature";
import { submitBuyOfferInstantTradeSignature } from "./submitBuyOfferInstantTradeSignature";
import { submitSellOfferOldOfferIdSignature } from "./submitSellOfferOldOfferIdSignature";
import { removePerformedBuyOfferTradeRequest } from "./removePerformedBuyOfferTradeRequest";
import { removePerformedSellOfferTradeRequest } from "./removePerformedSellOfferTradeRequest";
import { sendChatMessagesOfPerformedBuyOfferTradeRequest } from "./sendChatMessagesOfPerformedBuyOfferTradeRequest";
import { sendChatMessagesOfPerformedSellOfferTradeRequest } from "./sendChatMessagesOfPerformedSellOfferTradeRequest";
import { sendChatMessagesOfReceivedBuyOfferTradeRequest } from "./sendChatMessagesOfReceivedBuyOfferTradeRequest";
import { sendChatMessagesOfReceivedSellOfferTradeRequest } from "./sendChatMessagesOfReceivedSellOfferTradeRequest";
import { setEncryptedCustomPayoutAddressOnSelfUser69 } from "./setEncryptedCustomPayoutAddressOnSelfUser69";
import { setEncryptedCustomRefundAddressOnSelfUser69 } from "./setEncryptedCustomRefundAddressOnSelfUser69";
import { setEncryptedPaymentDataOnSelfUser69 } from "./setEncryptedPaymentDataOnSelfUser69";
import { setFilterOfferAlertsOnSelfUser69 } from "./setFilterOfferAlertsOnSelfUser69";
import { setLastAddressIndexUsedOnSelfUser69 } from "./setLastAddressIndexUsedOnSelfUser69";
import { submitDesktopConnectionData } from "./submitDesktopConnectionData";

export const peach069API = (
  options: PeachAPIOptions,
  helpers: PeachAPIHelpers,
) => ({
  createBuyOffer: createBuyOffer(options, helpers),
  submitBuyOfferPublicKey: submitBuyOfferPublicKey(options, helpers),
  getBuyOffers: getBuyOffers(options, helpers),
  getBuyOfferById: getBuyOfferById(options, helpers),
  patchBuyOfferPremiumById: patchBuyOfferPremiumById(options, helpers),
  deleteBuyOfferById: deleteBuyOfferById(options, helpers),
  getBuyOfferTradeRequestPerformedById: getBuyOfferTradeRequestPerformedById(
    options,
    helpers,
  ),
  performBuyOfferTradeRequest: performBuyOfferTradeRequest(options, helpers),
  removePerformedBuyOfferTradeRequest: removePerformedBuyOfferTradeRequest(
    options,
    helpers,
  ),
  getBuyOfferTradeRequestsReceivedById: getBuyOfferTradeRequestsReceivedById(
    options,
    helpers,
  ),
  getBuyOfferTradeRequestReceivedByIds: getBuyOfferTradeRequestReceivedByIds(
    options,
    helpers,
  ),
  getSellOfferTradeRequestReceivedByIds: getSellOfferTradeRequestReceivedByIds(
    options,
    helpers,
  ),
  rejectBuyOfferTradeRequestReceivedByIds:
    rejectBuyOfferTradeRequestReceivedByIds(options, helpers),
  acceptBuyOfferTradeRequestReceivedByIds:
    acceptBuyOfferTradeRequestReceivedByIds(options, helpers),
  getSellOffers: getSellOffers(options, helpers),
  getSellOfferById: getSellOfferById(options, helpers),
  getSellOfferTradeRequestPerformedById: getSellOfferTradeRequestPerformedById(
    options,
    helpers,
  ),
  removePerformedSellOfferTradeRequest: removePerformedSellOfferTradeRequest(
    options,
    helpers,
  ),
  getSellOfferTradeRequestsReceivedById: getSellOfferTradeRequestsReceivedById(
    options,
    helpers,
  ),
  rejectSellOfferTradeRequestReceivedByIds:
    rejectSellOfferTradeRequestReceivedByIds(options, helpers),
  acceptSellOfferTradeRequestReceivedByIds:
    acceptSellOfferTradeRequestReceivedByIds(options, helpers),
  performSellOfferTradeRequest: performSellOfferTradeRequest(options, helpers),
  submitSellOfferInstantTradeSignature: submitSellOfferInstantTradeSignature(
    options,
    helpers,
  ),
  submitBuyOfferInstantTradeSignature: submitBuyOfferInstantTradeSignature(
    options,
    helpers,
  ),
  submitSellOfferOldOfferIdSignature: submitSellOfferOldOfferIdSignature(
    options,
    helpers,
  ),
  getChatMessagesOfPerformedBuyOfferTradeRequest:
    getChatMessagesOfPerformedBuyOfferTradeRequest(options, helpers),
  sendChatMessagesOfPerformedBuyOfferTradeRequest:
    sendChatMessagesOfPerformedBuyOfferTradeRequest(options, helpers),
  sendChatMessagesOfPerformedSellOfferTradeRequest:
    sendChatMessagesOfPerformedSellOfferTradeRequest(options, helpers),
  getChatMessagesOfReceivedBuyOfferTradeRequest:
    getChatMessagesOfReceivedBuyOfferTradeRequest(options, helpers),
  sendChatMessagesOfReceivedBuyOfferTradeRequest:
    sendChatMessagesOfReceivedBuyOfferTradeRequest(options, helpers),
  sendChatMessagesOfReceivedSellOfferTradeRequest:
    sendChatMessagesOfReceivedSellOfferTradeRequest(options, helpers),
  getChatMessagesOfReceivedSellOfferTradeRequest:
    getChatMessagesOfReceivedSellOfferTradeRequest(options, helpers),
  getChatMessagesOfPerformedSellOfferTradeRequest:
    getChatMessagesOfPerformedSellOfferTradeRequest(options, helpers),
  canPerformInstantTradeWithSellOfferById:
    canPerformInstantTradeWithSellOfferById(options, helpers),
  performInstantTradeWithSellOfferById: performInstantTradeWithSellOfferById(
    options,
    helpers,
  ),
  canPerformInstantTradeWithBuyOfferById:
    canPerformInstantTradeWithBuyOfferById(options, helpers),
  performInstantTradeWithBuyOfferById: performInstantTradeWithBuyOfferById(
    options,
    helpers,
  ),

  hasBuyOfferTurnedToMyContract: hasBuyOfferTurnedToMyContract(
    options,
    helpers,
  ),
  hasSellOfferTurnedToMyContract: hasSellOfferTurnedToMyContract(
    options,
    helpers,
  ),
  getSelfUser69: getSelfUser69(options, helpers),
  getUserOpenOffersByUserId: getUserOpenOffersByUserId(options, helpers),
  setFilterOfferAlertsOnSelfUser69: setFilterOfferAlertsOnSelfUser69(
    options,
    helpers,
  ),
  setLastAddressUsedIndexOnSelfUser69:setLastAddressIndexUsedOnSelfUser69(
    options,
    helpers,
  ),
  setEncryptedPaymentDataOnSelfUser69:setEncryptedPaymentDataOnSelfUser69(
    options,
    helpers,
  ),
  setEncryptedCustomRefundAddressOnSelfUser69:setEncryptedCustomRefundAddressOnSelfUser69(
    options,
    helpers,
  ),
  setEncryptedCustomPayoutAddressOnSelfUser69:setEncryptedCustomPayoutAddressOnSelfUser69(
    options,
    helpers,
  ),
  submitDesktopConnectionData:submitDesktopConnectionData(
    options,
    helpers,
  ),
  getBlockedUsers:getBlockedUsers(
    options,
    helpers,
  ),
  getMobilePendingActions:getMobilePendingActions(
    options,
    helpers,
  ),
  getMobilePendingActionPaymentMade:getMobilePendingActionPaymentMade(
    options,
    helpers,
  ),
  postMobilePendingActionPaymentMade:postMobilePendingActionPaymentMade(
    options,
    helpers,
  ),
    getMobilePendingActionPaymentConfirmed:getMobilePendingActionPaymentConfirmed(
    options,
    helpers,
  ),
  postMobilePendingActionPaymentConfirmed:postMobilePendingActionPaymentConfirmed(
    options,
    helpers,
  ),
  getMobilePendingActionRefund:getMobilePendingActionRefund(
    options,
    helpers,
  ),
  postMobilePendingActionRefund:postMobilePendingActionRefund(
    options,
    helpers,
  ),
  getMobilePendingActionFundEscrow:getMobilePendingActionFundEscrow(
    options,
    helpers,
  ),
  postMobilePendingActionFundEscrow:postMobilePendingActionFundEscrow(
    options,
    helpers,
  ),
  getMobilePendingActionFundMultipleEscrow:getMobilePendingActionFundMultipleEscrow(
    options,
    helpers,
  ),
  postMobilePendingActionFundMultipleEscrow:postMobilePendingActionFundMultipleEscrow(
    options,
    helpers,
  ),
  getMobilePendingActionFundContractEscrow:getMobilePendingActionFundContractEscrow(
    options,
    helpers,
  ),
  postMobilePendingActionFundContractEscrow:postMobilePendingActionFundContractEscrow(
    options,
    helpers,
  ),
  getMobilePendingActionRefundContractEscrow:getMobilePendingActionRefundContractEscrow(
    options,
    helpers,
  ),
  postMobilePendingActionRefundContractEscrow:postMobilePendingActionRefundContractEscrow(
    options,
    helpers,
  ),
  getMobilePendingActionClaimEscrow: getMobilePendingActionClaimEscrow(
    options,
    helpers,
  ),
  postMobilePendingActionClaimEscrow: postMobilePendingActionClaimEscrow(
    options,
    helpers,
  ),
  getMobilePendingActionSellerSubmitEscrowV4Info:
    getMobilePendingActionSellerSubmitEscrowV4Info(options, helpers),
  postMobilePendingActionSellerSubmitEscrowV4Info:
    postMobilePendingActionSellerSubmitEscrowV4Info(options, helpers),
  getMobilePendingActionSubmitBuyOfferProof:
    getMobilePendingActionSubmitBuyOfferProof(options, helpers),
  postMobilePendingActionSubmitBuyOfferProof:
    postMobilePendingActionSubmitBuyOfferProof(options, helpers),
});
