import { d1837 as c0 } from '../descriptors/data/92.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1837 as d1837 } from '../descriptors/data/92.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1837;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PromotionSettingsRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionSettingsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
