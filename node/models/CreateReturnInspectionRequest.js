import { d422 as c0 } from '../descriptors/data/25.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11455 as c1, d11456 as c6, d11457 as c7, d11458 as c8 } from '../descriptors/data/550.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11468 as c2, d11471 as c3, d11472 as c4, d11473 as c5 } from '../descriptors/data/551.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9895 as c9 } from '../descriptors/data/456.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d422 as d422 } from '../descriptors/data/25.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d422;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnInspectionRequest"]:c0(),["ReturnInspectionLineItemRequest"]:c1(),["ReturnSourceSystemRequest"]:c2(),["SharedCodec2957"]:c3(),["SharedCodec2958"]:c4(),["SharedCodec2959"]:c5(),["SharedCodec2976"]:c6(),["SharedCodec2977"]:c7(),["SharedCodec2978"]:c8(),["SharedCodec513"]:c9()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnInspectionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
