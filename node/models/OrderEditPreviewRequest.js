import { d8995 as c0, d8989 as c1, d8996 as c2, d8997 as c3, d8998 as c4, d8999 as c9, d9000 as c11, d9001 as c23, d8990 as c39 } from '../descriptors/data/407.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9016 as c5, d9017 as c6, d9013 as c19, d9014 as c21, d9015 as c22, d9002 as c24, d9003 as c25, d9004 as c26, d9005 as c27, d9006 as c28, d9007 as c29, d9008 as c30, d9009 as c34, d9010 as c35, d9011 as c36, d9012 as c37 } from '../descriptors/data/408.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8315 as c7 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c8 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9018 as c10, d9019 as c12, d9020 as c13, d9021 as c18, d9022 as c20, d9023 as c31, d9024 as c32, d9025 as c33 } from '../descriptors/data/409.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1374 as c14 } from '../descriptors/data/69.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10278 as c15, d10279 as c16, d10280 as c17 } from '../descriptors/data/481.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8243 as c38 } from '../descriptors/data/363.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1374 as d1374 } from '../descriptors/data/69.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1374;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateOrderLineItemRequest"]:c0(),["DimensionsRequest"]:c1(),["GiftCardPurchaseDetailsRequest"]:c2(),["GiftCardPurchaseRecipientRequest"]:c3(),["ImageReferenceRequest"]:c4(),["LineItemFulfillmentOriginRequestModel"]:c5(),["LineItemFulfillmentRequestModel"]:c6(),["MetadataRequest"]:c7(),["MoneyValue"]:c8(),["OrderDraftLineItemInventoryDemandRequest"]:c9(),["OrderDraftLineItemTaxCalculationRequestModel"]:c10(),["OrderDraftLineItemTaxRequestModel"]:c11(),["OrderDraftTaxComponentRequestModel"]:c12(),["OrderDraftTaxJurisdictionRequestModel"]:c13(),["OrderEditPreviewRequest"]:c14(),["OrderEditRemovalRequest"]:c15(),["RefundCharge"]:c16(),["RefundDestinations"]:c17(),["SharedCodec502"]:c18(),["SharedCodec503"]:c19(),["SharedCodec504"]:c20(),["SharedCodec505"]:c21(),["SharedCodec506"]:c22(),["SharedCodec508"]:c23(),["SharedCodec509"]:c24(),["SharedCodec510"]:c25(),["SharedCodec511"]:c26(),["SharedCodec513"]:c27(),["SharedCodec514"]:c28(),["SharedCodec516"]:c29(),["SharedCodec517"]:c30(),["SharedCodec518"]:c31(),["SharedCodec519"]:c32(),["SharedCodec520"]:c33(),["SharedCodec521"]:c34(),["SharedCodec522"]:c35(),["SharedCodec523"]:c36(),["SubscribedLineRequestModel"]:c37(),["TextModifierRequest"]:c38(),["WeightRequest"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderEditPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
