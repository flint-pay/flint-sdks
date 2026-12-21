import { d9403 as c0, d9404 as c1, d9400 as c21, d9401 as c23, d9402 as c24 } from '../descriptors/data/426.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8688 as c2, d8689 as c6 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c3 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10799 as c4 } from '../descriptors/data/508.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10808 as c5 } from '../descriptors/data/509.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8808 as c7 } from '../descriptors/data/393.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10853 as c8, d10854 as c9, d10855 as c10, d10856 as c11, d10857 as c12, d10858 as c13, d10859 as c14, d10860 as c15, d10861 as c16, d10862 as c17, d10863 as c19 } from '../descriptors/data/511.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10690 as c18 } from '../descriptors/data/502.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9408 as c20, d9409 as c22 } from '../descriptors/data/427.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10909 as c25, d10910 as c26, d10911 as c27 } from '../descriptors/data/513.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8610 as c28 } from '../descriptors/data/380.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8378 as c29 } from '../descriptors/data/355.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8378 as d8378 } from '../descriptors/data/355.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8378;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LineItemFulfillmentOriginRequestModel"]:c0(),["LineItemFulfillmentRequestModel"]:c1(),["MetadataRequest"]:c2(),["MoneyValue"]:c3(),["OrderCalculatedLineItemTaxRequest"]:c4(),["OrderLineItemModifierRequestModel"]:c5(),["SharedCodec3363"]:c6(),["SharedCodec3366"]:c7(),["SharedCodec3407"]:c8(),["SharedCodec3408"]:c9(),["SharedCodec3409"]:c10(),["SharedCodec3410"]:c11(),["SharedCodec3411"]:c12(),["SharedCodec3412"]:c13(),["SharedCodec3413"]:c14(),["SharedCodec3414"]:c15(),["SharedCodec3415"]:c16(),["SharedCodec3416"]:c17(),["SharedCodec3417"]:c18(),["SharedCodec3418"]:c19(),["SharedCodec552"]:c20(),["SharedCodec553"]:c21(),["SharedCodec554"]:c22(),["SharedCodec555"]:c23(),["SharedCodec556"]:c24(),["TaxCalculationRequestRequest"]:c25(),["TaxComponentRequestRequest"]:c26(),["TaxJurisdictionRequest"]:c27(),["TextModifierRequest"]:c28(),["UpdateLineItemRequest"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
