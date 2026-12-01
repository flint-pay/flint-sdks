import { d58 as c0 } from '../descriptors/data/3.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9814 as c1 } from '../descriptors/data/452.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9852 as c2 } from '../descriptors/data/456.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10056 as c3, d10058 as c4, d10060 as c5, d10064 as c7, d10066 as c13, d10068 as c14, d10069 as c15, d10070 as c16 } from '../descriptors/data/469.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10076 as c6, d10077 as c8, d10075 as c18 } from '../descriptors/data/470.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9879 as c9, d9880 as c10, d9881 as c11, d9882 as c12 } from '../descriptors/data/459.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9986 as c17, d9987 as c19 } from '../descriptors/data/465.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d58 as d58 } from '../descriptors/data/3.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d58;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["BuyerCreateReturnPreviewRequest"]:c0(),["BuyerCreateReturnResolutionPreviewRequest"]:c1(),["BuyerReturnReplacementLineItemRequest"]:c2(),["CreateReturnEligibilityPreviewRequest"]:c3(),["ReturnEligibilityLineItemRequestModel"]:c4(),["ReturnEligibilitySelectionRequest"]:c5(),["ReturnResolutionLineItemRequest"]:c6(),["SharedCodec100"]:c7(),["SharedCodec101"]:c8(),["SharedCodec158"]:c9(),["SharedCodec159"]:c10(),["SharedCodec160"]:c11(),["SharedCodec161"]:c12(),["SharedCodec2782"]:c13(),["SharedCodec2784"]:c14(),["SharedCodec2785"]:c15(),["SharedCodec2786"]:c16(),["SharedCodec97"]:c17(),["SharedCodec98"]:c18(),["SharedCodec99"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeBuyerCreateReturnPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
