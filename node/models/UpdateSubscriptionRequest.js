import { d8421 as c0, d8419 as c4, d8420 as c8 } from '../descriptors/data/376.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9159 as c1 } from '../descriptors/data/416.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c2 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10089 as c3, d10091 as c32 } from '../descriptors/data/470.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8537 as c5, d8538 as c6, d8549 as c15, d8550 as c16 } from '../descriptors/data/383.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8408 as c7 } from '../descriptors/data/375.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11423 as c9, d11424 as c10 } from '../descriptors/data/550.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9992 as c11, d9993 as c12, d9994 as c31 } from '../descriptors/data/464.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11400 as c13, d11401 as c14, d11404 as c27, d11405 as c28, d11406 as c29 } from '../descriptors/data/549.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8312 as c17, d8313 as c18, d8311 as c19 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9749 as c20, d9750 as c21, d9751 as c22 } from '../descriptors/data/448.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11429 as c23, d11430 as c24, d11431 as c25, d11432 as c26 } from '../descriptors/data/551.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11458 as c30 } from '../descriptors/data/553.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8068 as c33 } from '../descriptors/data/345.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8068 as d8068 } from '../descriptors/data/345.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8068;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["DeliverySelectionRecipientRequest"]:c1(),["MoneyValue"]:c2(),["SharedCodec164"]:c3(),["SharedCodec2"]:c4(),["SharedCodec227"]:c5(),["SharedCodec228"]:c6(),["SharedCodec2469"]:c7(),["SharedCodec3"]:c8(),["SharedCodec3004"]:c9(),["SharedCodec3005"]:c10(),["SharedCodec3023"]:c11(),["SharedCodec3024"]:c12(),["SharedCodec3110"]:c13(),["SharedCodec3111"]:c14(),["SharedCodec316"]:c15(),["SharedCodec317"]:c16(),["SharedCodec3192"]:c17(),["SharedCodec3193"]:c18(),["SharedCodec3194"]:c19(),["SharedCodec3232"]:c20(),["SharedCodec3233"]:c21(),["SharedCodec3235"]:c22(),["SharedCodec3339"]:c23(),["SharedCodec3340"]:c24(),["SharedCodec3341"]:c25(),["SharedCodec3342"]:c26(),["SharedCodec636"]:c27(),["SharedCodec637"]:c28(),["SharedCodec638"]:c29(),["SubscriptionBillingScheduleUpdateRequest"]:c30(),["SubscriptionDeliveryDestinationRequest"]:c31(),["SubscriptionDeliveryRequest"]:c32(),["UpdateSubscriptionRequest"]:c33()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateSubscriptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
