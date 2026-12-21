import { d8 as c0 } from '../descriptors/data/0.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9390 as c1, d9384 as c2, d9391 as c3, d9392 as c4, d9393 as c5, d9394 as c10, d9395 as c12, d9396 as c20, d9397 as c21, d9385 as c36 } from '../descriptors/data/426.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9411 as c6, d9412 as c7, d9413 as c11, d9408 as c16, d9409 as c18, d9410 as c19, d9398 as c22, d9399 as c23, d9400 as c24, d9401 as c25, d9402 as c26, d9403 as c27, d9404 as c31, d9405 as c32, d9406 as c33, d9407 as c34 } from '../descriptors/data/427.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8696 as c8 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c9 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9414 as c13, d9415 as c14, d9416 as c15, d9417 as c17, d9418 as c28, d9419 as c29, d9420 as c30 } from '../descriptors/data/428.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8618 as c35 } from '../descriptors/data/381.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8 as d8 } from '../descriptors/data/0.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddLineItemsRequest"]:c0(),["CreateOrderLineItemRequest"]:c1(),["DimensionsRequest"]:c2(),["GiftCardPurchaseDetailsRequest"]:c3(),["GiftCardPurchaseRecipientRequest"]:c4(),["ImageReferenceRequest"]:c5(),["LineItemFulfillmentOriginRequestModel"]:c6(),["LineItemFulfillmentRequestModel"]:c7(),["MetadataRequest"]:c8(),["MoneyValue"]:c9(),["OrderDraftLineItemInventoryDemandRequest"]:c10(),["OrderDraftLineItemTaxCalculationRequestModel"]:c11(),["OrderDraftLineItemTaxRequestModel"]:c12(),["OrderDraftTaxComponentRequestModel"]:c13(),["OrderDraftTaxJurisdictionRequestModel"]:c14(),["SharedCodec552"]:c15(),["SharedCodec553"]:c16(),["SharedCodec554"]:c17(),["SharedCodec555"]:c18(),["SharedCodec556"]:c19(),["SharedCodec558"]:c20(),["SharedCodec559"]:c21(),["SharedCodec560"]:c22(),["SharedCodec561"]:c23(),["SharedCodec563"]:c24(),["SharedCodec564"]:c25(),["SharedCodec566"]:c26(),["SharedCodec567"]:c27(),["SharedCodec568"]:c28(),["SharedCodec569"]:c29(),["SharedCodec570"]:c30(),["SharedCodec571"]:c31(),["SharedCodec572"]:c32(),["SharedCodec573"]:c33(),["SubscribedLineRequestModel"]:c34(),["TextModifierRequest"]:c35(),["WeightRequest"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeAddLineItemsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
