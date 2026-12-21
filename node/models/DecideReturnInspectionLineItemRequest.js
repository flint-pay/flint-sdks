import { d571 as c0 } from '../descriptors/data/33.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d571 as d571 } from '../descriptors/data/33.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d571;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DecideReturnInspectionLineItemRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDecideReturnInspectionLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
