import { d8783 as c0, d8781 as c7, d8782 as c10 } from '../descriptors/data/393.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9530 as c1 } from '../descriptors/data/434.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8660 as c2 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8890 as c3, d8891 as c4, d8892 as c5 } from '../descriptors/data/399.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10573 as c6, d10575 as c33 } from '../descriptors/data/496.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8899 as c8, d8900 as c9, d8911 as c21, d8912 as c22, d8913 as c35 } from '../descriptors/data/400.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11891 as c11, d11892 as c12, d11893 as c15, d11894 as c16, d11895 as c17, d11896 as c18, d11897 as c19, d11898 as c20, d11899 as c23, d11900 as c24, d11888 as c31 } from '../descriptors/data/576.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10475 as c13, d10476 as c14, d10477 as c32 } from '../descriptors/data/490.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11901 as c25, d11902 as c26, d11903 as c27, d11904 as c28, d11905 as c29, d11906 as c30, d11907 as c34, d11908 as c36, d11909 as c37, d11910 as c38, d11911 as c39 } from '../descriptors/data/577.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11888 as d11888 } from '../descriptors/data/576.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11888;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["DeliverySelectionRecipientRequest"]:c1(),["MetadataRequest"]:c2(),["PromotionRefInputPromotionCode"]:c3(),["PromotionRefInputPromotionID"]:c4(),["PromotionRefRequest"]:c5(),["SharedCodec182"]:c6(),["SharedCodec2"]:c7(),["SharedCodec245"]:c8(),["SharedCodec246"]:c9(),["SharedCodec3"]:c10(),["SharedCodec3139"]:c11(),["SharedCodec3140"]:c12(),["SharedCodec3156"]:c13(),["SharedCodec3157"]:c14(),["SharedCodec3239"]:c15(),["SharedCodec3240"]:c16(),["SharedCodec3242"]:c17(),["SharedCodec3243"]:c18(),["SharedCodec3244"]:c19(),["SharedCodec3245"]:c20(),["SharedCodec342"]:c21(),["SharedCodec343"]:c22(),["SharedCodec672"]:c23(),["SharedCodec673"]:c24(),["SharedCodec674"]:c25(),["SharedCodec675"]:c26(),["SharedCodec676"]:c27(),["SharedCodec677"]:c28(),["SubscriptionBillingScheduleRequest"]:c29(),["SubscriptionBillingStartRequest"]:c30(),["SubscriptionCreatePreviewRequest"]:c31(),["SubscriptionDeliveryDestinationRequest"]:c32(),["SubscriptionDeliveryRequest"]:c33(),["SubscriptionOfferLineItemRequest"]:c34(),["SubscriptionPlanChangeLineItemRequest"]:c35(),["SubscriptionPromotionRequest"]:c36(),["SubscriptionServiceLocationRequest"]:c37(),["SubscriptionTaxRequest"]:c38(),["SubscriptionTermsRequest"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSubscriptionCreatePreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
