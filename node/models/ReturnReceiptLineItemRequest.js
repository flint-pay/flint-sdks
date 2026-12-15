import { d11526 as c0, d11527 as c2, d11528 as c3, d11529 as c4, d11530 as c5, d11531 as c6, d11532 as c7 } from '../descriptors/data/555.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11542 as c1 } from '../descriptors/data/556.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11526 as d11526 } from '../descriptors/data/555.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11526;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ReturnReceiptLineItemRequest"]:c0(),["ReturnUnverifiedItem"]:c1(),["SharedCodec3000"]:c2(),["SharedCodec3001"]:c3(),["SharedCodec3002"]:c4(),["SharedCodec3007"]:c5(),["SharedCodec3008"]:c6(),["SharedCodec3009"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnReceiptLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
