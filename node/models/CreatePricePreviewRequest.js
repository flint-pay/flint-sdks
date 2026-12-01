import { d375 as c0 } from '../descriptors/data/21.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10038 as c1 } from '../descriptors/data/467.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d375 as d375 } from '../descriptors/data/21.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d375;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePricePreviewRequest"]:c0(),["PricePreviewLineRequest"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePricePreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
