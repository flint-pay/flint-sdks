import { d59 as c0 } from '../descriptors/data/3.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9814 as c1 } from '../descriptors/data/452.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9852 as c2 } from '../descriptors/data/456.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10056 as c3, d10058 as c4, d10060 as c5, d10066 as c12, d10068 as c13, d10069 as c14, d10070 as c15 } from '../descriptors/data/469.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10076 as c6, d10077 as c7, d10075 as c16 } from '../descriptors/data/470.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9879 as c8, d9880 as c9, d9881 as c10, d9882 as c11 } from '../descriptors/data/459.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d59 as d59 } from '../descriptors/data/3.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d59;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["BuyerCreateReturnPreviewRequestEligibility"]:c0(),["BuyerCreateReturnResolutionPreviewRequest"]:c1(),["BuyerReturnReplacementLineItemRequest"]:c2(),["CreateReturnEligibilityPreviewRequest"]:c3(),["ReturnEligibilityLineItemRequestModel"]:c4(),["ReturnEligibilitySelectionRequest"]:c5(),["ReturnResolutionLineItemRequest"]:c6(),["SharedCodec101"]:c7(),["SharedCodec158"]:c8(),["SharedCodec159"]:c9(),["SharedCodec160"]:c10(),["SharedCodec161"]:c11(),["SharedCodec2782"]:c12(),["SharedCodec2784"]:c13(),["SharedCodec2785"]:c14(),["SharedCodec2786"]:c15(),["SharedCodec98"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeBuyerCreateReturnPreviewRequestEligibility(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
