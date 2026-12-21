import { d9411 as c0, d9412 as c1, d9408 as c21, d9409 as c23, d9410 as c24 } from '../descriptors/data/427.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8696 as c2, d8697 as c6 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c3 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10805 as c4 } from '../descriptors/data/509.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10814 as c5 } from '../descriptors/data/510.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8816 as c7 } from '../descriptors/data/394.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10859 as c8, d10860 as c9, d10861 as c10, d10862 as c11, d10863 as c12, d10864 as c13, d10865 as c14, d10866 as c15, d10867 as c16, d10868 as c17, d10869 as c19 } from '../descriptors/data/512.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10696 as c18 } from '../descriptors/data/503.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9416 as c20, d9417 as c22 } from '../descriptors/data/428.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10915 as c25, d10916 as c26, d10917 as c27 } from '../descriptors/data/514.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8618 as c28 } from '../descriptors/data/381.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8380 as c29 } from '../descriptors/data/355.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8380 as d8380 } from '../descriptors/data/355.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8380;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LineItemFulfillmentOriginRequestModel"]:c0(),["LineItemFulfillmentRequestModel"]:c1(),["MetadataRequest"]:c2(),["MoneyValue"]:c3(),["OrderCalculatedLineItemTaxRequest"]:c4(),["OrderLineItemModifierRequestModel"]:c5(),["SharedCodec3359"]:c6(),["SharedCodec3362"]:c7(),["SharedCodec3403"]:c8(),["SharedCodec3404"]:c9(),["SharedCodec3405"]:c10(),["SharedCodec3406"]:c11(),["SharedCodec3407"]:c12(),["SharedCodec3408"]:c13(),["SharedCodec3409"]:c14(),["SharedCodec3410"]:c15(),["SharedCodec3411"]:c16(),["SharedCodec3412"]:c17(),["SharedCodec3413"]:c18(),["SharedCodec3414"]:c19(),["SharedCodec552"]:c20(),["SharedCodec553"]:c21(),["SharedCodec554"]:c22(),["SharedCodec555"]:c23(),["SharedCodec556"]:c24(),["TaxCalculationRequestRequest"]:c25(),["TaxComponentRequestRequest"]:c26(),["TaxJurisdictionRequest"]:c27(),["TextModifierRequest"]:c28(),["UpdateLineItemRequest"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
