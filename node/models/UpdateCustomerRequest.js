import { d8747 as c0, d8742 as c2, d8743 as c3 } from '../descriptors/data/393.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8710 as c1, d8711 as c4, d8712 as c12, d8713 as c13, d8714 as c14 } from '../descriptors/data/392.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8419 as c5, d8420 as c6 } from '../descriptors/data/376.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8312 as c7, d8313 as c8, d8311 as c9 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8756 as c10, d8757 as c11 } from '../descriptors/data/394.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d7994 as c15 } from '../descriptors/data/339.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d7994 as d7994 } from '../descriptors/data/339.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d7994;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DocumentTaxIDRequest"]:c0(),["MarketingConsentRequest"]:c1(),["SharedCodec1814"]:c2(),["SharedCodec1815"]:c3(),["SharedCodec1880"]:c4(),["SharedCodec2"]:c5(),["SharedCodec3"]:c6(),["SharedCodec3192"]:c7(),["SharedCodec3193"]:c8(),["SharedCodec3194"]:c9(),["SharedCodec3199"]:c10(),["SharedCodec3200"]:c11(),["SharedCodec3201"]:c12(),["SharedCodec3202"]:c13(),["SharedCodec3203"]:c14(),["UpdateCustomerRequest"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateCustomerRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
