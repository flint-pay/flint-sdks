import { d8185 as c0 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1744 as c1 } from '../descriptors/data/87.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10968 as c2, d10970 as c3, d10972 as c4, d10974 as c5, d10976 as c6, d10979 as c7, d10980 as c8, d10981 as c9, d10982 as c10, d10983 as c11 } from '../descriptors/data/524.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10984 as c12, d10985 as c13, d10986 as c14, d10987 as c15, d10988 as c16, d10989 as c17, d10990 as c18, d10991 as c19, d10992 as c20, d10993 as c21 } from '../descriptors/data/525.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1744 as d1744 } from '../descriptors/data/87.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1744;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PublishReturnPolicyRevisionRequest"]:c1(),["ReturnPolicyRevisionRequest"]:c2(),["ReturnPolicyScopeRequest"]:c3(),["ReturnRestockingFeePolicyRequest"]:c4(),["ReturnShippingPolicyRequest"]:c5(),["ReturnWindowRequest"]:c6(),["SharedCodec2851"]:c7(),["SharedCodec2852"]:c8(),["SharedCodec2853"]:c9(),["SharedCodec2854"]:c10(),["SharedCodec2855"]:c11(),["SharedCodec2856"]:c12(),["SharedCodec2857"]:c13(),["SharedCodec2858"]:c14(),["SharedCodec2859"]:c15(),["SharedCodec2860"]:c16(),["SharedCodec2861"]:c17(),["SharedCodec2862"]:c18(),["SharedCodec2863"]:c19(),["SharedCodec2864"]:c20(),["SharedCodec2865"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePublishReturnPolicyRevisionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
