import { d9006 as c0, d9007 as c1 } from '../descriptors/data/407.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8310 as c2 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c3 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9008 as c4, d9009 as c5, d9010 as c6 } from '../descriptors/data/408.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11091 as c7 } from '../descriptors/data/531.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d1667 as c8 } from '../descriptors/data/84.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11098 as c9, d11099 as c10, d11100 as c11, d11101 as c12, d11102 as c13 } from '../descriptors/data/532.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11015 as c14, d11016 as c15, d11018 as c16, d11019 as c24 } from '../descriptors/data/526.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10949 as c17, d10952 as c19, d10953 as c20, d10954 as c21 } from '../descriptors/data/522.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9118 as c18 } from '../descriptors/data/414.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11107 as c22, d11108 as c23 } from '../descriptors/data/533.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11020 as c25, d11021 as c26, d11022 as c27, d11023 as c28, d11024 as c29, d11025 as c30, d11026 as c31, d11027 as c33, d11028 as c34 } from '../descriptors/data/527.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9490 as c32 } from '../descriptors/data/436.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d1667 as d1667 } from '../descriptors/data/84.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1667;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LineItemFulfillmentOriginRequestModel"]:c0(),["LineItemFulfillmentRequestModel"]:c1(),["MetadataRequest"]:c2(),["MoneyValue"]:c3(),["OrderDraftLineItemTaxCalculationRequestModel"]:c4(),["OrderDraftTaxComponentRequestModel"]:c5(),["OrderDraftTaxJurisdictionRequestModel"]:c6(),["ProcessExistingReturnLineItemRequest"]:c7(),["ProcessExistingReturnRequest"]:c8(),["ReturnProcessDecision"]:c9(),["ReturnProcessDispositionRequest"]:c10(),["ReturnProcessInspectionRequest"]:c11(),["ReturnProcessReceiptRequest"]:c12(),["ReturnProcessResolutionRequest"]:c13(),["ReturnReplacementLineItemRequest"]:c14(),["ReturnReplacementTaxRequest"]:c15(),["ReturnResolutionAdjustmentRequest"]:c16(),["ReturnSourceSystemRequest"]:c17(),["SharedCodec185"]:c18(),["SharedCodec2791"]:c19(),["SharedCodec2792"]:c20(),["SharedCodec2793"]:c21(),["SharedCodec2817"]:c22(),["SharedCodec2818"]:c23(),["SharedCodec2892"]:c24(),["SharedCodec2893"]:c25(),["SharedCodec2894"]:c26(),["SharedCodec2895"]:c27(),["SharedCodec2896"]:c28(),["SharedCodec2898"]:c29(),["SharedCodec2899"]:c30(),["SharedCodec2900"]:c31(),["SharedCodec463"]:c32(),["SharedCodec574"]:c33(),["SharedCodec575"]:c34()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeProcessExistingReturnRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
