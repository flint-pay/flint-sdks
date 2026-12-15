import { d426 as c0 } from '../descriptors/data/25.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11526 as c1, d11527 as c7, d11528 as c8, d11529 as c9, d11530 as c10, d11531 as c11, d11532 as c12 } from '../descriptors/data/555.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11431 as c2, d11434 as c4, d11435 as c5, d11436 as c6 } from '../descriptors/data/549.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11542 as c3 } from '../descriptors/data/556.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9865 as c13 } from '../descriptors/data/455.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d426 as d426 } from '../descriptors/data/25.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d426;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnReceiptRequest"]:c0(),["ReturnReceiptLineItemRequest"]:c1(),["ReturnSourceSystemRequest"]:c2(),["ReturnUnverifiedItem"]:c3(),["SharedCodec2921"]:c4(),["SharedCodec2922"]:c5(),["SharedCodec2923"]:c6(),["SharedCodec3000"]:c7(),["SharedCodec3001"]:c8(),["SharedCodec3002"]:c9(),["SharedCodec3007"]:c10(),["SharedCodec3008"]:c11(),["SharedCodec3009"]:c12(),["SharedCodec495"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnReceiptRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
