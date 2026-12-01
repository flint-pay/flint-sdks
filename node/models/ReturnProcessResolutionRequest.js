import { d9006 as c0, d9007 as c1 } from '../descriptors/data/407.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8310 as c2 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c3 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9008 as c4, d9009 as c5, d9010 as c6 } from '../descriptors/data/408.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11102 as c7 } from '../descriptors/data/532.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11015 as c8, d11016 as c9, d11018 as c10, d11019 as c12 } from '../descriptors/data/526.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9118 as c11 } from '../descriptors/data/414.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11020 as c13, d11021 as c14, d11022 as c15, d11023 as c16, d11024 as c17, d11025 as c18, d11026 as c19, d11027 as c20, d11028 as c21 } from '../descriptors/data/527.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11102 as d11102 } from '../descriptors/data/532.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11102;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LineItemFulfillmentOriginRequestModel"]:c0(),["LineItemFulfillmentRequestModel"]:c1(),["MetadataRequest"]:c2(),["MoneyValue"]:c3(),["OrderDraftLineItemTaxCalculationRequestModel"]:c4(),["OrderDraftTaxComponentRequestModel"]:c5(),["OrderDraftTaxJurisdictionRequestModel"]:c6(),["ReturnProcessResolutionRequest"]:c7(),["ReturnReplacementLineItemRequest"]:c8(),["ReturnReplacementTaxRequest"]:c9(),["ReturnResolutionAdjustmentRequest"]:c10(),["SharedCodec185"]:c11(),["SharedCodec2892"]:c12(),["SharedCodec2893"]:c13(),["SharedCodec2894"]:c14(),["SharedCodec2895"]:c15(),["SharedCodec2896"]:c16(),["SharedCodec2898"]:c17(),["SharedCodec2899"]:c18(),["SharedCodec2900"]:c19(),["SharedCodec574"]:c20(),["SharedCodec575"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnProcessResolutionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
