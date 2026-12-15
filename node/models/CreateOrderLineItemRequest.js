import { d9353 as c0, d9347 as c1, d9354 as c2, d9355 as c3, d9356 as c4, d9357 as c9, d9358 as c11, d9359 as c19, d9360 as c20, d9348 as c35 } from '../descriptors/data/424.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9374 as c5, d9375 as c6, d9376 as c10, d9371 as c15, d9372 as c17, d9373 as c18, d9361 as c21, d9362 as c22, d9363 as c23, d9364 as c24, d9365 as c25, d9366 as c26, d9367 as c30, d9368 as c31, d9369 as c32, d9370 as c33 } from '../descriptors/data/425.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8660 as c7 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c8 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9377 as c12, d9378 as c13, d9379 as c14, d9380 as c16, d9381 as c27, d9382 as c28, d9383 as c29 } from '../descriptors/data/426.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8588 as c34 } from '../descriptors/data/379.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9353 as d9353 } from '../descriptors/data/424.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9353;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateOrderLineItemRequest"]:c0(),["DimensionsRequest"]:c1(),["GiftCardPurchaseDetailsRequest"]:c2(),["GiftCardPurchaseRecipientRequest"]:c3(),["ImageReferenceRequest"]:c4(),["LineItemFulfillmentOriginRequestModel"]:c5(),["LineItemFulfillmentRequestModel"]:c6(),["MetadataRequest"]:c7(),["MoneyValue"]:c8(),["OrderDraftLineItemInventoryDemandRequest"]:c9(),["OrderDraftLineItemTaxCalculationRequestModel"]:c10(),["OrderDraftLineItemTaxRequestModel"]:c11(),["OrderDraftTaxComponentRequestModel"]:c12(),["OrderDraftTaxJurisdictionRequestModel"]:c13(),["SharedCodec534"]:c14(),["SharedCodec535"]:c15(),["SharedCodec536"]:c16(),["SharedCodec537"]:c17(),["SharedCodec538"]:c18(),["SharedCodec540"]:c19(),["SharedCodec541"]:c20(),["SharedCodec542"]:c21(),["SharedCodec543"]:c22(),["SharedCodec545"]:c23(),["SharedCodec546"]:c24(),["SharedCodec548"]:c25(),["SharedCodec549"]:c26(),["SharedCodec550"]:c27(),["SharedCodec551"]:c28(),["SharedCodec552"]:c29(),["SharedCodec553"]:c30(),["SharedCodec554"]:c31(),["SharedCodec555"]:c32(),["SubscribedLineRequestModel"]:c33(),["TextModifierRequest"]:c34(),["WeightRequest"]:c35()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateOrderLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
