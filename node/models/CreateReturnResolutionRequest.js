import { d410 as c0 } from '../descriptors/data/24.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9016 as c1, d9017 as c2 } from '../descriptors/data/408.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8315 as c3 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c4 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9018 as c5, d9019 as c6, d9020 as c7 } from '../descriptors/data/409.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11024 as c8, d11025 as c9, d11027 as c10, d11028 as c14, d11021 as c24, d11022 as c25, d11023 as c26 } from '../descriptors/data/527.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10076 as c11, d10077 as c12 } from '../descriptors/data/470.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9128 as c13 } from '../descriptors/data/415.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11029 as c15, d11030 as c16, d11031 as c17, d11032 as c18, d11033 as c19, d11034 as c20, d11035 as c21, d11036 as c22, d11037 as c23 } from '../descriptors/data/528.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11092 as c27, d11093 as c28 } from '../descriptors/data/531.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d410 as d410 } from '../descriptors/data/24.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d410;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnResolutionRequest"]:c0(),["LineItemFulfillmentOriginRequestModel"]:c1(),["LineItemFulfillmentRequestModel"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["OrderDraftLineItemTaxCalculationRequestModel"]:c5(),["OrderDraftTaxComponentRequestModel"]:c6(),["OrderDraftTaxJurisdictionRequestModel"]:c7(),["ReturnReplacementLineItemRequest"]:c8(),["ReturnReplacementTaxRequest"]:c9(),["ReturnResolutionAdjustmentRequest"]:c10(),["ReturnResolutionLineItemRequest"]:c11(),["SharedCodec101"]:c12(),["SharedCodec185"]:c13(),["SharedCodec2894"]:c14(),["SharedCodec2895"]:c15(),["SharedCodec2896"]:c16(),["SharedCodec2897"]:c17(),["SharedCodec2898"]:c18(),["SharedCodec2900"]:c19(),["SharedCodec2901"]:c20(),["SharedCodec2902"]:c21(),["SharedCodec575"]:c22(),["SharedCodec576"]:c23(),["SharedCodec578"]:c24(),["SharedCodec580"]:c25(),["SharedCodec581"]:c26(),["SharedCodec582"]:c27(),["SharedCodec583"]:c28()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnResolutionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
