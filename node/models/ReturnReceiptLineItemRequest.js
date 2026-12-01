import { d11032 as c0, d11033 as c2, d11034 as c3, d11035 as c4, d11036 as c5, d11037 as c6, d11038 as c7 } from '../descriptors/data/528.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11048 as c1 } from '../descriptors/data/529.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11032 as d11032 } from '../descriptors/data/528.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11032;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ReturnReceiptLineItemRequest"]:c0(),["ReturnUnverifiedItem"]:c1(),["SharedCodec2869"]:c2(),["SharedCodec2870"]:c3(),["SharedCodec2871"]:c4(),["SharedCodec2876"]:c5(),["SharedCodec2877"]:c6(),["SharedCodec2878"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnReceiptLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
