import { d11173 as c0 } from '../descriptors/data/533.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8946 as c1 } from '../descriptors/data/402.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8707 as c2, d8708 as c3, d8697 as c7 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c4 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11838 as c5, d11839 as c6, d11842 as c10, d11843 as c11, d11844 as c12, d11845 as c13, d11846 as c14 } from '../descriptors/data/573.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8816 as c8 } from '../descriptors/data/394.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11188 as c9 } from '../descriptors/data/534.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11858 as c15, d11859 as c16, d11860 as c24, d11861 as c25, d11863 as c26, d11864 as c27, d11865 as c28, d11866 as c29, d11867 as c30, d11868 as c31, d11869 as c32, d11870 as c33, d11871 as c34, d11874 as c35 } from '../descriptors/data/574.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10644 as c17, d10645 as c18 } from '../descriptors/data/500.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11777 as c19, d11778 as c20 } from '../descriptors/data/569.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9386 as c21, d9387 as c22, d9388 as c23 } from '../descriptors/data/426.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8429 as c36 } from '../descriptors/data/359.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8429 as d8429 } from '../descriptors/data/359.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8429;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutMarketingOptInPatchRequest"]:c0(),["CheckoutTaxCalculationRequest"]:c1(),["ImageInputFile"]:c2(),["ImageInputSourceURL"]:c3(),["MoneyValue"]:c4(),["SharedCodec3121"]:c5(),["SharedCodec3122"]:c6(),["SharedCodec3359"]:c7(),["SharedCodec3362"]:c8(),["SharedCodec3451"]:c9(),["SharedCodec3502"]:c10(),["SharedCodec3503"]:c11(),["SharedCodec3504"]:c12(),["SharedCodec3505"]:c13(),["SharedCodec3506"]:c14(),["SharedCodec656"]:c15(),["SharedCodec657"]:c16(),["SharedCodec658"]:c17(),["SharedCodec659"]:c18(),["SharedCodec660"]:c19(),["SharedCodec661"]:c20(),["SharedCodec662"]:c21(),["SharedCodec663"]:c22(),["SharedCodec664"]:c23(),["SharedCodec665"]:c24(),["SharedCodec666"]:c25(),["SharedCodec668"]:c26(),["SharedCodec669"]:c27(),["SharedCodec670"]:c28(),["SharedCodec671"]:c29(),["SharedCodec672"]:c30(),["SharedCodec673"]:c31(),["SharedCodec674"]:c32(),["SharedCodec675"]:c33(),["SharedCodec676"]:c34(),["ShopListingPatchRequest"]:c35(),["UpdateShopRequest"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateShopRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
