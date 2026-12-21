import { d379 as c0 } from '../descriptors/data/20.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9390 as c1, d9384 as c2, d9391 as c3, d9392 as c4, d9393 as c5, d9394 as c10, d9395 as c12, d9396 as c23, d9397 as c24, d9385 as c39 } from '../descriptors/data/426.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9411 as c6, d9412 as c7, d9413 as c11, d9408 as c19, d9409 as c21, d9410 as c22, d9398 as c25, d9399 as c26, d9400 as c27, d9401 as c28, d9402 as c29, d9403 as c30, d9404 as c34, d9405 as c35, d9406 as c36, d9407 as c37 } from '../descriptors/data/427.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8696 as c8 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c9 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9414 as c13, d9415 as c14, d9416 as c18, d9417 as c20, d9418 as c31, d9419 as c32, d9420 as c33 } from '../descriptors/data/428.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10792 as c15, d10793 as c16, d10794 as c17 } from '../descriptors/data/508.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8618 as c38 } from '../descriptors/data/381.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d379 as d379 } from '../descriptors/data/20.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d379;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateOrderEditRequest"]:c0(),["CreateOrderLineItemRequest"]:c1(),["DimensionsRequest"]:c2(),["GiftCardPurchaseDetailsRequest"]:c3(),["GiftCardPurchaseRecipientRequest"]:c4(),["ImageReferenceRequest"]:c5(),["LineItemFulfillmentOriginRequestModel"]:c6(),["LineItemFulfillmentRequestModel"]:c7(),["MetadataRequest"]:c8(),["MoneyValue"]:c9(),["OrderDraftLineItemInventoryDemandRequest"]:c10(),["OrderDraftLineItemTaxCalculationRequestModel"]:c11(),["OrderDraftLineItemTaxRequestModel"]:c12(),["OrderDraftTaxComponentRequestModel"]:c13(),["OrderDraftTaxJurisdictionRequestModel"]:c14(),["OrderEditRemovalRequest"]:c15(),["RefundCharge"]:c16(),["RefundDestinations"]:c17(),["SharedCodec552"]:c18(),["SharedCodec553"]:c19(),["SharedCodec554"]:c20(),["SharedCodec555"]:c21(),["SharedCodec556"]:c22(),["SharedCodec558"]:c23(),["SharedCodec559"]:c24(),["SharedCodec560"]:c25(),["SharedCodec561"]:c26(),["SharedCodec563"]:c27(),["SharedCodec564"]:c28(),["SharedCodec566"]:c29(),["SharedCodec567"]:c30(),["SharedCodec568"]:c31(),["SharedCodec569"]:c32(),["SharedCodec570"]:c33(),["SharedCodec571"]:c34(),["SharedCodec572"]:c35(),["SharedCodec573"]:c36(),["SubscribedLineRequestModel"]:c37(),["TextModifierRequest"]:c38(),["WeightRequest"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateOrderEditRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
