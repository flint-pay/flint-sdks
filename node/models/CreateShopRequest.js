import { d8811 as c0 } from '../descriptors/data/395.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8874 as c1 } from '../descriptors/data/398.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d443 as c2 } from '../descriptors/data/27.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8646 as c3, d8647 as c4 } from '../descriptors/data/384.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8635 as c5 } from '../descriptors/data/383.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8505 as c6 } from '../descriptors/data/374.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11743 as c7, d11744 as c8 } from '../descriptors/data/566.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11759 as c9, d11760 as c10, d11761 as c11, d11762 as c12, d11763 as c20, d11764 as c21, d11765 as c22, d11766 as c23, d11767 as c24 } from '../descriptors/data/567.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10567 as c13, d10568 as c14 } from '../descriptors/data/495.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11680 as c15, d11681 as c16 } from '../descriptors/data/562.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9314 as c17, d9315 as c18, d9316 as c19 } from '../descriptors/data/422.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11768 as c25, d11769 as c26, d11770 as c27, d11771 as c28, d11772 as c29, d11773 as c30, d11774 as c31, d11778 as c32 } from '../descriptors/data/568.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d443 as d443 } from '../descriptors/data/27.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d443;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutMarketingOptIn"]:c0(),["CheckoutTaxCalculationRequest"]:c1(),["CreateShopRequest"]:c2(),["ImageInputFile"]:c3(),["ImageInputSourceURL"]:c4(),["MetadataRequest"]:c5(),["MoneyValue"]:c6(),["SharedCodec3071"]:c7(),["SharedCodec3072"]:c8(),["SharedCodec624"]:c9(),["SharedCodec625"]:c10(),["SharedCodec626"]:c11(),["SharedCodec627"]:c12(),["SharedCodec628"]:c13(),["SharedCodec629"]:c14(),["SharedCodec630"]:c15(),["SharedCodec631"]:c16(),["SharedCodec632"]:c17(),["SharedCodec633"]:c18(),["SharedCodec634"]:c19(),["SharedCodec635"]:c20(),["SharedCodec636"]:c21(),["SharedCodec637"]:c22(),["SharedCodec638"]:c23(),["SharedCodec639"]:c24(),["SharedCodec640"]:c25(),["SharedCodec641"]:c26(),["SharedCodec642"]:c27(),["SharedCodec643"]:c28(),["SharedCodec644"]:c29(),["SharedCodec645"]:c30(),["SharedCodec646"]:c31(),["ShopListingRequest"]:c32()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateShopRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
