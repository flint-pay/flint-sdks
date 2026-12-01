import { d8995 as c0, d8989 as c1, d8996 as c2, d8997 as c3, d8998 as c4, d8999 as c9, d9000 as c11, d9001 as c19, d8990 as c35 } from '../descriptors/data/407.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9016 as c5, d9017 as c6, d9013 as c15, d9014 as c17, d9015 as c18, d9002 as c20, d9003 as c21, d9004 as c22, d9005 as c23, d9006 as c24, d9007 as c25, d9008 as c26, d9009 as c30, d9010 as c31, d9011 as c32, d9012 as c33 } from '../descriptors/data/408.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8315 as c7 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c8 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9018 as c10, d9019 as c12, d9020 as c13, d9021 as c14, d9022 as c16, d9023 as c27, d9024 as c28, d9025 as c29 } from '../descriptors/data/409.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8243 as c34 } from '../descriptors/data/363.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8995 as d8995 } from '../descriptors/data/407.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8995;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateOrderLineItemRequest"]:c0(),["DimensionsRequest"]:c1(),["GiftCardPurchaseDetailsRequest"]:c2(),["GiftCardPurchaseRecipientRequest"]:c3(),["ImageReferenceRequest"]:c4(),["LineItemFulfillmentOriginRequestModel"]:c5(),["LineItemFulfillmentRequestModel"]:c6(),["MetadataRequest"]:c7(),["MoneyValue"]:c8(),["OrderDraftLineItemInventoryDemandRequest"]:c9(),["OrderDraftLineItemTaxCalculationRequestModel"]:c10(),["OrderDraftLineItemTaxRequestModel"]:c11(),["OrderDraftTaxComponentRequestModel"]:c12(),["OrderDraftTaxJurisdictionRequestModel"]:c13(),["SharedCodec502"]:c14(),["SharedCodec503"]:c15(),["SharedCodec504"]:c16(),["SharedCodec505"]:c17(),["SharedCodec506"]:c18(),["SharedCodec508"]:c19(),["SharedCodec509"]:c20(),["SharedCodec510"]:c21(),["SharedCodec511"]:c22(),["SharedCodec513"]:c23(),["SharedCodec514"]:c24(),["SharedCodec516"]:c25(),["SharedCodec517"]:c26(),["SharedCodec518"]:c27(),["SharedCodec519"]:c28(),["SharedCodec520"]:c29(),["SharedCodec521"]:c30(),["SharedCodec522"]:c31(),["SharedCodec523"]:c32(),["SubscribedLineRequestModel"]:c33(),["TextModifierRequest"]:c34(),["WeightRequest"]:c35()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateOrderLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
