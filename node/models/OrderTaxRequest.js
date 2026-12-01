import { d8758 as c0 } from '../descriptors/data/394.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9723 as c1 } from '../descriptors/data/447.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c2 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9727 as c3, d9728 as c4, d9729 as c5, d9730 as c6, d9731 as c7, d9732 as c8, d9733 as c9, d9734 as c10, d9735 as c11, d9736 as c12, d9737 as c13, d9738 as c14, d9739 as c15, d9740 as c16, d9741 as c17, d9742 as c18, d9743 as c19 } from '../descriptors/data/448.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9744 as c20, d9745 as c21, d9746 as c22, d9747 as c23, d9748 as c24, d9749 as c25, d9750 as c26, d9751 as c27, d9756 as c33, d9757 as c34 } from '../descriptors/data/449.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9330 as c28 } from '../descriptors/data/428.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8583 as c29, d8584 as c30 } from '../descriptors/data/384.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8585 as c31, d8586 as c32 } from '../descriptors/data/385.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9734 as d9734 } from '../descriptors/data/448.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9734;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["DeliveryChargeTaxCalculationRequestModel"]:c1(),["MoneyValue"]:c2(),["OrderTaxCalculationRequest"]:c3(),["OrderTaxComponentRequest"]:c4(),["OrderTaxExemptionRequest"]:c5(),["OrderTaxJurisdictionRequest"]:c6(),["OrderTaxLocationFullAddressRequest"]:c7(),["OrderTaxLocationPostalAddressRequest"]:c8(),["OrderTaxLocationRequest"]:c9(),["OrderTaxRequest"]:c10(),["SharedCodec2074"]:c11(),["SharedCodec2075"]:c12(),["SharedCodec2076"]:c13(),["SharedCodec2077"]:c14(),["SharedCodec2078"]:c15(),["SharedCodec2079"]:c16(),["SharedCodec2083"]:c17(),["SharedCodec2084"]:c18(),["SharedCodec2085"]:c19(),["SharedCodec2086"]:c20(),["SharedCodec2087"]:c21(),["SharedCodec2090"]:c22(),["SharedCodec2091"]:c23(),["SharedCodec2099"]:c24(),["SharedCodec2100"]:c25(),["SharedCodec2101"]:c26(),["SharedCodec2102"]:c27(),["SharedCodec211"]:c28(),["SharedCodec750"]:c29(),["SharedCodec751"]:c30(),["SharedCodec752"]:c31(),["SharedCodec753"]:c32(),["TaxComponentRequestModel"]:c33(),["TaxJurisdictionRequestModel"]:c34()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
