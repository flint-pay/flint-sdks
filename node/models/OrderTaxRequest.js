import { d8739 as c0 } from '../descriptors/data/393.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9705 as c1 } from '../descriptors/data/446.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c2 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9709 as c3, d9710 as c4, d9711 as c5, d9712 as c6, d9713 as c7, d9714 as c8, d9715 as c9, d9716 as c10, d9717 as c11, d9718 as c12, d9719 as c13, d9720 as c14, d9721 as c15, d9722 as c16, d9723 as c17, d9724 as c18, d9725 as c19 } from '../descriptors/data/447.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9726 as c20, d9727 as c21, d9728 as c22, d9729 as c23, d9730 as c24, d9731 as c25, d9732 as c26, d9733 as c27, d9738 as c33, d9739 as c34 } from '../descriptors/data/448.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9311 as c28 } from '../descriptors/data/427.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8568 as c29, d8569 as c30, d8570 as c31 } from '../descriptors/data/384.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8571 as c32 } from '../descriptors/data/385.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9716 as d9716 } from '../descriptors/data/447.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9716;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["DeliveryChargeTaxCalculationRequestModel"]:c1(),["MoneyValue"]:c2(),["OrderTaxCalculationRequest"]:c3(),["OrderTaxComponentRequest"]:c4(),["OrderTaxExemptionRequest"]:c5(),["OrderTaxJurisdictionRequest"]:c6(),["OrderTaxLocationFullAddressRequest"]:c7(),["OrderTaxLocationPostalAddressRequest"]:c8(),["OrderTaxLocationRequest"]:c9(),["OrderTaxRequest"]:c10(),["SharedCodec2071"]:c11(),["SharedCodec2072"]:c12(),["SharedCodec2073"]:c13(),["SharedCodec2074"]:c14(),["SharedCodec2075"]:c15(),["SharedCodec2076"]:c16(),["SharedCodec2080"]:c17(),["SharedCodec2081"]:c18(),["SharedCodec2082"]:c19(),["SharedCodec2083"]:c20(),["SharedCodec2084"]:c21(),["SharedCodec2087"]:c22(),["SharedCodec2088"]:c23(),["SharedCodec2096"]:c24(),["SharedCodec2097"]:c25(),["SharedCodec2098"]:c26(),["SharedCodec2099"]:c27(),["SharedCodec211"]:c28(),["SharedCodec748"]:c29(),["SharedCodec749"]:c30(),["SharedCodec750"]:c31(),["SharedCodec751"]:c32(),["TaxComponentRequestModel"]:c33(),["TaxJurisdictionRequestModel"]:c34()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
