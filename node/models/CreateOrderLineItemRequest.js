import { d9367 as c0, d9361 as c1, d9368 as c2, d9369 as c3, d9370 as c4, d9371 as c9, d9372 as c19, d9373 as c20, d9374 as c21, d9375 as c22, d9362 as c35 } from '../descriptors/data/424.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9387 as c5, d9388 as c6, d9389 as c10, d9390 as c11, d9391 as c12, d9384 as c15, d9385 as c17, d9386 as c18, d9376 as c23, d9377 as c24, d9378 as c25, d9379 as c26, d9380 as c30, d9381 as c31, d9382 as c32, d9383 as c33 } from '../descriptors/data/425.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8673 as c7 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c8 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9392 as c13, d9393 as c14, d9394 as c16, d9395 as c27, d9396 as c28, d9397 as c29 } from '../descriptors/data/426.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8595 as c34 } from '../descriptors/data/379.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9367 as d9367 } from '../descriptors/data/424.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9367;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateOrderLineItemRequest"]:c0(),["DimensionsRequest"]:c1(),["GiftCardPurchaseDetailsRequest"]:c2(),["GiftCardPurchaseRecipientRequest"]:c3(),["ImageReferenceRequest"]:c4(),["LineItemFulfillmentOriginRequestModel"]:c5(),["LineItemFulfillmentRequestModel"]:c6(),["MetadataRequest"]:c7(),["MoneyValue"]:c8(),["OrderDraftLineItemInventoryDemandRequest"]:c9(),["OrderDraftLineItemTaxCalculationRequestModel"]:c10(),["OrderDraftLineItemTaxRequestModel"]:c11(),["OrderDraftTaxComponentRequestModel"]:c12(),["OrderDraftTaxJurisdictionRequestModel"]:c13(),["SharedCodec552"]:c14(),["SharedCodec553"]:c15(),["SharedCodec554"]:c16(),["SharedCodec555"]:c17(),["SharedCodec556"]:c18(),["SharedCodec558"]:c19(),["SharedCodec559"]:c20(),["SharedCodec560"]:c21(),["SharedCodec561"]:c22(),["SharedCodec563"]:c23(),["SharedCodec564"]:c24(),["SharedCodec566"]:c25(),["SharedCodec567"]:c26(),["SharedCodec568"]:c27(),["SharedCodec569"]:c28(),["SharedCodec570"]:c29(),["SharedCodec571"]:c30(),["SharedCodec572"]:c31(),["SharedCodec573"]:c32(),["SubscribedLineRequestModel"]:c33(),["TextModifierRequest"]:c34(),["WeightRequest"]:c35()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateOrderLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
