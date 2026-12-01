import { d8758 as c0 } from '../descriptors/data/394.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c1 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10289 as c2 } from '../descriptors/data/482.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10297 as c3, d10299 as c11, d10307 as c25, d10308 as c26, d10309 as c27, d10310 as c28, d10311 as c29, d10312 as c30 } from '../descriptors/data/483.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9727 as c4, d9728 as c5, d9729 as c6, d9730 as c7, d9731 as c8, d9732 as c9, d9733 as c10, d9735 as c12, d9736 as c13, d9737 as c14, d9738 as c15, d9739 as c16, d9740 as c17, d9741 as c18, d9742 as c19, d9743 as c20 } from '../descriptors/data/448.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9744 as c21, d9745 as c22, d9746 as c23, d9747 as c24, d9756 as c37, d9757 as c38 } from '../descriptors/data/449.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9330 as c31 } from '../descriptors/data/428.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8583 as c32, d8584 as c33 } from '../descriptors/data/384.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8585 as c34, d8586 as c35 } from '../descriptors/data/385.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10385 as c36 } from '../descriptors/data/487.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10299 as d10299 } from '../descriptors/data/483.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10299;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["MoneyValue"]:c1(),["OrderChargeTaxAssignment"]:c2(),["OrderLineItemTaxAssignment"]:c3(),["OrderTaxCalculationRequest"]:c4(),["OrderTaxComponentRequest"]:c5(),["OrderTaxExemptionRequest"]:c6(),["OrderTaxJurisdictionRequest"]:c7(),["OrderTaxLocationFullAddressRequest"]:c8(),["OrderTaxLocationPostalAddressRequest"]:c9(),["OrderTaxLocationRequest"]:c10(),["OrderTaxUpdateRequest"]:c11(),["SharedCodec2074"]:c12(),["SharedCodec2075"]:c13(),["SharedCodec2076"]:c14(),["SharedCodec2077"]:c15(),["SharedCodec2078"]:c16(),["SharedCodec2079"]:c17(),["SharedCodec2083"]:c18(),["SharedCodec2084"]:c19(),["SharedCodec2085"]:c20(),["SharedCodec2086"]:c21(),["SharedCodec2087"]:c22(),["SharedCodec2090"]:c23(),["SharedCodec2091"]:c24(),["SharedCodec2103"]:c25(),["SharedCodec2104"]:c26(),["SharedCodec2105"]:c27(),["SharedCodec2106"]:c28(),["SharedCodec2107"]:c29(),["SharedCodec2108"]:c30(),["SharedCodec211"]:c31(),["SharedCodec750"]:c32(),["SharedCodec751"]:c33(),["SharedCodec752"]:c34(),["SharedCodec753"]:c35(),["TaxCalculationRequestModel"]:c36(),["TaxComponentRequestModel"]:c37(),["TaxJurisdictionRequestModel"]:c38()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxUpdateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
