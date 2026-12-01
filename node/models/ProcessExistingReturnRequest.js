import { d9016 as c0, d9017 as c1 } from '../descriptors/data/408.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8315 as c2 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c3 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9018 as c4, d9019 as c5, d9020 as c6 } from '../descriptors/data/409.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11100 as c7 } from '../descriptors/data/532.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1668 as c8 } from '../descriptors/data/84.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11107 as c9, d11108 as c10, d11109 as c11, d11110 as c12, d11111 as c13 } from '../descriptors/data/533.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11024 as c14, d11025 as c15, d11027 as c16, d11028 as c24 } from '../descriptors/data/527.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10958 as c17, d10961 as c19, d10962 as c20, d10963 as c21 } from '../descriptors/data/523.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9128 as c18 } from '../descriptors/data/415.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11116 as c22, d11117 as c23 } from '../descriptors/data/534.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11029 as c25, d11030 as c26, d11031 as c27, d11032 as c28, d11033 as c29, d11034 as c30, d11035 as c31, d11036 as c33, d11037 as c34 } from '../descriptors/data/528.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9499 as c32 } from '../descriptors/data/437.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1668 as d1668 } from '../descriptors/data/84.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1668;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LineItemFulfillmentOriginRequestModel"]:c0(),["LineItemFulfillmentRequestModel"]:c1(),["MetadataRequest"]:c2(),["MoneyValue"]:c3(),["OrderDraftLineItemTaxCalculationRequestModel"]:c4(),["OrderDraftTaxComponentRequestModel"]:c5(),["OrderDraftTaxJurisdictionRequestModel"]:c6(),["ProcessExistingReturnLineItemRequest"]:c7(),["ProcessExistingReturnRequest"]:c8(),["ReturnProcessDecision"]:c9(),["ReturnProcessDispositionRequest"]:c10(),["ReturnProcessInspectionRequest"]:c11(),["ReturnProcessReceiptRequest"]:c12(),["ReturnProcessResolutionRequest"]:c13(),["ReturnReplacementLineItemRequest"]:c14(),["ReturnReplacementTaxRequest"]:c15(),["ReturnResolutionAdjustmentRequest"]:c16(),["ReturnSourceSystemRequest"]:c17(),["SharedCodec185"]:c18(),["SharedCodec2793"]:c19(),["SharedCodec2794"]:c20(),["SharedCodec2795"]:c21(),["SharedCodec2819"]:c22(),["SharedCodec2820"]:c23(),["SharedCodec2894"]:c24(),["SharedCodec2895"]:c25(),["SharedCodec2896"]:c26(),["SharedCodec2897"]:c27(),["SharedCodec2898"]:c28(),["SharedCodec2900"]:c29(),["SharedCodec2901"]:c30(),["SharedCodec2902"]:c31(),["SharedCodec464"]:c32(),["SharedCodec575"]:c33(),["SharedCodec576"]:c34()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeProcessExistingReturnRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
