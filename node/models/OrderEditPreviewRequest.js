import { d9353 as c0, d9347 as c1, d9354 as c2, d9355 as c3, d9356 as c4, d9357 as c9, d9358 as c11, d9359 as c23, d9360 as c24, d9348 as c39 } from '../descriptors/data/424.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9374 as c5, d9375 as c6, d9376 as c10, d9371 as c19, d9372 as c21, d9373 as c22, d9361 as c25, d9362 as c26, d9363 as c27, d9364 as c28, d9365 as c29, d9366 as c30, d9367 as c34, d9368 as c35, d9369 as c36, d9370 as c37 } from '../descriptors/data/425.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8660 as c7 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c8 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9377 as c12, d9378 as c13, d9379 as c18, d9380 as c20, d9381 as c31, d9382 as c32, d9383 as c33 } from '../descriptors/data/426.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1458 as c14 } from '../descriptors/data/73.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10753 as c15, d10754 as c16, d10755 as c17 } from '../descriptors/data/506.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8588 as c38 } from '../descriptors/data/379.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1458 as d1458 } from '../descriptors/data/73.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1458;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateOrderLineItemRequest"]:c0(),["DimensionsRequest"]:c1(),["GiftCardPurchaseDetailsRequest"]:c2(),["GiftCardPurchaseRecipientRequest"]:c3(),["ImageReferenceRequest"]:c4(),["LineItemFulfillmentOriginRequestModel"]:c5(),["LineItemFulfillmentRequestModel"]:c6(),["MetadataRequest"]:c7(),["MoneyValue"]:c8(),["OrderDraftLineItemInventoryDemandRequest"]:c9(),["OrderDraftLineItemTaxCalculationRequestModel"]:c10(),["OrderDraftLineItemTaxRequestModel"]:c11(),["OrderDraftTaxComponentRequestModel"]:c12(),["OrderDraftTaxJurisdictionRequestModel"]:c13(),["OrderEditPreviewRequest"]:c14(),["OrderEditRemovalRequest"]:c15(),["RefundCharge"]:c16(),["RefundDestinations"]:c17(),["SharedCodec534"]:c18(),["SharedCodec535"]:c19(),["SharedCodec536"]:c20(),["SharedCodec537"]:c21(),["SharedCodec538"]:c22(),["SharedCodec540"]:c23(),["SharedCodec541"]:c24(),["SharedCodec542"]:c25(),["SharedCodec543"]:c26(),["SharedCodec545"]:c27(),["SharedCodec546"]:c28(),["SharedCodec548"]:c29(),["SharedCodec549"]:c30(),["SharedCodec550"]:c31(),["SharedCodec551"]:c32(),["SharedCodec552"]:c33(),["SharedCodec553"]:c34(),["SharedCodec554"]:c35(),["SharedCodec555"]:c36(),["SubscribedLineRequestModel"]:c37(),["TextModifierRequest"]:c38(),["WeightRequest"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderEditPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
