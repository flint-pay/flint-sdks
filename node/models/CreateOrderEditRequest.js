import { d369 as c0 } from '../descriptors/data/20.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9318 as c1, d9312 as c2, d9319 as c3, d9320 as c4, d9321 as c5, d9322 as c10, d9323 as c12, d9324 as c23, d9313 as c39 } from '../descriptors/data/422.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9339 as c6, d9340 as c7, d9336 as c19, d9337 as c21, d9338 as c22, d9325 as c24, d9326 as c25, d9327 as c26, d9328 as c27, d9329 as c28, d9330 as c29, d9331 as c30, d9332 as c34, d9333 as c35, d9334 as c36, d9335 as c37 } from '../descriptors/data/423.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8635 as c8 } from '../descriptors/data/383.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8505 as c9 } from '../descriptors/data/374.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9341 as c11, d9342 as c13, d9343 as c14, d9344 as c18, d9345 as c20, d9346 as c31, d9347 as c32, d9348 as c33 } from '../descriptors/data/424.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10715 as c15, d10716 as c16, d10717 as c17 } from '../descriptors/data/503.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8563 as c38 } from '../descriptors/data/378.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d369 as d369 } from '../descriptors/data/20.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d369;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateOrderEditRequest"]:c0(),["CreateOrderLineItemRequest"]:c1(),["DimensionsRequest"]:c2(),["GiftCardPurchaseDetailsRequest"]:c3(),["GiftCardPurchaseRecipientRequest"]:c4(),["ImageReferenceRequest"]:c5(),["LineItemFulfillmentOriginRequestModel"]:c6(),["LineItemFulfillmentRequestModel"]:c7(),["MetadataRequest"]:c8(),["MoneyValue"]:c9(),["OrderDraftLineItemInventoryDemandRequest"]:c10(),["OrderDraftLineItemTaxCalculationRequestModel"]:c11(),["OrderDraftLineItemTaxRequestModel"]:c12(),["OrderDraftTaxComponentRequestModel"]:c13(),["OrderDraftTaxJurisdictionRequestModel"]:c14(),["OrderEditRemovalRequest"]:c15(),["RefundCharge"]:c16(),["RefundDestinations"]:c17(),["SharedCodec525"]:c18(),["SharedCodec526"]:c19(),["SharedCodec527"]:c20(),["SharedCodec528"]:c21(),["SharedCodec529"]:c22(),["SharedCodec531"]:c23(),["SharedCodec532"]:c24(),["SharedCodec533"]:c25(),["SharedCodec534"]:c26(),["SharedCodec536"]:c27(),["SharedCodec537"]:c28(),["SharedCodec539"]:c29(),["SharedCodec540"]:c30(),["SharedCodec541"]:c31(),["SharedCodec542"]:c32(),["SharedCodec543"]:c33(),["SharedCodec544"]:c34(),["SharedCodec545"]:c35(),["SharedCodec546"]:c36(),["SubscribedLineRequestModel"]:c37(),["TextModifierRequest"]:c38(),["WeightRequest"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateOrderEditRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
