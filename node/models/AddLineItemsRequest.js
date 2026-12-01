import { d8 as c0 } from '../descriptors/data/0.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8985 as c1, d8979 as c2, d8986 as c3, d8987 as c4, d8988 as c5, d8989 as c10, d8990 as c12, d8991 as c20, d8980 as c36 } from '../descriptors/data/406.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9006 as c6, d9007 as c7, d9003 as c16, d9004 as c18, d9005 as c19, d8992 as c21, d8993 as c22, d8994 as c23, d8995 as c24, d8996 as c25, d8997 as c26, d8998 as c27, d8999 as c31, d9000 as c32, d9001 as c33, d9002 as c34 } from '../descriptors/data/407.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8310 as c8 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c9 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9008 as c11, d9009 as c13, d9010 as c14, d9011 as c15, d9012 as c17, d9013 as c28, d9014 as c29, d9015 as c30 } from '../descriptors/data/408.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8238 as c35 } from '../descriptors/data/363.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8 as d8 } from '../descriptors/data/0.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddLineItemsRequest"]:c0(),["CreateOrderLineItemRequest"]:c1(),["DimensionsRequest"]:c2(),["GiftCardPurchaseDetailsRequest"]:c3(),["GiftCardPurchaseRecipientRequest"]:c4(),["ImageReferenceRequest"]:c5(),["LineItemFulfillmentOriginRequestModel"]:c6(),["LineItemFulfillmentRequestModel"]:c7(),["MetadataRequest"]:c8(),["MoneyValue"]:c9(),["OrderDraftLineItemInventoryDemandRequest"]:c10(),["OrderDraftLineItemTaxCalculationRequestModel"]:c11(),["OrderDraftLineItemTaxRequestModel"]:c12(),["OrderDraftTaxComponentRequestModel"]:c13(),["OrderDraftTaxJurisdictionRequestModel"]:c14(),["SharedCodec501"]:c15(),["SharedCodec502"]:c16(),["SharedCodec503"]:c17(),["SharedCodec504"]:c18(),["SharedCodec505"]:c19(),["SharedCodec507"]:c20(),["SharedCodec508"]:c21(),["SharedCodec509"]:c22(),["SharedCodec510"]:c23(),["SharedCodec512"]:c24(),["SharedCodec513"]:c25(),["SharedCodec515"]:c26(),["SharedCodec516"]:c27(),["SharedCodec517"]:c28(),["SharedCodec518"]:c29(),["SharedCodec519"]:c30(),["SharedCodec520"]:c31(),["SharedCodec521"]:c32(),["SharedCodec522"]:c33(),["SubscribedLineRequestModel"]:c34(),["TextModifierRequest"]:c35(),["WeightRequest"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeAddLineItemsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
