import { d8884 as c0 } from '../descriptors/data/399.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8946 as c1 } from '../descriptors/data/402.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d453 as c2 } from '../descriptors/data/27.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8707 as c3, d8708 as c4, d8696 as c5 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c6 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11840 as c7, d11841 as c8 } from '../descriptors/data/573.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11856 as c9, d11857 as c10, d11858 as c11, d11859 as c12, d11860 as c20, d11861 as c21, d11862 as c22, d11863 as c23, d11864 as c24, d11865 as c25, d11866 as c26, d11867 as c27, d11868 as c28, d11869 as c29, d11870 as c30, d11871 as c31, d11875 as c32 } from '../descriptors/data/574.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10644 as c13, d10645 as c14 } from '../descriptors/data/500.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11777 as c15, d11778 as c16 } from '../descriptors/data/569.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9386 as c17, d9387 as c18, d9388 as c19 } from '../descriptors/data/426.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d453 as d453 } from '../descriptors/data/27.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d453;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutMarketingOptIn"]:c0(),["CheckoutTaxCalculationRequest"]:c1(),["CreateShopRequest"]:c2(),["ImageInputFile"]:c3(),["ImageInputSourceURL"]:c4(),["MetadataRequest"]:c5(),["MoneyValue"]:c6(),["SharedCodec3123"]:c7(),["SharedCodec3124"]:c8(),["SharedCodec654"]:c9(),["SharedCodec655"]:c10(),["SharedCodec656"]:c11(),["SharedCodec657"]:c12(),["SharedCodec658"]:c13(),["SharedCodec659"]:c14(),["SharedCodec660"]:c15(),["SharedCodec661"]:c16(),["SharedCodec662"]:c17(),["SharedCodec663"]:c18(),["SharedCodec664"]:c19(),["SharedCodec665"]:c20(),["SharedCodec666"]:c21(),["SharedCodec667"]:c22(),["SharedCodec668"]:c23(),["SharedCodec669"]:c24(),["SharedCodec670"]:c25(),["SharedCodec671"]:c26(),["SharedCodec672"]:c27(),["SharedCodec673"]:c28(),["SharedCodec674"]:c29(),["SharedCodec675"]:c30(),["SharedCodec676"]:c31(),["ShopListingRequest"]:c32()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateShopRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
