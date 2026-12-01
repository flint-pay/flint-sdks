import { d8748 as c0 } from '../descriptors/data/393.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9714 as c1 } from '../descriptors/data/446.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c2 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9718 as c3, d9719 as c4, d9720 as c5, d9721 as c6, d9722 as c7, d9723 as c8, d9724 as c9, d9725 as c10, d9726 as c11, d9727 as c12, d9728 as c13, d9729 as c14, d9730 as c15, d9731 as c16, d9732 as c17, d9733 as c18, d9734 as c19 } from '../descriptors/data/447.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9735 as c20, d9736 as c21, d9737 as c22, d9738 as c23, d9739 as c24, d9740 as c25, d9741 as c26, d9742 as c27, d9747 as c33, d9748 as c34 } from '../descriptors/data/448.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9320 as c28 } from '../descriptors/data/427.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8577 as c29, d8578 as c30, d8579 as c31 } from '../descriptors/data/384.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8580 as c32 } from '../descriptors/data/385.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9725 as d9725 } from '../descriptors/data/447.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9725;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["DeliveryChargeTaxCalculationRequestModel"]:c1(),["MoneyValue"]:c2(),["OrderTaxCalculationRequest"]:c3(),["OrderTaxComponentRequest"]:c4(),["OrderTaxExemptionRequest"]:c5(),["OrderTaxJurisdictionRequest"]:c6(),["OrderTaxLocationFullAddressRequest"]:c7(),["OrderTaxLocationPostalAddressRequest"]:c8(),["OrderTaxLocationRequest"]:c9(),["OrderTaxRequest"]:c10(),["SharedCodec2071"]:c11(),["SharedCodec2072"]:c12(),["SharedCodec2073"]:c13(),["SharedCodec2074"]:c14(),["SharedCodec2075"]:c15(),["SharedCodec2076"]:c16(),["SharedCodec2080"]:c17(),["SharedCodec2081"]:c18(),["SharedCodec2082"]:c19(),["SharedCodec2083"]:c20(),["SharedCodec2084"]:c21(),["SharedCodec2087"]:c22(),["SharedCodec2088"]:c23(),["SharedCodec2096"]:c24(),["SharedCodec2097"]:c25(),["SharedCodec2098"]:c26(),["SharedCodec2099"]:c27(),["SharedCodec211"]:c28(),["SharedCodec748"]:c29(),["SharedCodec749"]:c30(),["SharedCodec750"]:c31(),["SharedCodec751"]:c32(),["TaxComponentRequestModel"]:c33(),["TaxJurisdictionRequestModel"]:c34()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
