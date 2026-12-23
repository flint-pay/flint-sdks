import { d11148 as c0 } from '../descriptors/data/528.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11151 as c1, d11158 as c3, d11159 as c4 } from '../descriptors/data/529.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11802 as c2 } from '../descriptors/data/567.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9384 as c5, d9385 as c6, d9386 as c7 } from '../descriptors/data/425.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11802 as d11802 } from '../descriptors/data/567.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11802;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PublicCatalogModifierRequest"]:c0(),["PublicCatalogTextModifierRequest"]:c1(),["ResolveShopLineItemRequest"]:c2(),["SharedCodec2769"]:c3(),["SharedCodec2770"]:c4(),["SharedCodec553"]:c5(),["SharedCodec555"]:c6(),["SharedCodec556"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeResolveShopLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
