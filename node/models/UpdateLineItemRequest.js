import { d9403 as c0, d9404 as c1, d9400 as c21, d9401 as c23, d9402 as c24 } from '../descriptors/data/426.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8688 as c2, d8689 as c6 } from '../descriptors/data/386.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c3 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10798 as c4 } from '../descriptors/data/508.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10807 as c5 } from '../descriptors/data/509.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8808 as c7 } from '../descriptors/data/393.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10852 as c8, d10853 as c9, d10854 as c10, d10855 as c11, d10856 as c12, d10857 as c13, d10858 as c14, d10859 as c15, d10860 as c16, d10861 as c17, d10862 as c19 } from '../descriptors/data/511.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10689 as c18 } from '../descriptors/data/502.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9408 as c20, d9409 as c22 } from '../descriptors/data/427.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10908 as c25, d10909 as c26, d10910 as c27 } from '../descriptors/data/513.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8610 as c28 } from '../descriptors/data/380.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8378 as c29 } from '../descriptors/data/355.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8378 as d8378 } from '../descriptors/data/355.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8378;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LineItemFulfillmentOriginRequestModel"]:c0(),["LineItemFulfillmentRequestModel"]:c1(),["MetadataRequest"]:c2(),["MoneyValue"]:c3(),["OrderCalculatedLineItemTaxRequest"]:c4(),["OrderLineItemModifierRequestModel"]:c5(),["SharedCodec3361"]:c6(),["SharedCodec3364"]:c7(),["SharedCodec3405"]:c8(),["SharedCodec3406"]:c9(),["SharedCodec3407"]:c10(),["SharedCodec3408"]:c11(),["SharedCodec3409"]:c12(),["SharedCodec3410"]:c13(),["SharedCodec3411"]:c14(),["SharedCodec3412"]:c15(),["SharedCodec3413"]:c16(),["SharedCodec3414"]:c17(),["SharedCodec3415"]:c18(),["SharedCodec3416"]:c19(),["SharedCodec552"]:c20(),["SharedCodec553"]:c21(),["SharedCodec554"]:c22(),["SharedCodec555"]:c23(),["SharedCodec556"]:c24(),["TaxCalculationRequestRequest"]:c25(),["TaxComponentRequestRequest"]:c26(),["TaxJurisdictionRequest"]:c27(),["TextModifierRequest"]:c28(),["UpdateLineItemRequest"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
