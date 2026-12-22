import { d11148 as c0, d11149 as c1 } from '../descriptors/data/529.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11152 as c2, d11159 as c5, d11160 as c6 } from '../descriptors/data/530.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11803 as c3 } from '../descriptors/data/568.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1929 as c4 } from '../descriptors/data/96.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9384 as c7, d9385 as c8, d9386 as c9 } from '../descriptors/data/425.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1929 as d1929 } from '../descriptors/data/96.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1929;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PaymentLinkResolvePrefillRequest"]:c0(),["PublicCatalogModifierRequest"]:c1(),["PublicCatalogTextModifierRequest"]:c2(),["ResolveShopLineItemRequest"]:c3(),["ResolveShopRequest"]:c4(),["SharedCodec2770"]:c5(),["SharedCodec2771"]:c6(),["SharedCodec551"]:c7(),["SharedCodec553"]:c8(),["SharedCodec554"]:c9()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeResolveShopRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
