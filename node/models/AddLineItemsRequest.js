import { d8 as c0 } from '../descriptors/data/0.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9384 as c1, d9378 as c2, d9385 as c3, d9386 as c4, d9387 as c5, d9388 as c10, d9389 as c12, d9390 as c20, d9391 as c21, d9379 as c36 } from '../descriptors/data/425.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9405 as c6, d9406 as c7, d9407 as c11, d9402 as c16, d9403 as c18, d9404 as c19, d9392 as c22, d9393 as c23, d9394 as c24, d9395 as c25, d9396 as c26, d9397 as c27, d9398 as c31, d9399 as c32, d9400 as c33, d9401 as c34 } from '../descriptors/data/426.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8690 as c8 } from '../descriptors/data/386.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c9 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9408 as c13, d9409 as c14, d9410 as c15, d9411 as c17, d9412 as c28, d9413 as c29, d9414 as c30 } from '../descriptors/data/427.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8612 as c35 } from '../descriptors/data/380.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8 as d8 } from '../descriptors/data/0.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddLineItemsRequest"]:c0(),["CreateOrderLineItemRequest"]:c1(),["DimensionsRequest"]:c2(),["GiftCardPurchaseDetailsRequest"]:c3(),["GiftCardPurchaseRecipientRequest"]:c4(),["ImageReferenceRequest"]:c5(),["LineItemFulfillmentOriginRequestModel"]:c6(),["LineItemFulfillmentRequestModel"]:c7(),["MetadataRequest"]:c8(),["MoneyValue"]:c9(),["OrderDraftLineItemInventoryDemandRequest"]:c10(),["OrderDraftLineItemTaxCalculationRequestModel"]:c11(),["OrderDraftLineItemTaxRequestModel"]:c12(),["OrderDraftTaxComponentRequestModel"]:c13(),["OrderDraftTaxJurisdictionRequestModel"]:c14(),["SharedCodec552"]:c15(),["SharedCodec553"]:c16(),["SharedCodec554"]:c17(),["SharedCodec555"]:c18(),["SharedCodec556"]:c19(),["SharedCodec558"]:c20(),["SharedCodec559"]:c21(),["SharedCodec560"]:c22(),["SharedCodec561"]:c23(),["SharedCodec563"]:c24(),["SharedCodec564"]:c25(),["SharedCodec566"]:c26(),["SharedCodec567"]:c27(),["SharedCodec568"]:c28(),["SharedCodec569"]:c29(),["SharedCodec570"]:c30(),["SharedCodec571"]:c31(),["SharedCodec572"]:c32(),["SharedCodec573"]:c33(),["SubscribedLineRequestModel"]:c34(),["TextModifierRequest"]:c35(),["WeightRequest"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeAddLineItemsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
