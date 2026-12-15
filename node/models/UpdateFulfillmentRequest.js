import { d8783 as c0, d8781 as c3, d8782 as c4 } from '../descriptors/data/393.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9106 as c1, d9107 as c2 } from '../descriptors/data/411.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8661 as c5 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8780 as c6 } from '../descriptors/data/392.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9632 as c7, d9633 as c8, d9634 as c9, d9635 as c10, d9636 as c11, d9637 as c12 } from '../descriptors/data/441.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9638 as c13, d9639 as c14, d9640 as c15, d9641 as c16 } from '../descriptors/data/442.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8336 as c17 } from '../descriptors/data/353.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8336 as d8336 } from '../descriptors/data/353.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8336;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["SharedCodec1859"]:c1(),["SharedCodec1860"]:c2(),["SharedCodec2"]:c3(),["SharedCodec3"]:c4(),["SharedCodec3326"]:c5(),["SharedCodec3329"]:c6(),["SharedCodec3345"]:c7(),["SharedCodec3346"]:c8(),["SharedCodec3347"]:c9(),["SharedCodec3348"]:c10(),["SharedCodec3349"]:c11(),["SharedCodec3350"]:c12(),["SharedCodec3351"]:c13(),["SharedCodec3352"]:c14(),["SharedCodec3353"]:c15(),["SharedCodec3354"]:c16(),["UpdateFulfillmentRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateFulfillmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
