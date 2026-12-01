import { d8185 as c0 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10449 as c1 } from '../descriptors/data/491.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10473 as c2, d10474 as c3, d10475 as c4, d10476 as c5, d10477 as c6, d10478 as c7, d10479 as c8, d10480 as c9, d10481 as c10, d10482 as c11, d10483 as c12, d10484 as c13 } from '../descriptors/data/492.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8033 as c14 } from '../descriptors/data/341.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8033 as d8033 } from '../descriptors/data/341.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8033;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PartnerAppPermissionManifestEntryRequest"]:c1(),["SharedCodec3270"]:c2(),["SharedCodec3271"]:c3(),["SharedCodec3272"]:c4(),["SharedCodec3273"]:c5(),["SharedCodec3274"]:c6(),["SharedCodec3275"]:c7(),["SharedCodec3276"]:c8(),["SharedCodec3277"]:c9(),["SharedCodec3278"]:c10(),["SharedCodec3279"]:c11(),["SharedCodec3280"]:c12(),["SharedCodec3281"]:c13(),["UpdatePartnerAppRequest"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePartnerAppRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
