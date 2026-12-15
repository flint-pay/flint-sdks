import { d8783 as c0, d8781 as c10, d8782 as c14 } from '../descriptors/data/393.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d462 as c1 } from '../descriptors/data/28.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9530 as c2 } from '../descriptors/data/434.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8660 as c3 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c4 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8894 as c5, d8890 as c6, d8891 as c7, d8892 as c8 } from '../descriptors/data/399.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10573 as c9, d10575 as c36 } from '../descriptors/data/496.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8899 as c11, d8900 as c12, d8911 as c25, d8912 as c26, d8913 as c38 } from '../descriptors/data/400.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8770 as c13 } from '../descriptors/data/392.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11891 as c15, d11892 as c16, d11893 as c19, d11894 as c20, d11895 as c21, d11896 as c22, d11897 as c23, d11898 as c24, d11899 as c27, d11900 as c28 } from '../descriptors/data/576.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10475 as c17, d10476 as c18, d10477 as c35 } from '../descriptors/data/490.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11901 as c29, d11902 as c30, d11903 as c31, d11904 as c32, d11905 as c33, d11906 as c34, d11907 as c37, d11908 as c39, d11909 as c40, d11910 as c41, d11911 as c42 } from '../descriptors/data/577.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d462 as d462 } from '../descriptors/data/28.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d462;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateSubscriptionRequest"]:c1(),["DeliverySelectionRecipientRequest"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["PlatformFeeRuleRequest"]:c5(),["PromotionRefInputPromotionCode"]:c6(),["PromotionRefInputPromotionID"]:c7(),["PromotionRefRequest"]:c8(),["SharedCodec182"]:c9(),["SharedCodec2"]:c10(),["SharedCodec245"]:c11(),["SharedCodec246"]:c12(),["SharedCodec2614"]:c13(),["SharedCodec3"]:c14(),["SharedCodec3139"]:c15(),["SharedCodec3140"]:c16(),["SharedCodec3156"]:c17(),["SharedCodec3157"]:c18(),["SharedCodec3239"]:c19(),["SharedCodec3240"]:c20(),["SharedCodec3242"]:c21(),["SharedCodec3243"]:c22(),["SharedCodec3244"]:c23(),["SharedCodec3245"]:c24(),["SharedCodec342"]:c25(),["SharedCodec343"]:c26(),["SharedCodec672"]:c27(),["SharedCodec673"]:c28(),["SharedCodec674"]:c29(),["SharedCodec675"]:c30(),["SharedCodec676"]:c31(),["SharedCodec677"]:c32(),["SubscriptionBillingScheduleRequest"]:c33(),["SubscriptionBillingStartRequest"]:c34(),["SubscriptionDeliveryDestinationRequest"]:c35(),["SubscriptionDeliveryRequest"]:c36(),["SubscriptionOfferLineItemRequest"]:c37(),["SubscriptionPlanChangeLineItemRequest"]:c38(),["SubscriptionPromotionRequest"]:c39(),["SubscriptionServiceLocationRequest"]:c40(),["SubscriptionTaxRequest"]:c41(),["SubscriptionTermsRequest"]:c42()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
