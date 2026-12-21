import { d434 as c0 } from '../descriptors/data/25.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11563 as c1, d11564 as c7, d11565 as c8, d11566 as c9, d11567 as c10, d11568 as c11, d11569 as c12 } from '../descriptors/data/557.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11468 as c2, d11471 as c4, d11472 as c5, d11473 as c6 } from '../descriptors/data/551.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11579 as c3 } from '../descriptors/data/558.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9895 as c13 } from '../descriptors/data/456.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d434 as d434 } from '../descriptors/data/25.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d434;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnReceiptRequest"]:c0(),["ReturnReceiptLineItemRequest"]:c1(),["ReturnSourceSystemRequest"]:c2(),["ReturnUnverifiedItem"]:c3(),["SharedCodec2957"]:c4(),["SharedCodec2958"]:c5(),["SharedCodec2959"]:c6(),["SharedCodec3036"]:c7(),["SharedCodec3037"]:c8(),["SharedCodec3038"]:c9(),["SharedCodec3043"]:c10(),["SharedCodec3044"]:c11(),["SharedCodec3045"]:c12(),["SharedCodec513"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnReceiptRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
