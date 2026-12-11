import { d9318 as c0, d9312 as c1, d9319 as c2, d9320 as c3, d9321 as c4, d9322 as c9, d9323 as c11, d9324 as c23, d9313 as c39 } from '../descriptors/data/422.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9339 as c5, d9340 as c6, d9336 as c19, d9337 as c21, d9338 as c22, d9325 as c24, d9326 as c25, d9327 as c26, d9328 as c27, d9329 as c28, d9330 as c29, d9331 as c30, d9332 as c34, d9333 as c35, d9334 as c36, d9335 as c37 } from '../descriptors/data/423.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8635 as c7 } from '../descriptors/data/383.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8505 as c8 } from '../descriptors/data/374.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9341 as c10, d9342 as c12, d9343 as c13, d9344 as c18, d9345 as c20, d9346 as c31, d9347 as c32, d9348 as c33 } from '../descriptors/data/424.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d1456 as c14 } from '../descriptors/data/73.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10715 as c15, d10716 as c16, d10717 as c17 } from '../descriptors/data/503.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8563 as c38 } from '../descriptors/data/378.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d1456 as d1456 } from '../descriptors/data/73.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1456;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateOrderLineItemRequest"]:c0(),["DimensionsRequest"]:c1(),["GiftCardPurchaseDetailsRequest"]:c2(),["GiftCardPurchaseRecipientRequest"]:c3(),["ImageReferenceRequest"]:c4(),["LineItemFulfillmentOriginRequestModel"]:c5(),["LineItemFulfillmentRequestModel"]:c6(),["MetadataRequest"]:c7(),["MoneyValue"]:c8(),["OrderDraftLineItemInventoryDemandRequest"]:c9(),["OrderDraftLineItemTaxCalculationRequestModel"]:c10(),["OrderDraftLineItemTaxRequestModel"]:c11(),["OrderDraftTaxComponentRequestModel"]:c12(),["OrderDraftTaxJurisdictionRequestModel"]:c13(),["OrderEditPreviewRequest"]:c14(),["OrderEditRemovalRequest"]:c15(),["RefundCharge"]:c16(),["RefundDestinations"]:c17(),["SharedCodec525"]:c18(),["SharedCodec526"]:c19(),["SharedCodec527"]:c20(),["SharedCodec528"]:c21(),["SharedCodec529"]:c22(),["SharedCodec531"]:c23(),["SharedCodec532"]:c24(),["SharedCodec533"]:c25(),["SharedCodec534"]:c26(),["SharedCodec536"]:c27(),["SharedCodec537"]:c28(),["SharedCodec539"]:c29(),["SharedCodec540"]:c30(),["SharedCodec541"]:c31(),["SharedCodec542"]:c32(),["SharedCodec543"]:c33(),["SharedCodec544"]:c34(),["SharedCodec545"]:c35(),["SharedCodec546"]:c36(),["SubscribedLineRequestModel"]:c37(),["TextModifierRequest"]:c38(),["WeightRequest"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderEditPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
