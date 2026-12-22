import { d8796 as c0, d8794 as c4, d8783 as c7, d8795 as c8 } from '../descriptors/data/392.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9539 as c1 } from '../descriptors/data/434.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c2 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10591 as c3, d10593 as c32 } from '../descriptors/data/496.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8912 as c5, d8913 as c6, d8924 as c25, d8925 as c26 } from '../descriptors/data/400.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11932 as c9, d11933 as c10, d11937 as c21, d11938 as c22, d11939 as c23, d11940 as c24 } from '../descriptors/data/577.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10487 as c11, d10488 as c12, d10489 as c31 } from '../descriptors/data/490.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11909 as c13, d11910 as c14, d11913 as c27, d11914 as c28, d11915 as c29 } from '../descriptors/data/576.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8675 as c15, d8676 as c16, d8674 as c17 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10136 as c18, d10137 as c19, d10138 as c20 } from '../descriptors/data/467.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11966 as c30 } from '../descriptors/data/579.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8417 as c33 } from '../descriptors/data/360.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8417 as d8417 } from '../descriptors/data/360.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8417;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["DeliverySelectionRecipientRequest"]:c1(),["MoneyValue"]:c2(),["SharedCodec199"]:c3(),["SharedCodec2"]:c4(),["SharedCodec262"]:c5(),["SharedCodec263"]:c6(),["SharedCodec2644"]:c7(),["SharedCodec3"]:c8(),["SharedCodec3169"]:c9(),["SharedCodec3170"]:c10(),["SharedCodec3188"]:c11(),["SharedCodec3189"]:c12(),["SharedCodec3274"]:c13(),["SharedCodec3275"]:c14(),["SharedCodec3356"]:c15(),["SharedCodec3357"]:c16(),["SharedCodec3358"]:c17(),["SharedCodec3396"]:c18(),["SharedCodec3397"]:c19(),["SharedCodec3399"]:c20(),["SharedCodec3510"]:c21(),["SharedCodec3511"]:c22(),["SharedCodec3512"]:c23(),["SharedCodec3513"]:c24(),["SharedCodec358"]:c25(),["SharedCodec359"]:c26(),["SharedCodec688"]:c27(),["SharedCodec689"]:c28(),["SharedCodec690"]:c29(),["SubscriptionBillingScheduleUpdateRequest"]:c30(),["SubscriptionDeliveryDestinationRequest"]:c31(),["SubscriptionDeliveryRequest"]:c32(),["UpdateSubscriptionRequest"]:c33()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateSubscriptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
