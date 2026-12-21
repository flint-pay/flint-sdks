import { d9382 as c0, d9376 as c1, d9383 as c2, d9384 as c3, d9385 as c4, d9386 as c9, d9387 as c11, d9388 as c23, d9389 as c24, d9377 as c39 } from '../descriptors/data/425.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9403 as c5, d9404 as c6, d9405 as c10, d9400 as c19, d9401 as c21, d9402 as c22, d9390 as c25, d9391 as c26, d9392 as c27, d9393 as c28, d9394 as c29, d9395 as c30, d9396 as c34, d9397 as c35, d9398 as c36, d9399 as c37 } from '../descriptors/data/426.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8688 as c7 } from '../descriptors/data/386.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c8 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9406 as c12, d9407 as c13, d9408 as c18, d9409 as c20, d9410 as c31, d9411 as c32, d9412 as c33 } from '../descriptors/data/427.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1467 as c14 } from '../descriptors/data/73.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10785 as c15, d10786 as c16, d10787 as c17 } from '../descriptors/data/507.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8610 as c38 } from '../descriptors/data/380.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1467 as d1467 } from '../descriptors/data/73.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1467;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateOrderLineItemRequest"]:c0(),["DimensionsRequest"]:c1(),["GiftCardPurchaseDetailsRequest"]:c2(),["GiftCardPurchaseRecipientRequest"]:c3(),["ImageReferenceRequest"]:c4(),["LineItemFulfillmentOriginRequestModel"]:c5(),["LineItemFulfillmentRequestModel"]:c6(),["MetadataRequest"]:c7(),["MoneyValue"]:c8(),["OrderDraftLineItemInventoryDemandRequest"]:c9(),["OrderDraftLineItemTaxCalculationRequestModel"]:c10(),["OrderDraftLineItemTaxRequestModel"]:c11(),["OrderDraftTaxComponentRequestModel"]:c12(),["OrderDraftTaxJurisdictionRequestModel"]:c13(),["OrderEditPreviewRequest"]:c14(),["OrderEditRemovalRequest"]:c15(),["RefundCharge"]:c16(),["RefundDestinations"]:c17(),["SharedCodec552"]:c18(),["SharedCodec553"]:c19(),["SharedCodec554"]:c20(),["SharedCodec555"]:c21(),["SharedCodec556"]:c22(),["SharedCodec558"]:c23(),["SharedCodec559"]:c24(),["SharedCodec560"]:c25(),["SharedCodec561"]:c26(),["SharedCodec563"]:c27(),["SharedCodec564"]:c28(),["SharedCodec566"]:c29(),["SharedCodec567"]:c30(),["SharedCodec568"]:c31(),["SharedCodec569"]:c32(),["SharedCodec570"]:c33(),["SharedCodec571"]:c34(),["SharedCodec572"]:c35(),["SharedCodec573"]:c36(),["SubscribedLineRequestModel"]:c37(),["TextModifierRequest"]:c38(),["WeightRequest"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderEditPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
