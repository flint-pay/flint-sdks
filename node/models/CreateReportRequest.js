import { d409 as c0 } from '../descriptors/data/25.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11339 as c1 } from '../descriptors/data/542.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11340 as c2 } from '../descriptors/data/543.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d409 as d409 } from '../descriptors/data/25.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d409;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReportRequest"]:c0(),["SharedCodec592"]:c1(),["SharedCodec593"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReportRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
