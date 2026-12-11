import { d11090 as c0, d11093 as c1, d11100 as c2, d11101 as c3 } from '../descriptors/data/527.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9336 as c4, d9337 as c5, d9338 as c6 } from '../descriptors/data/423.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11090 as d11090 } from '../descriptors/data/527.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11090;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PublicCatalogModifierRequest"]:c0(),["PublicCatalogTextModifierRequest"]:c1(),["SharedCodec2725"]:c2(),["SharedCodec2726"]:c3(),["SharedCodec526"]:c4(),["SharedCodec528"]:c5(),["SharedCodec529"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePublicCatalogModifierRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
