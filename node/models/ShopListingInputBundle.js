import { d7755 as c0 } from '../descriptors/data/328.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d7755 as d7755 } from '../descriptors/data/328.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d7755;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ShopListingInputBundle"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeShopListingInputBundle(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
