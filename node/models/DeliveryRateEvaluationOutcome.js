import { d706 as c0 } from '../descriptors/data/39.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d713 as c1 } from '../descriptors/data/40.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c2 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d2043 as c3, d2044 as c4, d2045 as c5, d2046 as c6, d2047 as c7, d2048 as c8 } from '../descriptors/data/101.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9057 as c9 } from '../descriptors/data/410.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9059 as c10, d9060 as c11, d9063 as c12 } from '../descriptors/data/411.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d706 as d706 } from '../descriptors/data/39.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d706;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryRateEvaluationOutcome"]:c0(),["DeliveryRateEvaluationWindow"]:c1(),["MoneyValue"]:c2(),["SharedCodec1101"]:c3(),["SharedCodec1102"]:c4(),["SharedCodec1103"]:c5(),["SharedCodec1104"]:c6(),["SharedCodec1105"]:c7(),["SharedCodec1106"]:c8(),["SharedCodec195"]:c9(),["SharedCodec197"]:c10(),["SharedCodec198"]:c11(),["SharedCodec201"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryRateEvaluationOutcome(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
