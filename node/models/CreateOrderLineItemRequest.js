import { d8985 as c0, d8979 as c1, d8986 as c2, d8987 as c3, d8988 as c4, d8989 as c9, d8990 as c11, d8991 as c19, d8980 as c35 } from '../descriptors/data/406.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9006 as c5, d9007 as c6, d9003 as c15, d9004 as c17, d9005 as c18, d8992 as c20, d8993 as c21, d8994 as c22, d8995 as c23, d8996 as c24, d8997 as c25, d8998 as c26, d8999 as c30, d9000 as c31, d9001 as c32, d9002 as c33 } from '../descriptors/data/407.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8310 as c7 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c8 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9008 as c10, d9009 as c12, d9010 as c13, d9011 as c14, d9012 as c16, d9013 as c27, d9014 as c28, d9015 as c29 } from '../descriptors/data/408.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8238 as c34 } from '../descriptors/data/363.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8985 as d8985 } from '../descriptors/data/406.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8985;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateOrderLineItemRequest"]:c0(),["DimensionsRequest"]:c1(),["GiftCardPurchaseDetailsRequest"]:c2(),["GiftCardPurchaseRecipientRequest"]:c3(),["ImageReferenceRequest"]:c4(),["LineItemFulfillmentOriginRequestModel"]:c5(),["LineItemFulfillmentRequestModel"]:c6(),["MetadataRequest"]:c7(),["MoneyValue"]:c8(),["OrderDraftLineItemInventoryDemandRequest"]:c9(),["OrderDraftLineItemTaxCalculationRequestModel"]:c10(),["OrderDraftLineItemTaxRequestModel"]:c11(),["OrderDraftTaxComponentRequestModel"]:c12(),["OrderDraftTaxJurisdictionRequestModel"]:c13(),["SharedCodec501"]:c14(),["SharedCodec502"]:c15(),["SharedCodec503"]:c16(),["SharedCodec504"]:c17(),["SharedCodec505"]:c18(),["SharedCodec507"]:c19(),["SharedCodec508"]:c20(),["SharedCodec509"]:c21(),["SharedCodec510"]:c22(),["SharedCodec512"]:c23(),["SharedCodec513"]:c24(),["SharedCodec515"]:c25(),["SharedCodec516"]:c26(),["SharedCodec517"]:c27(),["SharedCodec518"]:c28(),["SharedCodec519"]:c29(),["SharedCodec520"]:c30(),["SharedCodec521"]:c31(),["SharedCodec522"]:c32(),["SubscribedLineRequestModel"]:c33(),["TextModifierRequest"]:c34(),["WeightRequest"]:c35()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateOrderLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
