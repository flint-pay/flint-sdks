import { d8783 as c0, d8781 as c4, d8782 as c8 } from '../descriptors/data/393.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9530 as c1 } from '../descriptors/data/434.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c2 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10573 as c3, d10575 as c32 } from '../descriptors/data/496.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8899 as c5, d8900 as c6, d8911 as c21, d8912 as c22 } from '../descriptors/data/400.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8770 as c7 } from '../descriptors/data/392.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11918 as c9, d11919 as c10, d11923 as c23, d11901 as c29 } from '../descriptors/data/577.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10475 as c11, d10476 as c12, d10477 as c31 } from '../descriptors/data/490.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11895 as c13, d11896 as c14, d11899 as c27, d11900 as c28 } from '../descriptors/data/576.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8662 as c15, d8663 as c16, d8661 as c17 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10127 as c18, d10128 as c19, d10129 as c20 } from '../descriptors/data/467.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11924 as c24, d11925 as c25, d11926 as c26 } from '../descriptors/data/578.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11952 as c30 } from '../descriptors/data/580.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8404 as c33 } from '../descriptors/data/359.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8404 as d8404 } from '../descriptors/data/359.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8404;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["DeliverySelectionRecipientRequest"]:c1(),["MoneyValue"]:c2(),["SharedCodec182"]:c3(),["SharedCodec2"]:c4(),["SharedCodec245"]:c5(),["SharedCodec246"]:c6(),["SharedCodec2614"]:c7(),["SharedCodec3"]:c8(),["SharedCodec3137"]:c9(),["SharedCodec3138"]:c10(),["SharedCodec3156"]:c11(),["SharedCodec3157"]:c12(),["SharedCodec3242"]:c13(),["SharedCodec3243"]:c14(),["SharedCodec3324"]:c15(),["SharedCodec3325"]:c16(),["SharedCodec3326"]:c17(),["SharedCodec3364"]:c18(),["SharedCodec3365"]:c19(),["SharedCodec3367"]:c20(),["SharedCodec342"]:c21(),["SharedCodec343"]:c22(),["SharedCodec3478"]:c23(),["SharedCodec3479"]:c24(),["SharedCodec3480"]:c25(),["SharedCodec3481"]:c26(),["SharedCodec672"]:c27(),["SharedCodec673"]:c28(),["SharedCodec674"]:c29(),["SubscriptionBillingScheduleUpdateRequest"]:c30(),["SubscriptionDeliveryDestinationRequest"]:c31(),["SubscriptionDeliveryRequest"]:c32(),["UpdateSubscriptionRequest"]:c33()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateSubscriptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
