import { d8674 as c0 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8793 as c1 } from '../descriptors/data/392.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8360 as c2 } from '../descriptors/data/355.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8360 as d8360 } from '../descriptors/data/355.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8360;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3358"]:c0(),["SharedCodec3361"]:c1(),["UpdateLicenseKeyRequest"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateLicenseKeyRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
