import { d10998 as c0 } from '../descriptors/data/525.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9006 as c1, d9007 as c2 } from '../descriptors/data/407.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c3 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9008 as c4, d9009 as c5, d9010 as c6 } from '../descriptors/data/408.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11015 as c7, d11016 as c8, d11018 as c9, d11019 as c13, d11010 as c23, d11012 as c24, d11011 as c25, d11013 as c26, d11014 as c27 } from '../descriptors/data/526.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10067 as c10, d10068 as c11 } from '../descriptors/data/469.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9118 as c12 } from '../descriptors/data/414.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11020 as c14, d11021 as c15, d11022 as c16, d11023 as c17, d11024 as c18, d11025 as c19, d11026 as c20, d11027 as c21, d11028 as c22 } from '../descriptors/data/527.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10998 as d10998 } from '../descriptors/data/525.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10998;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnResolutionPreviewRequest"]:c0(),["LineItemFulfillmentOriginRequestModel"]:c1(),["LineItemFulfillmentRequestModel"]:c2(),["MoneyValue"]:c3(),["OrderDraftLineItemTaxCalculationRequestModel"]:c4(),["OrderDraftTaxComponentRequestModel"]:c5(),["OrderDraftTaxJurisdictionRequestModel"]:c6(),["ReturnReplacementLineItemRequest"]:c7(),["ReturnReplacementTaxRequest"]:c8(),["ReturnResolutionAdjustmentRequest"]:c9(),["ReturnResolutionLineItemRequest"]:c10(),["SharedCodec101"]:c11(),["SharedCodec185"]:c12(),["SharedCodec2892"]:c13(),["SharedCodec2893"]:c14(),["SharedCodec2894"]:c15(),["SharedCodec2895"]:c16(),["SharedCodec2896"]:c17(),["SharedCodec2898"]:c18(),["SharedCodec2899"]:c19(),["SharedCodec2900"]:c20(),["SharedCodec574"]:c21(),["SharedCodec575"]:c22(),["SharedCodec576"]:c23(),["SharedCodec577"]:c24(),["SharedCodec578"]:c25(),["SharedCodec579"]:c26(),["SharedCodec580"]:c27()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnResolutionPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
