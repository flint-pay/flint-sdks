import { d8412 as c0, d8410 as c4, d8411 as c8 } from '../descriptors/data/376.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9150 as c1 } from '../descriptors/data/416.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c2 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10080 as c3, d10082 as c32 } from '../descriptors/data/470.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8528 as c5, d8529 as c6, d8540 as c15, d8541 as c16 } from '../descriptors/data/383.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8399 as c7 } from '../descriptors/data/375.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11412 as c9, d11413 as c10 } from '../descriptors/data/550.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9983 as c11, d9984 as c12, d9985 as c31 } from '../descriptors/data/464.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11389 as c13, d11390 as c14, d11393 as c27, d11394 as c28, d11395 as c29 } from '../descriptors/data/549.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8303 as c17, d8304 as c18, d8302 as c19 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9740 as c20, d9741 as c21, d9742 as c22 } from '../descriptors/data/448.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11418 as c23, d11419 as c24, d11420 as c25, d11421 as c26 } from '../descriptors/data/551.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11447 as c30 } from '../descriptors/data/553.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8059 as c33 } from '../descriptors/data/345.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8059 as d8059 } from '../descriptors/data/345.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8059;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["DeliverySelectionRecipientRequest"]:c1(),["MoneyValue"]:c2(),["SharedCodec164"]:c3(),["SharedCodec2"]:c4(),["SharedCodec227"]:c5(),["SharedCodec228"]:c6(),["SharedCodec2469"]:c7(),["SharedCodec3"]:c8(),["SharedCodec3004"]:c9(),["SharedCodec3005"]:c10(),["SharedCodec3023"]:c11(),["SharedCodec3024"]:c12(),["SharedCodec3110"]:c13(),["SharedCodec3111"]:c14(),["SharedCodec316"]:c15(),["SharedCodec317"]:c16(),["SharedCodec3192"]:c17(),["SharedCodec3193"]:c18(),["SharedCodec3194"]:c19(),["SharedCodec3232"]:c20(),["SharedCodec3233"]:c21(),["SharedCodec3235"]:c22(),["SharedCodec3339"]:c23(),["SharedCodec3340"]:c24(),["SharedCodec3341"]:c25(),["SharedCodec3342"]:c26(),["SharedCodec636"]:c27(),["SharedCodec637"]:c28(),["SharedCodec638"]:c29(),["SubscriptionBillingScheduleUpdateRequest"]:c30(),["SubscriptionDeliveryDestinationRequest"]:c31(),["SubscriptionDeliveryRequest"]:c32(),["UpdateSubscriptionRequest"]:c33()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateSubscriptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
