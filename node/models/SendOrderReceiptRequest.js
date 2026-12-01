import { d1959 as c0 } from '../descriptors/data/98.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d1959 as d1959 } from '../descriptors/data/98.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1959;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SendOrderReceiptRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSendOrderReceiptRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
