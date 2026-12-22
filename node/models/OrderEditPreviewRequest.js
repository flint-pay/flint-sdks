import { d9367 as c0, d9361 as c1, d9368 as c2, d9369 as c3, d9370 as c4, d9371 as c9, d9372 as c23, d9373 as c24, d9374 as c25, d9375 as c26, d9362 as c39 } from '../descriptors/data/424.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9387 as c5, d9388 as c6, d9389 as c10, d9390 as c11, d9391 as c12, d9384 as c19, d9385 as c21, d9386 as c22, d9376 as c27, d9377 as c28, d9378 as c29, d9379 as c30, d9380 as c34, d9381 as c35, d9382 as c36, d9383 as c37 } from '../descriptors/data/425.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8673 as c7 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c8 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9392 as c13, d9393 as c18, d9394 as c20, d9395 as c31, d9396 as c32, d9397 as c33 } from '../descriptors/data/426.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1463 as c14 } from '../descriptors/data/73.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10771 as c15, d10772 as c16, d10773 as c17 } from '../descriptors/data/506.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8595 as c38 } from '../descriptors/data/379.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1463 as d1463 } from '../descriptors/data/73.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1463;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateOrderLineItemRequest"]:c0(),["DimensionsRequest"]:c1(),["GiftCardPurchaseDetailsRequest"]:c2(),["GiftCardPurchaseRecipientRequest"]:c3(),["ImageReferenceRequest"]:c4(),["LineItemFulfillmentOriginRequestModel"]:c5(),["LineItemFulfillmentRequestModel"]:c6(),["MetadataRequest"]:c7(),["MoneyValue"]:c8(),["OrderDraftLineItemInventoryDemandRequest"]:c9(),["OrderDraftLineItemTaxCalculationRequestModel"]:c10(),["OrderDraftLineItemTaxRequestModel"]:c11(),["OrderDraftTaxComponentRequestModel"]:c12(),["OrderDraftTaxJurisdictionRequestModel"]:c13(),["OrderEditPreviewRequest"]:c14(),["OrderEditRemovalRequest"]:c15(),["RefundCharge"]:c16(),["RefundDestinations"]:c17(),["SharedCodec550"]:c18(),["SharedCodec551"]:c19(),["SharedCodec552"]:c20(),["SharedCodec553"]:c21(),["SharedCodec554"]:c22(),["SharedCodec556"]:c23(),["SharedCodec557"]:c24(),["SharedCodec558"]:c25(),["SharedCodec559"]:c26(),["SharedCodec561"]:c27(),["SharedCodec562"]:c28(),["SharedCodec564"]:c29(),["SharedCodec565"]:c30(),["SharedCodec566"]:c31(),["SharedCodec567"]:c32(),["SharedCodec568"]:c33(),["SharedCodec569"]:c34(),["SharedCodec570"]:c35(),["SharedCodec571"]:c36(),["SubscribedLineRequestModel"]:c37(),["TextModifierRequest"]:c38(),["WeightRequest"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderEditPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
