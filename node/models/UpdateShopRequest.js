import { d11165 as c0 } from '../descriptors/data/532.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8938 as c1 } from '../descriptors/data/401.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8699 as c2, d8700 as c3, d8689 as c7 } from '../descriptors/data/386.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c4 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11830 as c5, d11831 as c6, d11834 as c10, d11835 as c11, d11836 as c12, d11837 as c13, d11838 as c14 } from '../descriptors/data/572.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8808 as c8 } from '../descriptors/data/393.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11180 as c9 } from '../descriptors/data/533.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11850 as c15, d11851 as c16, d11852 as c24, d11853 as c25, d11855 as c26, d11856 as c27, d11857 as c28, d11858 as c29, d11859 as c30, d11860 as c31, d11861 as c32, d11862 as c33, d11863 as c34, d11866 as c35 } from '../descriptors/data/573.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10637 as c17, d10638 as c18 } from '../descriptors/data/499.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11769 as c19, d11770 as c20 } from '../descriptors/data/568.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9378 as c21, d9379 as c22, d9380 as c23 } from '../descriptors/data/425.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8427 as c36 } from '../descriptors/data/359.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8427 as d8427 } from '../descriptors/data/359.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8427;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutMarketingOptInPatchRequest"]:c0(),["CheckoutTaxCalculationRequest"]:c1(),["ImageInputFile"]:c2(),["ImageInputSourceURL"]:c3(),["MoneyValue"]:c4(),["SharedCodec3123"]:c5(),["SharedCodec3124"]:c6(),["SharedCodec3361"]:c7(),["SharedCodec3364"]:c8(),["SharedCodec3453"]:c9(),["SharedCodec3504"]:c10(),["SharedCodec3505"]:c11(),["SharedCodec3506"]:c12(),["SharedCodec3507"]:c13(),["SharedCodec3508"]:c14(),["SharedCodec656"]:c15(),["SharedCodec657"]:c16(),["SharedCodec658"]:c17(),["SharedCodec659"]:c18(),["SharedCodec660"]:c19(),["SharedCodec661"]:c20(),["SharedCodec662"]:c21(),["SharedCodec663"]:c22(),["SharedCodec664"]:c23(),["SharedCodec665"]:c24(),["SharedCodec666"]:c25(),["SharedCodec668"]:c26(),["SharedCodec669"]:c27(),["SharedCodec670"]:c28(),["SharedCodec671"]:c29(),["SharedCodec672"]:c30(),["SharedCodec673"]:c31(),["SharedCodec674"]:c32(),["SharedCodec675"]:c33(),["SharedCodec676"]:c34(),["ShopListingPatchRequest"]:c35(),["UpdateShopRequest"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateShopRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
