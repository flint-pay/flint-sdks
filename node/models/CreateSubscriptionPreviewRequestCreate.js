import { d8783 as c0, d8781 as c8, d8782 as c11 } from '../descriptors/data/393.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d455 as c1 } from '../descriptors/data/28.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9530 as c2 } from '../descriptors/data/434.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8660 as c3 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8890 as c4, d8891 as c5, d8892 as c6 } from '../descriptors/data/399.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10573 as c7, d10575 as c34 } from '../descriptors/data/496.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8899 as c9, d8900 as c10, d8911 as c22, d8912 as c23, d8913 as c36 } from '../descriptors/data/400.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11891 as c12, d11892 as c13, d11893 as c16, d11894 as c17, d11895 as c18, d11896 as c19, d11897 as c20, d11898 as c21, d11899 as c24, d11900 as c25, d11888 as c32 } from '../descriptors/data/576.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10475 as c14, d10476 as c15, d10477 as c33 } from '../descriptors/data/490.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11901 as c26, d11902 as c27, d11903 as c28, d11904 as c29, d11905 as c30, d11906 as c31, d11907 as c35, d11908 as c37, d11909 as c38, d11910 as c39, d11911 as c40 } from '../descriptors/data/577.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d455 as d455 } from '../descriptors/data/28.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d455;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateSubscriptionPreviewRequestCreate"]:c1(),["DeliverySelectionRecipientRequest"]:c2(),["MetadataRequest"]:c3(),["PromotionRefInputPromotionCode"]:c4(),["PromotionRefInputPromotionID"]:c5(),["PromotionRefRequest"]:c6(),["SharedCodec182"]:c7(),["SharedCodec2"]:c8(),["SharedCodec245"]:c9(),["SharedCodec246"]:c10(),["SharedCodec3"]:c11(),["SharedCodec3139"]:c12(),["SharedCodec3140"]:c13(),["SharedCodec3156"]:c14(),["SharedCodec3157"]:c15(),["SharedCodec3239"]:c16(),["SharedCodec3240"]:c17(),["SharedCodec3242"]:c18(),["SharedCodec3243"]:c19(),["SharedCodec3244"]:c20(),["SharedCodec3245"]:c21(),["SharedCodec342"]:c22(),["SharedCodec343"]:c23(),["SharedCodec672"]:c24(),["SharedCodec673"]:c25(),["SharedCodec674"]:c26(),["SharedCodec675"]:c27(),["SharedCodec676"]:c28(),["SharedCodec677"]:c29(),["SubscriptionBillingScheduleRequest"]:c30(),["SubscriptionBillingStartRequest"]:c31(),["SubscriptionCreatePreviewRequest"]:c32(),["SubscriptionDeliveryDestinationRequest"]:c33(),["SubscriptionDeliveryRequest"]:c34(),["SubscriptionOfferLineItemRequest"]:c35(),["SubscriptionPlanChangeLineItemRequest"]:c36(),["SubscriptionPromotionRequest"]:c37(),["SubscriptionServiceLocationRequest"]:c38(),["SubscriptionTaxRequest"]:c39(),["SubscriptionTermsRequest"]:c40()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionPreviewRequestCreate(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
