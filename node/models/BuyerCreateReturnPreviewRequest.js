import { d58 as c0 } from '../descriptors/data/2.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9805 as c1 } from '../descriptors/data/451.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9843 as c2 } from '../descriptors/data/455.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10047 as c3, d10049 as c4, d10051 as c5, d10055 as c7, d10057 as c13, d10059 as c14, d10060 as c15, d10061 as c16 } from '../descriptors/data/468.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10067 as c6, d10068 as c8, d10066 as c18 } from '../descriptors/data/469.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9871 as c9, d9872 as c10, d9873 as c11, d9874 as c12 } from '../descriptors/data/458.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9977 as c17, d9978 as c19 } from '../descriptors/data/464.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d58 as d58 } from '../descriptors/data/2.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d58;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["BuyerCreateReturnPreviewRequest"]:c0(),["BuyerCreateReturnResolutionPreviewRequest"]:c1(),["BuyerReturnReplacementLineItemRequest"]:c2(),["CreateReturnEligibilityPreviewRequest"]:c3(),["ReturnEligibilityLineItemRequestModel"]:c4(),["ReturnEligibilitySelectionRequest"]:c5(),["ReturnResolutionLineItemRequest"]:c6(),["SharedCodec100"]:c7(),["SharedCodec101"]:c8(),["SharedCodec158"]:c9(),["SharedCodec159"]:c10(),["SharedCodec160"]:c11(),["SharedCodec161"]:c12(),["SharedCodec2780"]:c13(),["SharedCodec2782"]:c14(),["SharedCodec2783"]:c15(),["SharedCodec2784"]:c16(),["SharedCodec97"]:c17(),["SharedCodec98"]:c18(),["SharedCodec99"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeBuyerCreateReturnPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
