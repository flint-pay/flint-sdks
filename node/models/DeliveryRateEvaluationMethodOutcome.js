import { d705 as c0, d706 as c1 } from '../descriptors/data/39.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d713 as c2 } from '../descriptors/data/40.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c3 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d2043 as c4, d2044 as c5, d2045 as c6, d2046 as c7, d2047 as c8, d2048 as c9 } from '../descriptors/data/101.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9057 as c10 } from '../descriptors/data/410.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9059 as c11, d9060 as c12, d9063 as c13 } from '../descriptors/data/411.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d705 as d705 } from '../descriptors/data/39.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d705;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryRateEvaluationMethodOutcome"]:c0(),["DeliveryRateEvaluationOutcome"]:c1(),["DeliveryRateEvaluationWindow"]:c2(),["MoneyValue"]:c3(),["SharedCodec1101"]:c4(),["SharedCodec1102"]:c5(),["SharedCodec1103"]:c6(),["SharedCodec1104"]:c7(),["SharedCodec1105"]:c8(),["SharedCodec1106"]:c9(),["SharedCodec195"]:c10(),["SharedCodec197"]:c11(),["SharedCodec198"]:c12(),["SharedCodec201"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryRateEvaluationMethodOutcome(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
