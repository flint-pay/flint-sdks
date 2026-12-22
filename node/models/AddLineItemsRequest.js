import { d8 as c0 } from '../descriptors/data/0.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9367 as c1, d9361 as c2, d9368 as c3, d9369 as c4, d9370 as c5, d9371 as c10, d9372 as c20, d9373 as c21, d9374 as c22, d9375 as c23, d9362 as c36 } from '../descriptors/data/424.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9387 as c6, d9388 as c7, d9389 as c11, d9390 as c12, d9391 as c13, d9384 as c16, d9385 as c18, d9386 as c19, d9376 as c24, d9377 as c25, d9378 as c26, d9379 as c27, d9380 as c31, d9381 as c32, d9382 as c33, d9383 as c34 } from '../descriptors/data/425.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8673 as c8 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c9 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9392 as c14, d9393 as c15, d9394 as c17, d9395 as c28, d9396 as c29, d9397 as c30 } from '../descriptors/data/426.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8595 as c35 } from '../descriptors/data/379.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8 as d8 } from '../descriptors/data/0.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddLineItemsRequest"]:c0(),["CreateOrderLineItemRequest"]:c1(),["DimensionsRequest"]:c2(),["GiftCardPurchaseDetailsRequest"]:c3(),["GiftCardPurchaseRecipientRequest"]:c4(),["ImageReferenceRequest"]:c5(),["LineItemFulfillmentOriginRequestModel"]:c6(),["LineItemFulfillmentRequestModel"]:c7(),["MetadataRequest"]:c8(),["MoneyValue"]:c9(),["OrderDraftLineItemInventoryDemandRequest"]:c10(),["OrderDraftLineItemTaxCalculationRequestModel"]:c11(),["OrderDraftLineItemTaxRequestModel"]:c12(),["OrderDraftTaxComponentRequestModel"]:c13(),["OrderDraftTaxJurisdictionRequestModel"]:c14(),["SharedCodec550"]:c15(),["SharedCodec551"]:c16(),["SharedCodec552"]:c17(),["SharedCodec553"]:c18(),["SharedCodec554"]:c19(),["SharedCodec556"]:c20(),["SharedCodec557"]:c21(),["SharedCodec558"]:c22(),["SharedCodec559"]:c23(),["SharedCodec561"]:c24(),["SharedCodec562"]:c25(),["SharedCodec564"]:c26(),["SharedCodec565"]:c27(),["SharedCodec566"]:c28(),["SharedCodec567"]:c29(),["SharedCodec568"]:c30(),["SharedCodec569"]:c31(),["SharedCodec570"]:c32(),["SharedCodec571"]:c33(),["SubscribedLineRequestModel"]:c34(),["TextModifierRequest"]:c35(),["WeightRequest"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeAddLineItemsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
