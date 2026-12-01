import { d8490 as c0 } from '../descriptors/data/380.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8553 as c1 } from '../descriptors/data/383.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d424 as c2 } from '../descriptors/data/25.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8326 as c3, d8327 as c4, d8315 as c5 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c6 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11311 as c7, d11312 as c8, d11327 as c9, d11328 as c10 } from '../descriptors/data/544.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11329 as c11, d11330 as c12, d11331 as c20, d11332 as c21, d11333 as c22, d11334 as c23, d11335 as c24, d11336 as c25, d11337 as c26, d11338 as c27, d11339 as c28, d11340 as c29, d11341 as c30, d11342 as c31, d11346 as c32 } from '../descriptors/data/545.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10130 as c13, d10131 as c14 } from '../descriptors/data/473.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11253 as c15, d11254 as c16 } from '../descriptors/data/540.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8991 as c17, d8992 as c18, d8993 as c19 } from '../descriptors/data/407.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d424 as d424 } from '../descriptors/data/25.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d424;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutMarketingOptIn"]:c0(),["CheckoutTaxCalculationRequest"]:c1(),["CreateShopRequest"]:c2(),["ImageInputFile"]:c3(),["ImageInputSourceURL"]:c4(),["MetadataRequest"]:c5(),["MoneyValue"]:c6(),["SharedCodec2959"]:c7(),["SharedCodec2960"]:c8(),["SharedCodec601"]:c9(),["SharedCodec602"]:c10(),["SharedCodec603"]:c11(),["SharedCodec604"]:c12(),["SharedCodec605"]:c13(),["SharedCodec606"]:c14(),["SharedCodec607"]:c15(),["SharedCodec608"]:c16(),["SharedCodec609"]:c17(),["SharedCodec610"]:c18(),["SharedCodec611"]:c19(),["SharedCodec612"]:c20(),["SharedCodec613"]:c21(),["SharedCodec614"]:c22(),["SharedCodec615"]:c23(),["SharedCodec616"]:c24(),["SharedCodec617"]:c25(),["SharedCodec618"]:c26(),["SharedCodec619"]:c27(),["SharedCodec620"]:c28(),["SharedCodec621"]:c29(),["SharedCodec622"]:c30(),["SharedCodec623"]:c31(),["ShopListingRequest"]:c32()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateShopRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
