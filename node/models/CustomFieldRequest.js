import { d8732 as c0 } from '../descriptors/data/388.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8936 as c1, d8937 as c2 } from '../descriptors/data/401.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8732 as d8732 } from '../descriptors/data/388.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8732;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomFieldRequest"]:c0(),["SharedCodec857"]:c1(),["SharedCodec858"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCustomFieldRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
