import { d10639 as c0 } from '../descriptors/data/504.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8553 as c1 } from '../descriptors/data/383.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8326 as c2, d8327 as c3, d8316 as c7 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c4 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11309 as c5 } from '../descriptors/data/543.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11310 as c6, d11313 as c10, d11314 as c11, d11315 as c12, d11316 as c13, d11317 as c14 } from '../descriptors/data/544.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8423 as c8 } from '../descriptors/data/376.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10654 as c9 } from '../descriptors/data/505.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11329 as c15, d11330 as c16, d11331 as c24, d11332 as c25, d11334 as c26, d11335 as c27, d11336 as c28, d11337 as c29, d11338 as c30, d11339 as c31, d11340 as c32, d11341 as c33, d11342 as c34, d11345 as c35 } from '../descriptors/data/545.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10130 as c17, d10131 as c18 } from '../descriptors/data/473.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11253 as c19, d11254 as c20 } from '../descriptors/data/540.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8991 as c21, d8992 as c22, d8993 as c23 } from '../descriptors/data/407.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8066 as c36 } from '../descriptors/data/344.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8066 as d8066 } from '../descriptors/data/344.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8066;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutMarketingOptInPatchRequest"]:c0(),["CheckoutTaxCalculationRequest"]:c1(),["ImageInputFile"]:c2(),["ImageInputSourceURL"]:c3(),["MoneyValue"]:c4(),["SharedCodec2957"]:c5(),["SharedCodec2958"]:c6(),["SharedCodec3196"]:c7(),["SharedCodec3199"]:c8(),["SharedCodec3284"]:c9(),["SharedCodec3334"]:c10(),["SharedCodec3335"]:c11(),["SharedCodec3336"]:c12(),["SharedCodec3337"]:c13(),["SharedCodec3338"]:c14(),["SharedCodec603"]:c15(),["SharedCodec604"]:c16(),["SharedCodec605"]:c17(),["SharedCodec606"]:c18(),["SharedCodec607"]:c19(),["SharedCodec608"]:c20(),["SharedCodec609"]:c21(),["SharedCodec610"]:c22(),["SharedCodec611"]:c23(),["SharedCodec612"]:c24(),["SharedCodec613"]:c25(),["SharedCodec615"]:c26(),["SharedCodec616"]:c27(),["SharedCodec617"]:c28(),["SharedCodec618"]:c29(),["SharedCodec619"]:c30(),["SharedCodec620"]:c31(),["SharedCodec621"]:c32(),["SharedCodec622"]:c33(),["SharedCodec623"]:c34(),["ShopListingPatchRequest"]:c35(),["UpdateShopRequest"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateShopRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
