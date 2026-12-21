import { d8699 as c0, d8700 as c1, d8688 as c4, d8690 as c13, d8691 as c14, d8689 as c15 } from '../descriptors/data/386.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8701 as c2, d8713 as c16 } from '../descriptors/data/387.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9381 as c3, d9378 as c30, d9379 as c31, d9380 as c32 } from '../descriptors/data/425.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c5 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8939 as c6 } from '../descriptors/data/401.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9557 as c7 } from '../descriptors/data/435.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9516 as c8 } from '../descriptors/data/433.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11883 as c9, d11884 as c10, d11885 as c11, d11886 as c12, d11882 as c38 } from '../descriptors/data/574.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9066 as c17 } from '../descriptors/data/408.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11890 as c18, d11891 as c19, d11892 as c20, d11893 as c21 } from '../descriptors/data/575.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9408 as c22, d9409 as c24, d9410 as c27, d9411 as c28, d9412 as c29 } from '../descriptors/data/427.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9400 as c23, d9401 as c25, d9402 as c26 } from '../descriptors/data/426.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11898 as c33, d11899 as c34, d11900 as c35, d11901 as c36, d11903 as c37, d11906 as c39 } from '../descriptors/data/576.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8610 as c40 } from '../descriptors/data/380.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11908 as c41 } from '../descriptors/data/577.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8433 as c42 } from '../descriptors/data/360.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8433 as d8433 } from '../descriptors/data/360.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8433;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ImageInputFile"]:c0(),["ImageInputSourceURL"]:c1(),["ImageRequest"]:c2(),["InventoryRoutingSourceRequest"]:c3(),["MetadataRequest"]:c4(),["MoneyValue"]:c5(),["OrderLineItemTaxRequest"]:c6(),["SharedCodec222"]:c7(),["SharedCodec223"]:c8(),["SharedCodec3253"]:c9(),["SharedCodec3254"]:c10(),["SharedCodec3255"]:c11(),["SharedCodec3256"]:c12(),["SharedCodec3359"]:c13(),["SharedCodec3360"]:c14(),["SharedCodec3361"]:c15(),["SharedCodec3363"]:c16(),["SharedCodec3365"]:c17(),["SharedCodec3509"]:c18(),["SharedCodec3510"]:c19(),["SharedCodec3511"]:c20(),["SharedCodec3512"]:c21(),["SharedCodec552"]:c22(),["SharedCodec553"]:c23(),["SharedCodec554"]:c24(),["SharedCodec555"]:c25(),["SharedCodec556"]:c26(),["SharedCodec568"]:c27(),["SharedCodec569"]:c28(),["SharedCodec570"]:c29(),["SharedCodec662"]:c30(),["SharedCodec663"]:c31(),["SharedCodec664"]:c32(),["SharedCodec679"]:c33(),["SharedCodec680"]:c34(),["SharedCodec681"]:c35(),["SharedCodec682"]:c36(),["SubscriptionEndAfterCyclesRequest"]:c37(),["SubscriptionIntervalOptionRequest"]:c38(),["SubscriptionPlanChangeOptionRequest"]:c39(),["TextModifierRequest"]:c40(),["UpdateSubscriptionPlanLineItemRequest"]:c41(),["UpdateSubscriptionPlanRequest"]:c42()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateSubscriptionPlanRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
