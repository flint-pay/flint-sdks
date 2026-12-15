import { d414 as c0 } from '../descriptors/data/25.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11418 as c1, d11419 as c6, d11420 as c7, d11421 as c8 } from '../descriptors/data/548.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11431 as c2, d11434 as c3, d11435 as c4, d11436 as c5 } from '../descriptors/data/549.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9865 as c9 } from '../descriptors/data/455.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d414 as d414 } from '../descriptors/data/25.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d414;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnInspectionRequest"]:c0(),["ReturnInspectionLineItemRequest"]:c1(),["ReturnSourceSystemRequest"]:c2(),["SharedCodec2921"]:c3(),["SharedCodec2922"]:c4(),["SharedCodec2923"]:c5(),["SharedCodec2940"]:c6(),["SharedCodec2941"]:c7(),["SharedCodec2942"]:c8(),["SharedCodec495"]:c9()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnInspectionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
