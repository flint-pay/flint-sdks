import { d354 as c0 } from '../descriptors/data/19.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d354 as d354 } from '../descriptors/data/19.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d354;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateMeLoyaltyAccountRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateMeLoyaltyAccountRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
