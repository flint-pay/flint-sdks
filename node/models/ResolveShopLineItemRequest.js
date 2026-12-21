import { d11170 as c0, d11173 as c1, d11180 as c3 } from '../descriptors/data/532.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11828 as c2 } from '../descriptors/data/571.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11181 as c4 } from '../descriptors/data/533.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9400 as c5, d9401 as c6, d9402 as c7 } from '../descriptors/data/426.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11828 as d11828 } from '../descriptors/data/571.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11828;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PublicCatalogModifierRequest"]:c0(),["PublicCatalogTextModifierRequest"]:c1(),["ResolveShopLineItemRequest"]:c2(),["SharedCodec2774"]:c3(),["SharedCodec2775"]:c4(),["SharedCodec553"]:c5(),["SharedCodec555"]:c6(),["SharedCodec556"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeResolveShopLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
