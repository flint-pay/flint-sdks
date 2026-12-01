import { d410 as c0 } from '../descriptors/data/24.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9006 as c1, d9007 as c2 } from '../descriptors/data/407.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8310 as c3 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c4 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9008 as c5, d9009 as c6, d9010 as c7 } from '../descriptors/data/408.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11015 as c8, d11016 as c9, d11018 as c10, d11019 as c14, d11012 as c24, d11013 as c25, d11014 as c26 } from '../descriptors/data/526.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10067 as c11, d10068 as c12 } from '../descriptors/data/469.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9118 as c13 } from '../descriptors/data/414.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11020 as c15, d11021 as c16, d11022 as c17, d11023 as c18, d11024 as c19, d11025 as c20, d11026 as c21, d11027 as c22, d11028 as c23 } from '../descriptors/data/527.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11083 as c27, d11084 as c28 } from '../descriptors/data/530.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d410 as d410 } from '../descriptors/data/24.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d410;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnResolutionRequest"]:c0(),["LineItemFulfillmentOriginRequestModel"]:c1(),["LineItemFulfillmentRequestModel"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["OrderDraftLineItemTaxCalculationRequestModel"]:c5(),["OrderDraftTaxComponentRequestModel"]:c6(),["OrderDraftTaxJurisdictionRequestModel"]:c7(),["ReturnReplacementLineItemRequest"]:c8(),["ReturnReplacementTaxRequest"]:c9(),["ReturnResolutionAdjustmentRequest"]:c10(),["ReturnResolutionLineItemRequest"]:c11(),["SharedCodec101"]:c12(),["SharedCodec185"]:c13(),["SharedCodec2892"]:c14(),["SharedCodec2893"]:c15(),["SharedCodec2894"]:c16(),["SharedCodec2895"]:c17(),["SharedCodec2896"]:c18(),["SharedCodec2898"]:c19(),["SharedCodec2899"]:c20(),["SharedCodec2900"]:c21(),["SharedCodec574"]:c22(),["SharedCodec575"]:c23(),["SharedCodec577"]:c24(),["SharedCodec579"]:c25(),["SharedCodec580"]:c26(),["SharedCodec581"]:c27(),["SharedCodec582"]:c28()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnResolutionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
