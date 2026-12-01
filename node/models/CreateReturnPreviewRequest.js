import { d10056 as c0, d10058 as c9, d10060 as c10, d10064 as c15, d10066 as c18, d10068 as c19, d10069 as c20, d10070 as c21 } from '../descriptors/data/469.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d399 as c1 } from '../descriptors/data/24.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11007 as c2 } from '../descriptors/data/526.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9016 as c3, d9017 as c4 } from '../descriptors/data/408.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c5 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9018 as c6, d9019 as c7, d9020 as c8 } from '../descriptors/data/409.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11024 as c11, d11025 as c12, d11027 as c13, d11028 as c22, d11017 as c30, d11018 as c31, d11019 as c34, d11021 as c35, d11020 as c36, d11022 as c37, d11023 as c38 } from '../descriptors/data/527.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10076 as c14, d10077 as c16, d10075 as c39 } from '../descriptors/data/470.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9128 as c17 } from '../descriptors/data/415.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11029 as c23, d11030 as c24, d11031 as c25, d11032 as c26, d11033 as c27, d11034 as c28, d11035 as c29, d11036 as c32, d11037 as c33 } from '../descriptors/data/528.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d399 as d399 } from '../descriptors/data/24.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d399;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnEligibilityPreviewRequest"]:c0(),["CreateReturnPreviewRequest"]:c1(),["CreateReturnResolutionPreviewRequest"]:c2(),["LineItemFulfillmentOriginRequestModel"]:c3(),["LineItemFulfillmentRequestModel"]:c4(),["MoneyValue"]:c5(),["OrderDraftLineItemTaxCalculationRequestModel"]:c6(),["OrderDraftTaxComponentRequestModel"]:c7(),["OrderDraftTaxJurisdictionRequestModel"]:c8(),["ReturnEligibilityLineItemRequestModel"]:c9(),["ReturnEligibilitySelectionRequest"]:c10(),["ReturnReplacementLineItemRequest"]:c11(),["ReturnReplacementTaxRequest"]:c12(),["ReturnResolutionAdjustmentRequest"]:c13(),["ReturnResolutionLineItemRequest"]:c14(),["SharedCodec100"]:c15(),["SharedCodec101"]:c16(),["SharedCodec185"]:c17(),["SharedCodec2782"]:c18(),["SharedCodec2784"]:c19(),["SharedCodec2785"]:c20(),["SharedCodec2786"]:c21(),["SharedCodec2894"]:c22(),["SharedCodec2895"]:c23(),["SharedCodec2896"]:c24(),["SharedCodec2897"]:c25(),["SharedCodec2898"]:c26(),["SharedCodec2900"]:c27(),["SharedCodec2901"]:c28(),["SharedCodec2902"]:c29(),["SharedCodec573"]:c30(),["SharedCodec574"]:c31(),["SharedCodec575"]:c32(),["SharedCodec576"]:c33(),["SharedCodec577"]:c34(),["SharedCodec578"]:c35(),["SharedCodec579"]:c36(),["SharedCodec580"]:c37(),["SharedCodec581"]:c38(),["SharedCodec98"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
