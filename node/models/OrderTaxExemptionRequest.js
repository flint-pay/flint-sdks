import { d8748 as c0 } from '../descriptors/data/393.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9720 as c1, d9728 as c2, d9729 as c3, d9730 as c4, d9731 as c5, d9732 as c6, d9733 as c7, d9734 as c8 } from '../descriptors/data/447.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8577 as c9, d8578 as c10, d8579 as c11 } from '../descriptors/data/384.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8580 as c12 } from '../descriptors/data/385.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9720 as d9720 } from '../descriptors/data/447.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9720;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["OrderTaxExemptionRequest"]:c1(),["SharedCodec2073"]:c2(),["SharedCodec2074"]:c3(),["SharedCodec2075"]:c4(),["SharedCodec2076"]:c5(),["SharedCodec2080"]:c6(),["SharedCodec2081"]:c7(),["SharedCodec2082"]:c8(),["SharedCodec748"]:c9(),["SharedCodec749"]:c10(),["SharedCodec750"]:c11(),["SharedCodec751"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxExemptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
