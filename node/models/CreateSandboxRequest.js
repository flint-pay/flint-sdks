import { d449 as c0 } from '../descriptors/data/27.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8632 as c1, d8633 as c4, d8634 as c5 } from '../descriptors/data/382.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8602 as c2 } from '../descriptors/data/380.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11716 as c3, d11717 as c6, d11718 as c7 } from '../descriptors/data/566.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d449 as d449 } from '../descriptors/data/27.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d449;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateSandboxRequest"]:c0(),["SharedCodec388"]:c1(),["SharedCodec5"]:c2(),["SharedCodec647"]:c3(),["SharedCodec648"]:c4(),["SharedCodec649"]:c5(),["SharedCodec650"]:c6(),["SharedCodec651"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSandboxRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
