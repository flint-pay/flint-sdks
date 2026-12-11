import { d1828 as c0 } from '../descriptors/data/91.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11093 as c1 } from '../descriptors/data/527.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9336 as c2 } from '../descriptors/data/423.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d1828 as d1828 } from '../descriptors/data/91.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1828;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PublicCatalogModifierInputCatalog"]:c0(),["PublicCatalogTextModifierRequest"]:c1(),["SharedCodec526"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePublicCatalogModifierInputCatalog(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
