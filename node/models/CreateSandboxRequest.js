import { d439 as c0 } from '../descriptors/data/27.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8585 as c1, d8586 as c4, d8587 as c5 } from '../descriptors/data/379.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8557 as c2 } from '../descriptors/data/378.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11627 as c3, d11628 as c6, d11629 as c7 } from '../descriptors/data/560.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d439 as d439 } from '../descriptors/data/27.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d439;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateSandboxRequest"]:c0(),["SharedCodec367"]:c1(),["SharedCodec5"]:c2(),["SharedCodec617"]:c3(),["SharedCodec618"]:c4(),["SharedCodec619"]:c5(),["SharedCodec620"]:c6(),["SharedCodec621"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSandboxRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
