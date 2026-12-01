import { d8180 as c0 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d1743 as c1 } from '../descriptors/data/87.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10959 as c2, d10961 as c3, d10963 as c4, d10965 as c5, d10967 as c6, d10970 as c7, d10971 as c8, d10972 as c9, d10973 as c10, d10974 as c11 } from '../descriptors/data/523.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10975 as c12, d10976 as c13, d10977 as c14, d10978 as c15, d10979 as c16, d10980 as c17, d10981 as c18, d10982 as c19, d10983 as c20, d10984 as c21 } from '../descriptors/data/524.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d1743 as d1743 } from '../descriptors/data/87.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1743;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PublishReturnPolicyRevisionRequest"]:c1(),["ReturnPolicyRevisionRequest"]:c2(),["ReturnPolicyScopeRequest"]:c3(),["ReturnRestockingFeePolicyRequest"]:c4(),["ReturnShippingPolicyRequest"]:c5(),["ReturnWindowRequest"]:c6(),["SharedCodec2849"]:c7(),["SharedCodec2850"]:c8(),["SharedCodec2851"]:c9(),["SharedCodec2852"]:c10(),["SharedCodec2853"]:c11(),["SharedCodec2854"]:c12(),["SharedCodec2855"]:c13(),["SharedCodec2856"]:c14(),["SharedCodec2857"]:c15(),["SharedCodec2858"]:c16(),["SharedCodec2859"]:c17(),["SharedCodec2860"]:c18(),["SharedCodec2861"]:c19(),["SharedCodec2862"]:c20(),["SharedCodec2863"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePublishReturnPolicyRevisionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
