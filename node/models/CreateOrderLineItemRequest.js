import { d9318 as c0, d9312 as c1, d9319 as c2, d9320 as c3, d9321 as c4, d9322 as c9, d9323 as c11, d9324 as c19, d9313 as c35 } from '../descriptors/data/422.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9339 as c5, d9340 as c6, d9336 as c15, d9337 as c17, d9338 as c18, d9325 as c20, d9326 as c21, d9327 as c22, d9328 as c23, d9329 as c24, d9330 as c25, d9331 as c26, d9332 as c30, d9333 as c31, d9334 as c32, d9335 as c33 } from '../descriptors/data/423.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8635 as c7 } from '../descriptors/data/383.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8505 as c8 } from '../descriptors/data/374.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9341 as c10, d9342 as c12, d9343 as c13, d9344 as c14, d9345 as c16, d9346 as c27, d9347 as c28, d9348 as c29 } from '../descriptors/data/424.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8563 as c34 } from '../descriptors/data/378.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9318 as d9318 } from '../descriptors/data/422.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9318;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateOrderLineItemRequest"]:c0(),["DimensionsRequest"]:c1(),["GiftCardPurchaseDetailsRequest"]:c2(),["GiftCardPurchaseRecipientRequest"]:c3(),["ImageReferenceRequest"]:c4(),["LineItemFulfillmentOriginRequestModel"]:c5(),["LineItemFulfillmentRequestModel"]:c6(),["MetadataRequest"]:c7(),["MoneyValue"]:c8(),["OrderDraftLineItemInventoryDemandRequest"]:c9(),["OrderDraftLineItemTaxCalculationRequestModel"]:c10(),["OrderDraftLineItemTaxRequestModel"]:c11(),["OrderDraftTaxComponentRequestModel"]:c12(),["OrderDraftTaxJurisdictionRequestModel"]:c13(),["SharedCodec525"]:c14(),["SharedCodec526"]:c15(),["SharedCodec527"]:c16(),["SharedCodec528"]:c17(),["SharedCodec529"]:c18(),["SharedCodec531"]:c19(),["SharedCodec532"]:c20(),["SharedCodec533"]:c21(),["SharedCodec534"]:c22(),["SharedCodec536"]:c23(),["SharedCodec537"]:c24(),["SharedCodec539"]:c25(),["SharedCodec540"]:c26(),["SharedCodec541"]:c27(),["SharedCodec542"]:c28(),["SharedCodec543"]:c29(),["SharedCodec544"]:c30(),["SharedCodec545"]:c31(),["SharedCodec546"]:c32(),["SubscribedLineRequestModel"]:c33(),["TextModifierRequest"]:c34(),["WeightRequest"]:c35()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateOrderLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
