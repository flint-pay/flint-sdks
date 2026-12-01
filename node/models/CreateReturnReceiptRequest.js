import { d405 as c0 } from '../descriptors/data/24.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11043 as c1, d11044 as c7, d11045 as c8, d11046 as c9, d11047 as c10, d11048 as c11, d11049 as c12 } from '../descriptors/data/528.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10949 as c2, d10952 as c4, d10953 as c5, d10954 as c6 } from '../descriptors/data/522.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11059 as c3 } from '../descriptors/data/529.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9490 as c13 } from '../descriptors/data/436.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d405 as d405 } from '../descriptors/data/24.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d405;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnReceiptRequest"]:c0(),["ReturnReceiptLineItemRequest"]:c1(),["ReturnSourceSystemRequest"]:c2(),["ReturnUnverifiedItem"]:c3(),["SharedCodec2791"]:c4(),["SharedCodec2792"]:c5(),["SharedCodec2793"]:c6(),["SharedCodec2869"]:c7(),["SharedCodec2870"]:c8(),["SharedCodec2871"]:c9(),["SharedCodec2876"]:c10(),["SharedCodec2877"]:c11(),["SharedCodec2878"]:c12(),["SharedCodec463"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnReceiptRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
