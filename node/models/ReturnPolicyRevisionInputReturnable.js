import { d8171 as c0 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d1878 as c1 } from '../descriptors/data/94.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10950 as c2, d10952 as c3, d10954 as c4, d10956 as c5, d10961 as c6, d10962 as c7, d10963 as c8 } from '../descriptors/data/523.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10964 as c9, d10965 as c10, d10966 as c11, d10967 as c12, d10970 as c13, d10971 as c14, d10972 as c15, d10973 as c16 } from '../descriptors/data/524.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d1878 as d1878 } from '../descriptors/data/94.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1878;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionInputReturnable"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec2851"]:c6(),["SharedCodec2852"]:c7(),["SharedCodec2853"]:c8(),["SharedCodec2854"]:c9(),["SharedCodec2855"]:c10(),["SharedCodec2856"]:c11(),["SharedCodec2857"]:c12(),["SharedCodec2860"]:c13(),["SharedCodec2861"]:c14(),["SharedCodec2862"]:c15(),["SharedCodec2863"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionInputReturnable(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
