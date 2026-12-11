import { d1828 as c0 } from '../descriptors/data/91.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11093 as c1 } from '../descriptors/data/527.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9336 as c2 } from '../descriptors/data/423.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d1828 as d1828 } from '../descriptors/data/91.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1828;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PublicCatalogModifierInputCatalog"]:c0(),["PublicCatalogTextModifierRequest"]:c1(),["SharedCodec526"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePublicCatalogModifierInputCatalog(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
