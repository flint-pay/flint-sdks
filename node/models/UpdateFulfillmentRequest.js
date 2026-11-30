import { d8412 as c0, d8410 as c3, d8411 as c4, d8409 as c6 } from '../descriptors/data/376.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8733 as c1, d8734 as c2 } from '../descriptors/data/393.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8302 as c5 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9250 as c7, d9251 as c8, d9252 as c9, d9253 as c10, d9254 as c11, d9255 as c12, d9256 as c13, d9257 as c14, d9258 as c15, d9259 as c16 } from '../descriptors/data/423.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d7994 as c17 } from '../descriptors/data/339.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d7994 as d7994 } from '../descriptors/data/339.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d7994;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["SharedCodec1814"]:c1(),["SharedCodec1815"]:c2(),["SharedCodec2"]:c3(),["SharedCodec3"]:c4(),["SharedCodec3194"]:c5(),["SharedCodec3197"]:c6(),["SharedCodec3213"]:c7(),["SharedCodec3214"]:c8(),["SharedCodec3215"]:c9(),["SharedCodec3216"]:c10(),["SharedCodec3217"]:c11(),["SharedCodec3218"]:c12(),["SharedCodec3219"]:c13(),["SharedCodec3220"]:c14(),["SharedCodec3221"]:c15(),["SharedCodec3222"]:c16(),["UpdateFulfillmentRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateFulfillmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
