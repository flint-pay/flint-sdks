import { d8618 as c0, d8619 as c1 } from '../descriptors/data/381.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8632 as c2, d8633 as c4, d8634 as c5 } from '../descriptors/data/382.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8602 as c3 } from '../descriptors/data/380.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8350 as c6 } from '../descriptors/data/353.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8350 as d8350 } from '../descriptors/data/353.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8350;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3357"]:c0(),["SharedCodec3358"]:c1(),["SharedCodec388"]:c2(),["SharedCodec5"]:c3(),["SharedCodec648"]:c4(),["SharedCodec649"]:c5(),["UpdateAPIKeyRequest"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateAPIKeyRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
