import { d8661 as c0 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8780 as c1 } from '../descriptors/data/392.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10910 as c2, d10911 as c3, d10912 as c4, d10913 as c5 } from '../descriptors/data/515.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8363 as c6 } from '../descriptors/data/355.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8363 as d8363 } from '../descriptors/data/355.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8363;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3326"]:c0(),["SharedCodec3329"]:c1(),["SharedCodec3400"]:c2(),["SharedCodec3401"]:c3(),["SharedCodec3402"]:c4(),["SharedCodec3403"]:c5(),["UpdatePackageRequest"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePackageRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
