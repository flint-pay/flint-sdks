import { d11700 as c0, d11701 as c1 } from '../descriptors/data/565.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8289 as c2 } from '../descriptors/data/351.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8289 as d8289 } from '../descriptors/data/351.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8289;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3287"]:c0(),["SharedCodec3288"]:c1(),["TaxSettingsRequest"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeTaxSettingsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
