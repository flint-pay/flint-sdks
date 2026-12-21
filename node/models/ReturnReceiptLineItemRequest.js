import { d11563 as c0, d11564 as c2, d11565 as c3, d11566 as c4, d11567 as c5, d11568 as c6, d11569 as c7 } from '../descriptors/data/557.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11579 as c1 } from '../descriptors/data/558.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11563 as d11563 } from '../descriptors/data/557.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11563;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ReturnReceiptLineItemRequest"]:c0(),["ReturnUnverifiedItem"]:c1(),["SharedCodec3036"]:c2(),["SharedCodec3037"]:c3(),["SharedCodec3038"]:c4(),["SharedCodec3043"]:c5(),["SharedCodec3044"]:c6(),["SharedCodec3045"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnReceiptLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
