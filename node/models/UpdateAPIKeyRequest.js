import { d8596 as c0, d8597 as c1 } from '../descriptors/data/380.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8610 as c2, d8611 as c4, d8612 as c5 } from '../descriptors/data/381.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8582 as c3 } from '../descriptors/data/379.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8320 as c6 } from '../descriptors/data/352.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8320 as d8320 } from '../descriptors/data/352.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8320;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3322"]:c0(),["SharedCodec3323"]:c1(),["SharedCodec369"]:c2(),["SharedCodec5"]:c3(),["SharedCodec630"]:c4(),["SharedCodec631"]:c5(),["UpdateAPIKeyRequest"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateAPIKeyRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
