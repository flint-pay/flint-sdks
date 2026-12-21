import { d449 as c0 } from '../descriptors/data/27.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8634 as c1, d8635 as c4, d8636 as c5 } from '../descriptors/data/382.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8604 as c2 } from '../descriptors/data/380.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11718 as c3, d11719 as c6, d11720 as c7 } from '../descriptors/data/566.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d449 as d449 } from '../descriptors/data/27.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d449;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateSandboxRequest"]:c0(),["SharedCodec388"]:c1(),["SharedCodec5"]:c2(),["SharedCodec647"]:c3(),["SharedCodec648"]:c4(),["SharedCodec649"]:c5(),["SharedCodec650"]:c6(),["SharedCodec651"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSandboxRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
