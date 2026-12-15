import { d8 as c0 } from '../descriptors/data/0.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9353 as c1, d9347 as c2, d9354 as c3, d9355 as c4, d9356 as c5, d9357 as c10, d9358 as c12, d9359 as c20, d9360 as c21, d9348 as c36 } from '../descriptors/data/424.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9374 as c6, d9375 as c7, d9376 as c11, d9371 as c16, d9372 as c18, d9373 as c19, d9361 as c22, d9362 as c23, d9363 as c24, d9364 as c25, d9365 as c26, d9366 as c27, d9367 as c31, d9368 as c32, d9369 as c33, d9370 as c34 } from '../descriptors/data/425.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8660 as c8 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c9 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9377 as c13, d9378 as c14, d9379 as c15, d9380 as c17, d9381 as c28, d9382 as c29, d9383 as c30 } from '../descriptors/data/426.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8588 as c35 } from '../descriptors/data/379.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8 as d8 } from '../descriptors/data/0.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddLineItemsRequest"]:c0(),["CreateOrderLineItemRequest"]:c1(),["DimensionsRequest"]:c2(),["GiftCardPurchaseDetailsRequest"]:c3(),["GiftCardPurchaseRecipientRequest"]:c4(),["ImageReferenceRequest"]:c5(),["LineItemFulfillmentOriginRequestModel"]:c6(),["LineItemFulfillmentRequestModel"]:c7(),["MetadataRequest"]:c8(),["MoneyValue"]:c9(),["OrderDraftLineItemInventoryDemandRequest"]:c10(),["OrderDraftLineItemTaxCalculationRequestModel"]:c11(),["OrderDraftLineItemTaxRequestModel"]:c12(),["OrderDraftTaxComponentRequestModel"]:c13(),["OrderDraftTaxJurisdictionRequestModel"]:c14(),["SharedCodec534"]:c15(),["SharedCodec535"]:c16(),["SharedCodec536"]:c17(),["SharedCodec537"]:c18(),["SharedCodec538"]:c19(),["SharedCodec540"]:c20(),["SharedCodec541"]:c21(),["SharedCodec542"]:c22(),["SharedCodec543"]:c23(),["SharedCodec545"]:c24(),["SharedCodec546"]:c25(),["SharedCodec548"]:c26(),["SharedCodec549"]:c27(),["SharedCodec550"]:c28(),["SharedCodec551"]:c29(),["SharedCodec552"]:c30(),["SharedCodec553"]:c31(),["SharedCodec554"]:c32(),["SharedCodec555"]:c33(),["SubscribedLineRequestModel"]:c34(),["TextModifierRequest"]:c35(),["WeightRequest"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeAddLineItemsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
