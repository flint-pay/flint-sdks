import { d8748 as c0 } from '../descriptors/data/393.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c1 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10280 as c2 } from '../descriptors/data/481.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10288 as c3, d10290 as c11, d10298 as c25, d10299 as c26, d10300 as c27, d10301 as c28, d10302 as c29, d10303 as c30 } from '../descriptors/data/482.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9718 as c4, d9719 as c5, d9720 as c6, d9721 as c7, d9722 as c8, d9723 as c9, d9724 as c10, d9726 as c12, d9727 as c13, d9728 as c14, d9729 as c15, d9730 as c16, d9731 as c17, d9732 as c18, d9733 as c19, d9734 as c20 } from '../descriptors/data/447.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9735 as c21, d9736 as c22, d9737 as c23, d9738 as c24, d9747 as c37, d9748 as c38 } from '../descriptors/data/448.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9320 as c31 } from '../descriptors/data/427.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8577 as c32, d8578 as c33, d8579 as c34 } from '../descriptors/data/384.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8580 as c35 } from '../descriptors/data/385.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10376 as c36 } from '../descriptors/data/486.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10290 as d10290 } from '../descriptors/data/482.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10290;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["MoneyValue"]:c1(),["OrderChargeTaxAssignment"]:c2(),["OrderLineItemTaxAssignment"]:c3(),["OrderTaxCalculationRequest"]:c4(),["OrderTaxComponentRequest"]:c5(),["OrderTaxExemptionRequest"]:c6(),["OrderTaxJurisdictionRequest"]:c7(),["OrderTaxLocationFullAddressRequest"]:c8(),["OrderTaxLocationPostalAddressRequest"]:c9(),["OrderTaxLocationRequest"]:c10(),["OrderTaxUpdateRequest"]:c11(),["SharedCodec2071"]:c12(),["SharedCodec2072"]:c13(),["SharedCodec2073"]:c14(),["SharedCodec2074"]:c15(),["SharedCodec2075"]:c16(),["SharedCodec2076"]:c17(),["SharedCodec2080"]:c18(),["SharedCodec2081"]:c19(),["SharedCodec2082"]:c20(),["SharedCodec2083"]:c21(),["SharedCodec2084"]:c22(),["SharedCodec2087"]:c23(),["SharedCodec2088"]:c24(),["SharedCodec2100"]:c25(),["SharedCodec2101"]:c26(),["SharedCodec2102"]:c27(),["SharedCodec2103"]:c28(),["SharedCodec2104"]:c29(),["SharedCodec2105"]:c30(),["SharedCodec211"]:c31(),["SharedCodec748"]:c32(),["SharedCodec749"]:c33(),["SharedCodec750"]:c34(),["SharedCodec751"]:c35(),["TaxCalculationRequestModel"]:c36(),["TaxComponentRequestModel"]:c37(),["TaxJurisdictionRequestModel"]:c38()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxUpdateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
