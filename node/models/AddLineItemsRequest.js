import { d8 as c0 } from '../descriptors/data/0.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8995 as c1, d8989 as c2, d8996 as c3, d8997 as c4, d8998 as c5, d8999 as c10, d9000 as c12, d9001 as c20, d8990 as c36 } from '../descriptors/data/407.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9016 as c6, d9017 as c7, d9013 as c16, d9014 as c18, d9015 as c19, d9002 as c21, d9003 as c22, d9004 as c23, d9005 as c24, d9006 as c25, d9007 as c26, d9008 as c27, d9009 as c31, d9010 as c32, d9011 as c33, d9012 as c34 } from '../descriptors/data/408.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8315 as c8 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c9 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9018 as c11, d9019 as c13, d9020 as c14, d9021 as c15, d9022 as c17, d9023 as c28, d9024 as c29, d9025 as c30 } from '../descriptors/data/409.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8243 as c35 } from '../descriptors/data/363.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8 as d8 } from '../descriptors/data/0.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddLineItemsRequest"]:c0(),["CreateOrderLineItemRequest"]:c1(),["DimensionsRequest"]:c2(),["GiftCardPurchaseDetailsRequest"]:c3(),["GiftCardPurchaseRecipientRequest"]:c4(),["ImageReferenceRequest"]:c5(),["LineItemFulfillmentOriginRequestModel"]:c6(),["LineItemFulfillmentRequestModel"]:c7(),["MetadataRequest"]:c8(),["MoneyValue"]:c9(),["OrderDraftLineItemInventoryDemandRequest"]:c10(),["OrderDraftLineItemTaxCalculationRequestModel"]:c11(),["OrderDraftLineItemTaxRequestModel"]:c12(),["OrderDraftTaxComponentRequestModel"]:c13(),["OrderDraftTaxJurisdictionRequestModel"]:c14(),["SharedCodec502"]:c15(),["SharedCodec503"]:c16(),["SharedCodec504"]:c17(),["SharedCodec505"]:c18(),["SharedCodec506"]:c19(),["SharedCodec508"]:c20(),["SharedCodec509"]:c21(),["SharedCodec510"]:c22(),["SharedCodec511"]:c23(),["SharedCodec513"]:c24(),["SharedCodec514"]:c25(),["SharedCodec516"]:c26(),["SharedCodec517"]:c27(),["SharedCodec518"]:c28(),["SharedCodec519"]:c29(),["SharedCodec520"]:c30(),["SharedCodec521"]:c31(),["SharedCodec522"]:c32(),["SharedCodec523"]:c33(),["SubscribedLineRequestModel"]:c34(),["TextModifierRequest"]:c35(),["WeightRequest"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeAddLineItemsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
