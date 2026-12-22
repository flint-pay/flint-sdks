import { d8675 as c0, d8676 as c1, d8674 as c2 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8335 as c3 } from '../descriptors/data/353.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8335 as d8335 } from '../descriptors/data/353.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8335;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3356"]:c0(),["SharedCodec3357"]:c1(),["SharedCodec3358"]:c2(),["UpdateCategoryRequest"]:c3()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateCategoryRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
