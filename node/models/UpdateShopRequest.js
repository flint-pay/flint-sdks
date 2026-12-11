import { d11087 as c0 } from '../descriptors/data/527.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8874 as c1 } from '../descriptors/data/398.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8646 as c2, d8647 as c3 } from '../descriptors/data/384.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8505 as c4 } from '../descriptors/data/374.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11741 as c5, d11742 as c6, d11745 as c10, d11746 as c11, d11747 as c12, d11748 as c13 } from '../descriptors/data/566.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8636 as c7 } from '../descriptors/data/383.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8744 as c8 } from '../descriptors/data/391.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11102 as c9 } from '../descriptors/data/528.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11749 as c14, d11761 as c15, d11762 as c16, d11763 as c24, d11764 as c25, d11766 as c26, d11767 as c27 } from '../descriptors/data/567.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10567 as c17, d10568 as c18 } from '../descriptors/data/495.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11680 as c19, d11681 as c20 } from '../descriptors/data/562.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9314 as c21, d9315 as c22, d9316 as c23 } from '../descriptors/data/422.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11768 as c28, d11769 as c29, d11770 as c30, d11771 as c31, d11772 as c32, d11773 as c33, d11774 as c34, d11777 as c35 } from '../descriptors/data/568.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8372 as c36 } from '../descriptors/data/355.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8372 as d8372 } from '../descriptors/data/355.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8372;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutMarketingOptInPatchRequest"]:c0(),["CheckoutTaxCalculationRequest"]:c1(),["ImageInputFile"]:c2(),["ImageInputSourceURL"]:c3(),["MoneyValue"]:c4(),["SharedCodec3069"]:c5(),["SharedCodec3070"]:c6(),["SharedCodec3308"]:c7(),["SharedCodec3311"]:c8(),["SharedCodec3400"]:c9(),["SharedCodec3451"]:c10(),["SharedCodec3452"]:c11(),["SharedCodec3453"]:c12(),["SharedCodec3454"]:c13(),["SharedCodec3455"]:c14(),["SharedCodec626"]:c15(),["SharedCodec627"]:c16(),["SharedCodec628"]:c17(),["SharedCodec629"]:c18(),["SharedCodec630"]:c19(),["SharedCodec631"]:c20(),["SharedCodec632"]:c21(),["SharedCodec633"]:c22(),["SharedCodec634"]:c23(),["SharedCodec635"]:c24(),["SharedCodec636"]:c25(),["SharedCodec638"]:c26(),["SharedCodec639"]:c27(),["SharedCodec640"]:c28(),["SharedCodec641"]:c29(),["SharedCodec642"]:c30(),["SharedCodec643"]:c31(),["SharedCodec644"]:c32(),["SharedCodec645"]:c33(),["SharedCodec646"]:c34(),["ShopListingPatchRequest"]:c35(),["UpdateShopRequest"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateShopRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
