import { d1841 as c0 } from '../descriptors/data/92.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11152 as c1 } from '../descriptors/data/530.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9385 as c2, d9386 as c3 } from '../descriptors/data/425.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1841 as d1841 } from '../descriptors/data/92.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1841;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PublicCatalogModifierInputText"]:c0(),["PublicCatalogTextModifierRequest"]:c1(),["SharedCodec553"]:c2(),["SharedCodec554"]:c3()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePublicCatalogModifierInputText(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
