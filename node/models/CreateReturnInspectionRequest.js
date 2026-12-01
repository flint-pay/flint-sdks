import { d393 as c0 } from '../descriptors/data/23.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10936 as c1, d10937 as c6, d10938 as c7, d10939 as c8 } from '../descriptors/data/521.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10949 as c2, d10952 as c3, d10953 as c4, d10954 as c5 } from '../descriptors/data/522.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9490 as c9 } from '../descriptors/data/436.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d393 as d393 } from '../descriptors/data/23.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d393;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnInspectionRequest"]:c0(),["ReturnInspectionLineItemRequest"]:c1(),["ReturnSourceSystemRequest"]:c2(),["SharedCodec2791"]:c3(),["SharedCodec2792"]:c4(),["SharedCodec2793"]:c5(),["SharedCodec2810"]:c6(),["SharedCodec2811"]:c7(),["SharedCodec2812"]:c8(),["SharedCodec463"]:c9()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnInspectionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
