import { d8 as c0 } from '../descriptors/data/0.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9318 as c1, d9312 as c2, d9319 as c3, d9320 as c4, d9321 as c5, d9322 as c10, d9323 as c12, d9324 as c20, d9313 as c36 } from '../descriptors/data/422.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9339 as c6, d9340 as c7, d9336 as c16, d9337 as c18, d9338 as c19, d9325 as c21, d9326 as c22, d9327 as c23, d9328 as c24, d9329 as c25, d9330 as c26, d9331 as c27, d9332 as c31, d9333 as c32, d9334 as c33, d9335 as c34 } from '../descriptors/data/423.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8635 as c8 } from '../descriptors/data/383.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8505 as c9 } from '../descriptors/data/374.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9341 as c11, d9342 as c13, d9343 as c14, d9344 as c15, d9345 as c17, d9346 as c28, d9347 as c29, d9348 as c30 } from '../descriptors/data/424.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8563 as c35 } from '../descriptors/data/378.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8 as d8 } from '../descriptors/data/0.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddLineItemsRequest"]:c0(),["CreateOrderLineItemRequest"]:c1(),["DimensionsRequest"]:c2(),["GiftCardPurchaseDetailsRequest"]:c3(),["GiftCardPurchaseRecipientRequest"]:c4(),["ImageReferenceRequest"]:c5(),["LineItemFulfillmentOriginRequestModel"]:c6(),["LineItemFulfillmentRequestModel"]:c7(),["MetadataRequest"]:c8(),["MoneyValue"]:c9(),["OrderDraftLineItemInventoryDemandRequest"]:c10(),["OrderDraftLineItemTaxCalculationRequestModel"]:c11(),["OrderDraftLineItemTaxRequestModel"]:c12(),["OrderDraftTaxComponentRequestModel"]:c13(),["OrderDraftTaxJurisdictionRequestModel"]:c14(),["SharedCodec525"]:c15(),["SharedCodec526"]:c16(),["SharedCodec527"]:c17(),["SharedCodec528"]:c18(),["SharedCodec529"]:c19(),["SharedCodec531"]:c20(),["SharedCodec532"]:c21(),["SharedCodec533"]:c22(),["SharedCodec534"]:c23(),["SharedCodec536"]:c24(),["SharedCodec537"]:c25(),["SharedCodec539"]:c26(),["SharedCodec540"]:c27(),["SharedCodec541"]:c28(),["SharedCodec542"]:c29(),["SharedCodec543"]:c30(),["SharedCodec544"]:c31(),["SharedCodec545"]:c32(),["SharedCodec546"]:c33(),["SubscribedLineRequestModel"]:c34(),["TextModifierRequest"]:c35(),["WeightRequest"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeAddLineItemsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
