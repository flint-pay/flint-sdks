import { d405 as c0 } from '../descriptors/data/24.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11032 as c1, d11033 as c7, d11034 as c8, d11035 as c9, d11036 as c10, d11037 as c11, d11038 as c12 } from '../descriptors/data/528.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10938 as c2, d10941 as c4, d10942 as c5, d10943 as c6 } from '../descriptors/data/522.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11048 as c3 } from '../descriptors/data/529.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9481 as c13 } from '../descriptors/data/436.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d405 as d405 } from '../descriptors/data/24.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d405;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnReceiptRequest"]:c0(),["ReturnReceiptLineItemRequest"]:c1(),["ReturnSourceSystemRequest"]:c2(),["ReturnUnverifiedItem"]:c3(),["SharedCodec2791"]:c4(),["SharedCodec2792"]:c5(),["SharedCodec2793"]:c6(),["SharedCodec2869"]:c7(),["SharedCodec2870"]:c8(),["SharedCodec2871"]:c9(),["SharedCodec2876"]:c10(),["SharedCodec2877"]:c11(),["SharedCodec2878"]:c12(),["SharedCodec463"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnReceiptRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
