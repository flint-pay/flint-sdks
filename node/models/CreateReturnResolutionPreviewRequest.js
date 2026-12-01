import { d11007 as c0 } from '../descriptors/data/526.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9016 as c1, d9017 as c2 } from '../descriptors/data/408.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c3 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9018 as c4, d9019 as c5, d9020 as c6 } from '../descriptors/data/409.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11024 as c7, d11025 as c8, d11027 as c9, d11028 as c13, d11019 as c23, d11021 as c24, d11020 as c25, d11022 as c26, d11023 as c27 } from '../descriptors/data/527.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10076 as c10, d10077 as c11 } from '../descriptors/data/470.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9128 as c12 } from '../descriptors/data/415.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11029 as c14, d11030 as c15, d11031 as c16, d11032 as c17, d11033 as c18, d11034 as c19, d11035 as c20, d11036 as c21, d11037 as c22 } from '../descriptors/data/528.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11007 as d11007 } from '../descriptors/data/526.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11007;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnResolutionPreviewRequest"]:c0(),["LineItemFulfillmentOriginRequestModel"]:c1(),["LineItemFulfillmentRequestModel"]:c2(),["MoneyValue"]:c3(),["OrderDraftLineItemTaxCalculationRequestModel"]:c4(),["OrderDraftTaxComponentRequestModel"]:c5(),["OrderDraftTaxJurisdictionRequestModel"]:c6(),["ReturnReplacementLineItemRequest"]:c7(),["ReturnReplacementTaxRequest"]:c8(),["ReturnResolutionAdjustmentRequest"]:c9(),["ReturnResolutionLineItemRequest"]:c10(),["SharedCodec101"]:c11(),["SharedCodec185"]:c12(),["SharedCodec2894"]:c13(),["SharedCodec2895"]:c14(),["SharedCodec2896"]:c15(),["SharedCodec2897"]:c16(),["SharedCodec2898"]:c17(),["SharedCodec2900"]:c18(),["SharedCodec2901"]:c19(),["SharedCodec2902"]:c20(),["SharedCodec575"]:c21(),["SharedCodec576"]:c22(),["SharedCodec577"]:c23(),["SharedCodec578"]:c24(),["SharedCodec579"]:c25(),["SharedCodec580"]:c26(),["SharedCodec581"]:c27()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnResolutionPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
