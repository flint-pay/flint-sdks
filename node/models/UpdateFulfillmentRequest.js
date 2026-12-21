import { d8811 as c0, d8809 as c3, d8810 as c4, d8808 as c6 } from '../descriptors/data/393.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9135 as c1, d9136 as c2 } from '../descriptors/data/412.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8689 as c5 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9664 as c7, d9665 as c8, d9666 as c9, d9667 as c10, d9668 as c11, d9669 as c12 } from '../descriptors/data/442.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9670 as c13, d9671 as c14, d9672 as c15, d9673 as c16 } from '../descriptors/data/443.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8366 as c17 } from '../descriptors/data/355.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8366 as d8366 } from '../descriptors/data/355.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8366;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["SharedCodec1882"]:c1(),["SharedCodec1883"]:c2(),["SharedCodec2"]:c3(),["SharedCodec3"]:c4(),["SharedCodec3363"]:c5(),["SharedCodec3366"]:c6(),["SharedCodec3382"]:c7(),["SharedCodec3383"]:c8(),["SharedCodec3384"]:c9(),["SharedCodec3385"]:c10(),["SharedCodec3386"]:c11(),["SharedCodec3387"]:c12(),["SharedCodec3388"]:c13(),["SharedCodec3389"]:c14(),["SharedCodec3390"]:c15(),["SharedCodec3391"]:c16(),["UpdateFulfillmentRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateFulfillmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
