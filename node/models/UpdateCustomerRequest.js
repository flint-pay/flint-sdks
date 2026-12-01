import { d8738 as c0, d8733 as c2, d8734 as c3 } from '../descriptors/data/393.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8701 as c1, d8702 as c4, d8703 as c12, d8704 as c13, d8705 as c14 } from '../descriptors/data/392.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8410 as c5, d8411 as c6 } from '../descriptors/data/376.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8303 as c7, d8304 as c8, d8302 as c9 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8747 as c10, d8748 as c11 } from '../descriptors/data/394.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d7985 as c15 } from '../descriptors/data/338.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d7985 as d7985 } from '../descriptors/data/338.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d7985;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DocumentTaxIDRequest"]:c0(),["MarketingConsentRequest"]:c1(),["SharedCodec1814"]:c2(),["SharedCodec1815"]:c3(),["SharedCodec1880"]:c4(),["SharedCodec2"]:c5(),["SharedCodec3"]:c6(),["SharedCodec3192"]:c7(),["SharedCodec3193"]:c8(),["SharedCodec3194"]:c9(),["SharedCodec3199"]:c10(),["SharedCodec3200"]:c11(),["SharedCodec3201"]:c12(),["SharedCodec3202"]:c13(),["SharedCodec3203"]:c14(),["UpdateCustomerRequest"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateCustomerRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
