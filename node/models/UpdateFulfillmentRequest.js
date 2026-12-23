import { d8796 as c0, d8794 as c3, d8795 as c4, d8793 as c6 } from '../descriptors/data/392.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9120 as c1, d9121 as c2 } from '../descriptors/data/411.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8674 as c5 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9641 as c7, d9642 as c8, d9643 as c9, d9644 as c10, d9645 as c11, d9646 as c12, d9647 as c13, d9648 as c14, d9649 as c15, d9650 as c16 } from '../descriptors/data/441.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8349 as c17 } from '../descriptors/data/354.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8349 as d8349 } from '../descriptors/data/354.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8349;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["SharedCodec1876"]:c1(),["SharedCodec1877"]:c2(),["SharedCodec2"]:c3(),["SharedCodec3"]:c4(),["SharedCodec3357"]:c5(),["SharedCodec3360"]:c6(),["SharedCodec3376"]:c7(),["SharedCodec3377"]:c8(),["SharedCodec3378"]:c9(),["SharedCodec3379"]:c10(),["SharedCodec3380"]:c11(),["SharedCodec3381"]:c12(),["SharedCodec3382"]:c13(),["SharedCodec3383"]:c14(),["SharedCodec3384"]:c15(),["SharedCodec3385"]:c16(),["UpdateFulfillmentRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateFulfillmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
