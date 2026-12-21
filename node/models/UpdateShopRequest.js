import { d11167 as c0 } from '../descriptors/data/532.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8940 as c1 } from '../descriptors/data/401.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8701 as c2, d8702 as c3, d8691 as c7 } from '../descriptors/data/386.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c4 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11832 as c5, d11833 as c6, d11836 as c10, d11837 as c11, d11838 as c12, d11839 as c13, d11840 as c14 } from '../descriptors/data/572.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8810 as c8 } from '../descriptors/data/393.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11182 as c9 } from '../descriptors/data/533.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11852 as c15, d11853 as c16, d11854 as c24, d11855 as c25, d11857 as c26, d11858 as c27, d11859 as c28, d11860 as c29, d11861 as c30, d11862 as c31, d11863 as c32, d11864 as c33, d11865 as c34, d11868 as c35 } from '../descriptors/data/573.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10638 as c17, d10639 as c18 } from '../descriptors/data/499.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11771 as c19, d11772 as c20 } from '../descriptors/data/568.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9380 as c21, d9381 as c22, d9382 as c23 } from '../descriptors/data/425.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8429 as c36 } from '../descriptors/data/359.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8429 as d8429 } from '../descriptors/data/359.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8429;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutMarketingOptInPatchRequest"]:c0(),["CheckoutTaxCalculationRequest"]:c1(),["ImageInputFile"]:c2(),["ImageInputSourceURL"]:c3(),["MoneyValue"]:c4(),["SharedCodec3121"]:c5(),["SharedCodec3122"]:c6(),["SharedCodec3359"]:c7(),["SharedCodec3362"]:c8(),["SharedCodec3451"]:c9(),["SharedCodec3502"]:c10(),["SharedCodec3503"]:c11(),["SharedCodec3504"]:c12(),["SharedCodec3505"]:c13(),["SharedCodec3506"]:c14(),["SharedCodec656"]:c15(),["SharedCodec657"]:c16(),["SharedCodec658"]:c17(),["SharedCodec659"]:c18(),["SharedCodec660"]:c19(),["SharedCodec661"]:c20(),["SharedCodec662"]:c21(),["SharedCodec663"]:c22(),["SharedCodec664"]:c23(),["SharedCodec665"]:c24(),["SharedCodec666"]:c25(),["SharedCodec668"]:c26(),["SharedCodec669"]:c27(),["SharedCodec670"]:c28(),["SharedCodec671"]:c29(),["SharedCodec672"]:c30(),["SharedCodec673"]:c31(),["SharedCodec674"]:c32(),["SharedCodec675"]:c33(),["SharedCodec676"]:c34(),["ShopListingPatchRequest"]:c35(),["UpdateShopRequest"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateShopRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
