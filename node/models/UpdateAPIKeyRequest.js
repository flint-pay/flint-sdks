import { d8237 as c0, d8226 as c3 } from '../descriptors/data/363.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8238 as c1, d8251 as c2, d8252 as c4, d8253 as c5 } from '../descriptors/data/364.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d7978 as c6 } from '../descriptors/data/338.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d7978 as d7978 } from '../descriptors/data/338.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d7978;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3190"]:c0(),["SharedCodec3191"]:c1(),["SharedCodec343"]:c2(),["SharedCodec5"]:c3(),["SharedCodec594"]:c4(),["SharedCodec595"]:c5(),["UpdateAPIKeyRequest"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateAPIKeyRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
