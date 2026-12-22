import { d447 as c0 } from '../descriptors/data/27.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8617 as c1, d8618 as c4, d8619 as c5 } from '../descriptors/data/381.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8587 as c2 } from '../descriptors/data/379.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11693 as c3, d11694 as c6, d11695 as c7 } from '../descriptors/data/563.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d447 as d447 } from '../descriptors/data/27.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d447;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateSandboxRequest"]:c0(),["SharedCodec385"]:c1(),["SharedCodec5"]:c2(),["SharedCodec645"]:c3(),["SharedCodec646"]:c4(),["SharedCodec647"]:c5(),["SharedCodec648"]:c6(),["SharedCodec649"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSandboxRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
