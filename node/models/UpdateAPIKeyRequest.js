import { d8603 as c0, d8604 as c1 } from '../descriptors/data/380.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8617 as c2, d8618 as c4, d8619 as c5 } from '../descriptors/data/381.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8587 as c3 } from '../descriptors/data/379.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8333 as c6 } from '../descriptors/data/353.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8333 as d8333 } from '../descriptors/data/353.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8333;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3354"]:c0(),["SharedCodec3355"]:c1(),["SharedCodec385"]:c2(),["SharedCodec5"]:c3(),["SharedCodec646"]:c4(),["SharedCodec647"]:c5(),["UpdateAPIKeyRequest"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateAPIKeyRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
