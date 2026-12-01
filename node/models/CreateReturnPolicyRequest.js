import { d395 as c0 } from '../descriptors/data/23.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8315 as c1 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c2 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10968 as c3, d10970 as c4, d10972 as c5, d10974 as c6, d10976 as c7, d10979 as c8, d10980 as c9, d10981 as c10, d10982 as c11, d10983 as c12 } from '../descriptors/data/524.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10984 as c13, d10985 as c14, d10986 as c15, d10987 as c16, d10988 as c17, d10989 as c18, d10990 as c19, d10991 as c20, d10992 as c21, d10993 as c22 } from '../descriptors/data/525.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d395 as d395 } from '../descriptors/data/23.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d395;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnPolicyRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["ReturnPolicyRevisionRequest"]:c3(),["ReturnPolicyScopeRequest"]:c4(),["ReturnRestockingFeePolicyRequest"]:c5(),["ReturnShippingPolicyRequest"]:c6(),["ReturnWindowRequest"]:c7(),["SharedCodec2851"]:c8(),["SharedCodec2852"]:c9(),["SharedCodec2853"]:c10(),["SharedCodec2854"]:c11(),["SharedCodec2855"]:c12(),["SharedCodec2856"]:c13(),["SharedCodec2857"]:c14(),["SharedCodec2858"]:c15(),["SharedCodec2859"]:c16(),["SharedCodec2860"]:c17(),["SharedCodec2861"]:c18(),["SharedCodec2862"]:c19(),["SharedCodec2863"]:c20(),["SharedCodec2864"]:c21(),["SharedCodec2865"]:c22()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnPolicyRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
