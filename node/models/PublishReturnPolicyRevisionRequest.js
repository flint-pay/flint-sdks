import { d8171 as c0 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d1743 as c1 } from '../descriptors/data/87.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10948 as c2, d10950 as c3, d10952 as c4, d10954 as c5, d10956 as c6, d10959 as c7, d10960 as c8, d10961 as c9, d10962 as c10, d10963 as c11 } from '../descriptors/data/523.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10964 as c12, d10965 as c13, d10966 as c14, d10967 as c15, d10968 as c16, d10969 as c17, d10970 as c18, d10971 as c19, d10972 as c20, d10973 as c21 } from '../descriptors/data/524.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d1743 as d1743 } from '../descriptors/data/87.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1743;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PublishReturnPolicyRevisionRequest"]:c1(),["ReturnPolicyRevisionRequest"]:c2(),["ReturnPolicyScopeRequest"]:c3(),["ReturnRestockingFeePolicyRequest"]:c4(),["ReturnShippingPolicyRequest"]:c5(),["ReturnWindowRequest"]:c6(),["SharedCodec2849"]:c7(),["SharedCodec2850"]:c8(),["SharedCodec2851"]:c9(),["SharedCodec2852"]:c10(),["SharedCodec2853"]:c11(),["SharedCodec2854"]:c12(),["SharedCodec2855"]:c13(),["SharedCodec2856"]:c14(),["SharedCodec2857"]:c15(),["SharedCodec2858"]:c16(),["SharedCodec2859"]:c17(),["SharedCodec2860"]:c18(),["SharedCodec2861"]:c19(),["SharedCodec2862"]:c20(),["SharedCodec2863"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePublishReturnPolicyRevisionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
