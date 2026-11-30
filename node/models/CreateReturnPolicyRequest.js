import { d395 as c0 } from '../descriptors/data/23.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8301 as c1 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c2 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10948 as c3, d10950 as c4, d10952 as c5, d10954 as c6, d10956 as c7, d10959 as c8, d10960 as c9, d10961 as c10, d10962 as c11, d10963 as c12 } from '../descriptors/data/523.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10964 as c13, d10965 as c14, d10966 as c15, d10967 as c16, d10968 as c17, d10969 as c18, d10970 as c19, d10971 as c20, d10972 as c21, d10973 as c22 } from '../descriptors/data/524.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d395 as d395 } from '../descriptors/data/23.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d395;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnPolicyRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["ReturnPolicyRevisionRequest"]:c3(),["ReturnPolicyScopeRequest"]:c4(),["ReturnRestockingFeePolicyRequest"]:c5(),["ReturnShippingPolicyRequest"]:c6(),["ReturnWindowRequest"]:c7(),["SharedCodec2849"]:c8(),["SharedCodec2850"]:c9(),["SharedCodec2851"]:c10(),["SharedCodec2852"]:c11(),["SharedCodec2853"]:c12(),["SharedCodec2854"]:c13(),["SharedCodec2855"]:c14(),["SharedCodec2856"]:c15(),["SharedCodec2857"]:c16(),["SharedCodec2858"]:c17(),["SharedCodec2859"]:c18(),["SharedCodec2860"]:c19(),["SharedCodec2861"]:c20(),["SharedCodec2862"]:c21(),["SharedCodec2863"]:c22()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnPolicyRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
