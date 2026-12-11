import { d8571 as c0, d8572 as c1, d8557 as c3 } from '../descriptors/data/378.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8585 as c2, d8586 as c4, d8587 as c5 } from '../descriptors/data/379.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8295 as c6 } from '../descriptors/data/349.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8295 as d8295 } from '../descriptors/data/349.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8295;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3304"]:c0(),["SharedCodec3305"]:c1(),["SharedCodec367"]:c2(),["SharedCodec5"]:c3(),["SharedCodec618"]:c4(),["SharedCodec619"]:c5(),["UpdateAPIKeyRequest"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateAPIKeyRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
