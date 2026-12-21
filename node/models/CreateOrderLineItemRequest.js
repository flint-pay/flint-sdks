import { d9382 as c0, d9376 as c1, d9383 as c2, d9384 as c3, d9385 as c4, d9386 as c9, d9387 as c11, d9388 as c19, d9389 as c20, d9377 as c35 } from '../descriptors/data/425.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9403 as c5, d9404 as c6, d9405 as c10, d9400 as c15, d9401 as c17, d9402 as c18, d9390 as c21, d9391 as c22, d9392 as c23, d9393 as c24, d9394 as c25, d9395 as c26, d9396 as c30, d9397 as c31, d9398 as c32, d9399 as c33 } from '../descriptors/data/426.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8688 as c7 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c8 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9406 as c12, d9407 as c13, d9408 as c14, d9409 as c16, d9410 as c27, d9411 as c28, d9412 as c29 } from '../descriptors/data/427.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8610 as c34 } from '../descriptors/data/380.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9382 as d9382 } from '../descriptors/data/425.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9382;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateOrderLineItemRequest"]:c0(),["DimensionsRequest"]:c1(),["GiftCardPurchaseDetailsRequest"]:c2(),["GiftCardPurchaseRecipientRequest"]:c3(),["ImageReferenceRequest"]:c4(),["LineItemFulfillmentOriginRequestModel"]:c5(),["LineItemFulfillmentRequestModel"]:c6(),["MetadataRequest"]:c7(),["MoneyValue"]:c8(),["OrderDraftLineItemInventoryDemandRequest"]:c9(),["OrderDraftLineItemTaxCalculationRequestModel"]:c10(),["OrderDraftLineItemTaxRequestModel"]:c11(),["OrderDraftTaxComponentRequestModel"]:c12(),["OrderDraftTaxJurisdictionRequestModel"]:c13(),["SharedCodec552"]:c14(),["SharedCodec553"]:c15(),["SharedCodec554"]:c16(),["SharedCodec555"]:c17(),["SharedCodec556"]:c18(),["SharedCodec558"]:c19(),["SharedCodec559"]:c20(),["SharedCodec560"]:c21(),["SharedCodec561"]:c22(),["SharedCodec563"]:c23(),["SharedCodec564"]:c24(),["SharedCodec566"]:c25(),["SharedCodec567"]:c26(),["SharedCodec568"]:c27(),["SharedCodec569"]:c28(),["SharedCodec570"]:c29(),["SharedCodec571"]:c30(),["SharedCodec572"]:c31(),["SharedCodec573"]:c32(),["SubscribedLineRequestModel"]:c33(),["TextModifierRequest"]:c34(),["WeightRequest"]:c35()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateOrderLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
