import { d8426 as c0, d8424 as c4, d8425 as c8 } from '../descriptors/data/376.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9169 as c1 } from '../descriptors/data/417.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c2 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10098 as c3, d10100 as c32 } from '../descriptors/data/471.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8543 as c5, d8544 as c6, d8555 as c15, d8556 as c16 } from '../descriptors/data/383.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8413 as c7 } from '../descriptors/data/375.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11434 as c9, d11435 as c10 } from '../descriptors/data/551.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10001 as c11, d10002 as c12, d10003 as c31 } from '../descriptors/data/465.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11411 as c13, d11412 as c14, d11415 as c27, d11416 as c28, d11417 as c29 } from '../descriptors/data/550.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8317 as c17, d8318 as c18, d8316 as c19 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9758 as c20, d9759 as c21, d9760 as c22 } from '../descriptors/data/449.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11440 as c23, d11441 as c24, d11442 as c25, d11443 as c26 } from '../descriptors/data/552.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11469 as c30 } from '../descriptors/data/554.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8073 as c33 } from '../descriptors/data/345.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8073 as d8073 } from '../descriptors/data/345.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8073;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["DeliverySelectionRecipientRequest"]:c1(),["MoneyValue"]:c2(),["SharedCodec164"]:c3(),["SharedCodec2"]:c4(),["SharedCodec227"]:c5(),["SharedCodec228"]:c6(),["SharedCodec2471"]:c7(),["SharedCodec3"]:c8(),["SharedCodec3006"]:c9(),["SharedCodec3007"]:c10(),["SharedCodec3025"]:c11(),["SharedCodec3026"]:c12(),["SharedCodec3112"]:c13(),["SharedCodec3113"]:c14(),["SharedCodec317"]:c15(),["SharedCodec318"]:c16(),["SharedCodec3194"]:c17(),["SharedCodec3195"]:c18(),["SharedCodec3196"]:c19(),["SharedCodec3234"]:c20(),["SharedCodec3235"]:c21(),["SharedCodec3237"]:c22(),["SharedCodec3343"]:c23(),["SharedCodec3344"]:c24(),["SharedCodec3345"]:c25(),["SharedCodec3346"]:c26(),["SharedCodec637"]:c27(),["SharedCodec638"]:c28(),["SharedCodec639"]:c29(),["SubscriptionBillingScheduleUpdateRequest"]:c30(),["SubscriptionDeliveryDestinationRequest"]:c31(),["SubscriptionDeliveryRequest"]:c32(),["UpdateSubscriptionRequest"]:c33()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateSubscriptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
