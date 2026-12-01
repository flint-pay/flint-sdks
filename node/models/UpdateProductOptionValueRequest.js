import { d10753 as c0 } from '../descriptors/data/510.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10770 as c1 } from '../descriptors/data/511.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10770 as d10770 } from '../descriptors/data/511.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10770;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3291"]:c0(),["UpdateProductOptionValueRequest"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateProductOptionValueRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
