import { d8811 as c0, d8809 as c3, d8798 as c6, d8810 as c8 } from '../descriptors/data/393.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9559 as c1 } from '../descriptors/data/435.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c2 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10605 as c4, d10607 as c32 } from '../descriptors/data/497.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8928 as c5, d8929 as c7, d8940 as c25, d8941 as c26 } from '../descriptors/data/401.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11955 as c9, d11956 as c10, d11937 as c28, d11938 as c29 } from '../descriptors/data/579.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10507 as c11, d10508 as c12, d10509 as c31 } from '../descriptors/data/491.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11932 as c13, d11933 as c14, d11936 as c27 } from '../descriptors/data/578.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8690 as c15, d8691 as c16, d8689 as c17 } from '../descriptors/data/386.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10157 as c18, d10158 as c19, d10159 as c20 } from '../descriptors/data/468.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11960 as c21, d11961 as c22, d11962 as c23, d11963 as c24 } from '../descriptors/data/580.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11989 as c30 } from '../descriptors/data/582.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8434 as c33 } from '../descriptors/data/360.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8434 as d8434 } from '../descriptors/data/360.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8434;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["DeliverySelectionRecipientRequest"]:c1(),["MoneyValue"]:c2(),["SharedCodec2"]:c3(),["SharedCodec202"]:c4(),["SharedCodec264"]:c5(),["SharedCodec2646"]:c6(),["SharedCodec265"]:c7(),["SharedCodec3"]:c8(),["SharedCodec3172"]:c9(),["SharedCodec3173"]:c10(),["SharedCodec3191"]:c11(),["SharedCodec3192"]:c12(),["SharedCodec3277"]:c13(),["SharedCodec3278"]:c14(),["SharedCodec3359"]:c15(),["SharedCodec3360"]:c16(),["SharedCodec3361"]:c17(),["SharedCodec3399"]:c18(),["SharedCodec3400"]:c19(),["SharedCodec3402"]:c20(),["SharedCodec3513"]:c21(),["SharedCodec3514"]:c22(),["SharedCodec3515"]:c23(),["SharedCodec3516"]:c24(),["SharedCodec361"]:c25(),["SharedCodec362"]:c26(),["SharedCodec690"]:c27(),["SharedCodec691"]:c28(),["SharedCodec692"]:c29(),["SubscriptionBillingScheduleUpdateRequest"]:c30(),["SubscriptionDeliveryDestinationRequest"]:c31(),["SubscriptionDeliveryRequest"]:c32(),["UpdateSubscriptionRequest"]:c33()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateSubscriptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
