import { d8878 as c0 } from '../descriptors/data/398.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8940 as c1 } from '../descriptors/data/401.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d453 as c2 } from '../descriptors/data/27.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8701 as c3, d8702 as c4, d8690 as c5 } from '../descriptors/data/386.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c6 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11834 as c7, d11835 as c8 } from '../descriptors/data/572.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11850 as c9, d11851 as c10, d11852 as c11, d11853 as c12, d11854 as c20, d11855 as c21, d11856 as c22, d11857 as c23, d11858 as c24, d11859 as c25, d11860 as c26, d11861 as c27, d11862 as c28, d11863 as c29, d11864 as c30, d11865 as c31, d11869 as c32 } from '../descriptors/data/573.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10638 as c13, d10639 as c14 } from '../descriptors/data/499.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11771 as c15, d11772 as c16 } from '../descriptors/data/568.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9380 as c17, d9381 as c18, d9382 as c19 } from '../descriptors/data/425.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d453 as d453 } from '../descriptors/data/27.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d453;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutMarketingOptIn"]:c0(),["CheckoutTaxCalculationRequest"]:c1(),["CreateShopRequest"]:c2(),["ImageInputFile"]:c3(),["ImageInputSourceURL"]:c4(),["MetadataRequest"]:c5(),["MoneyValue"]:c6(),["SharedCodec3123"]:c7(),["SharedCodec3124"]:c8(),["SharedCodec654"]:c9(),["SharedCodec655"]:c10(),["SharedCodec656"]:c11(),["SharedCodec657"]:c12(),["SharedCodec658"]:c13(),["SharedCodec659"]:c14(),["SharedCodec660"]:c15(),["SharedCodec661"]:c16(),["SharedCodec662"]:c17(),["SharedCodec663"]:c18(),["SharedCodec664"]:c19(),["SharedCodec665"]:c20(),["SharedCodec666"]:c21(),["SharedCodec667"]:c22(),["SharedCodec668"]:c23(),["SharedCodec669"]:c24(),["SharedCodec670"]:c25(),["SharedCodec671"]:c26(),["SharedCodec672"]:c27(),["SharedCodec673"]:c28(),["SharedCodec674"]:c29(),["SharedCodec675"]:c30(),["SharedCodec676"]:c31(),["ShopListingRequest"]:c32()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateShopRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
