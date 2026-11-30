import { d8344 as c0 } from '../descriptors/data/371.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8536 as c1, d8537 as c2 } from '../descriptors/data/383.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8344 as d8344 } from '../descriptors/data/371.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8344;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomFieldRequest"]:c0(),["SharedCodec799"]:c1(),["SharedCodec800"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCustomFieldRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
