import { d2040 as c0 } from '../descriptors/data/102.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10330 as c1, d10331 as c2, d10332 as c3, d10333 as c4, d10334 as c5 } from '../descriptors/data/482.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d2040 as d2040 } from '../descriptors/data/102.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d2040;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SaveMeGiftCardRequest"]:c0(),["SharedCodec3044"]:c1(),["SharedCodec3045"]:c2(),["SharedCodec3046"]:c3(),["SharedCodec3047"]:c4(),["SharedCodec3048"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSaveMeGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
