import { d8976 as c0, d8970 as c1, d8977 as c2, d8978 as c3, d8979 as c4, d8980 as c9, d8981 as c11, d8982 as c23, d8971 as c39 } from '../descriptors/data/406.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8997 as c5, d8998 as c6, d8994 as c19, d8995 as c21, d8996 as c22, d8983 as c24, d8984 as c25, d8985 as c26, d8986 as c27, d8987 as c28, d8988 as c29, d8989 as c30, d8990 as c34, d8991 as c35, d8992 as c36, d8993 as c37 } from '../descriptors/data/407.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8301 as c7 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c8 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8999 as c10, d9000 as c12, d9001 as c13, d9002 as c18, d9003 as c20, d9004 as c31, d9005 as c32, d9006 as c33 } from '../descriptors/data/408.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d1373 as c14 } from '../descriptors/data/69.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10259 as c15, d10260 as c16, d10261 as c17 } from '../descriptors/data/480.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8229 as c38 } from '../descriptors/data/363.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d1373 as d1373 } from '../descriptors/data/69.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1373;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateOrderLineItemRequest"]:c0(),["DimensionsRequest"]:c1(),["GiftCardPurchaseDetailsRequest"]:c2(),["GiftCardPurchaseRecipientRequest"]:c3(),["ImageReferenceRequest"]:c4(),["LineItemFulfillmentOriginRequestModel"]:c5(),["LineItemFulfillmentRequestModel"]:c6(),["MetadataRequest"]:c7(),["MoneyValue"]:c8(),["OrderDraftLineItemInventoryDemandRequest"]:c9(),["OrderDraftLineItemTaxCalculationRequestModel"]:c10(),["OrderDraftLineItemTaxRequestModel"]:c11(),["OrderDraftTaxComponentRequestModel"]:c12(),["OrderDraftTaxJurisdictionRequestModel"]:c13(),["OrderEditPreviewRequest"]:c14(),["OrderEditRemovalRequest"]:c15(),["RefundCharge"]:c16(),["RefundDestinations"]:c17(),["SharedCodec501"]:c18(),["SharedCodec502"]:c19(),["SharedCodec503"]:c20(),["SharedCodec504"]:c21(),["SharedCodec505"]:c22(),["SharedCodec507"]:c23(),["SharedCodec508"]:c24(),["SharedCodec509"]:c25(),["SharedCodec510"]:c26(),["SharedCodec512"]:c27(),["SharedCodec513"]:c28(),["SharedCodec515"]:c29(),["SharedCodec516"]:c30(),["SharedCodec517"]:c31(),["SharedCodec518"]:c32(),["SharedCodec519"]:c33(),["SharedCodec520"]:c34(),["SharedCodec521"]:c35(),["SharedCodec522"]:c36(),["SubscribedLineRequestModel"]:c37(),["TextModifierRequest"]:c38(),["WeightRequest"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderEditPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
