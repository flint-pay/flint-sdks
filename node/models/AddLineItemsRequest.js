import { d8 as c0 } from '../descriptors/data/0.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9367 as c1, d9361 as c2, d9368 as c3, d9369 as c4, d9370 as c5, d9371 as c10, d9372 as c20, d9373 as c21, d9374 as c22, d9375 as c23, d9362 as c36 } from '../descriptors/data/424.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9387 as c6, d9388 as c7, d9389 as c11, d9390 as c12, d9391 as c13, d9384 as c16, d9385 as c18, d9386 as c19, d9376 as c24, d9377 as c25, d9378 as c26, d9379 as c27, d9380 as c31, d9381 as c32, d9382 as c33, d9383 as c34 } from '../descriptors/data/425.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8673 as c8 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c9 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9392 as c14, d9393 as c15, d9394 as c17, d9395 as c28, d9396 as c29, d9397 as c30 } from '../descriptors/data/426.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8595 as c35 } from '../descriptors/data/379.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8 as d8 } from '../descriptors/data/0.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddLineItemsRequest"]:c0(),["CreateOrderLineItemRequest"]:c1(),["DimensionsRequest"]:c2(),["GiftCardPurchaseDetailsRequest"]:c3(),["GiftCardPurchaseRecipientRequest"]:c4(),["ImageReferenceRequest"]:c5(),["LineItemFulfillmentOriginRequestModel"]:c6(),["LineItemFulfillmentRequestModel"]:c7(),["MetadataRequest"]:c8(),["MoneyValue"]:c9(),["OrderDraftLineItemInventoryDemandRequest"]:c10(),["OrderDraftLineItemTaxCalculationRequestModel"]:c11(),["OrderDraftLineItemTaxRequestModel"]:c12(),["OrderDraftTaxComponentRequestModel"]:c13(),["OrderDraftTaxJurisdictionRequestModel"]:c14(),["SharedCodec552"]:c15(),["SharedCodec553"]:c16(),["SharedCodec554"]:c17(),["SharedCodec555"]:c18(),["SharedCodec556"]:c19(),["SharedCodec558"]:c20(),["SharedCodec559"]:c21(),["SharedCodec560"]:c22(),["SharedCodec561"]:c23(),["SharedCodec563"]:c24(),["SharedCodec564"]:c25(),["SharedCodec566"]:c26(),["SharedCodec567"]:c27(),["SharedCodec568"]:c28(),["SharedCodec569"]:c29(),["SharedCodec570"]:c30(),["SharedCodec571"]:c31(),["SharedCodec572"]:c32(),["SharedCodec573"]:c33(),["SubscribedLineRequestModel"]:c34(),["TextModifierRequest"]:c35(),["WeightRequest"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeAddLineItemsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
