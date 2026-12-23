import { d8796 as c0, d8794 as c3, d8783 as c7, d8795 as c8 } from '../descriptors/data/392.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9537 as c1 } from '../descriptors/data/434.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c2 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10590 as c4, d10592 as c32 } from '../descriptors/data/495.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8912 as c5, d8913 as c6, d8924 as c25, d8925 as c26 } from '../descriptors/data/400.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11931 as c9, d11932 as c10, d11936 as c21, d11937 as c22, d11938 as c23, d11939 as c24 } from '../descriptors/data/576.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10486 as c11, d10487 as c12, d10488 as c31 } from '../descriptors/data/489.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11908 as c13, d11909 as c14, d11912 as c27, d11913 as c28, d11914 as c29 } from '../descriptors/data/575.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8675 as c15, d8676 as c16, d8674 as c17 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10134 as c18, d10135 as c19, d10136 as c20 } from '../descriptors/data/466.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11965 as c30 } from '../descriptors/data/578.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8417 as c33 } from '../descriptors/data/360.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8417 as d8417 } from '../descriptors/data/360.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8417;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["DeliverySelectionRecipientRequest"]:c1(),["MoneyValue"]:c2(),["SharedCodec2"]:c3(),["SharedCodec200"]:c4(),["SharedCodec263"]:c5(),["SharedCodec264"]:c6(),["SharedCodec2643"]:c7(),["SharedCodec3"]:c8(),["SharedCodec3168"]:c9(),["SharedCodec3169"]:c10(),["SharedCodec3187"]:c11(),["SharedCodec3188"]:c12(),["SharedCodec3273"]:c13(),["SharedCodec3274"]:c14(),["SharedCodec3355"]:c15(),["SharedCodec3356"]:c16(),["SharedCodec3357"]:c17(),["SharedCodec3395"]:c18(),["SharedCodec3396"]:c19(),["SharedCodec3398"]:c20(),["SharedCodec3509"]:c21(),["SharedCodec3510"]:c22(),["SharedCodec3511"]:c23(),["SharedCodec3512"]:c24(),["SharedCodec359"]:c25(),["SharedCodec360"]:c26(),["SharedCodec690"]:c27(),["SharedCodec691"]:c28(),["SharedCodec692"]:c29(),["SubscriptionBillingScheduleUpdateRequest"]:c30(),["SubscriptionDeliveryDestinationRequest"]:c31(),["SubscriptionDeliveryRequest"]:c32(),["UpdateSubscriptionRequest"]:c33()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateSubscriptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
