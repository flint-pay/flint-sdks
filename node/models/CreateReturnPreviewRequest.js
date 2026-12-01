import { d10047 as c0, d10049 as c9, d10051 as c10, d10055 as c15, d10057 as c18, d10059 as c19, d10060 as c20, d10061 as c21 } from '../descriptors/data/468.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d399 as c1 } from '../descriptors/data/24.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10998 as c2 } from '../descriptors/data/525.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9006 as c3, d9007 as c4 } from '../descriptors/data/407.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c5 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9008 as c6, d9009 as c7, d9010 as c8 } from '../descriptors/data/408.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11015 as c11, d11016 as c12, d11018 as c13, d11019 as c22, d11008 as c30, d11009 as c31, d11010 as c34, d11012 as c35, d11011 as c36, d11013 as c37, d11014 as c38 } from '../descriptors/data/526.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10067 as c14, d10068 as c16, d10066 as c39 } from '../descriptors/data/469.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9118 as c17 } from '../descriptors/data/414.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11020 as c23, d11021 as c24, d11022 as c25, d11023 as c26, d11024 as c27, d11025 as c28, d11026 as c29, d11027 as c32, d11028 as c33 } from '../descriptors/data/527.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d399 as d399 } from '../descriptors/data/24.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d399;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnEligibilityPreviewRequest"]:c0(),["CreateReturnPreviewRequest"]:c1(),["CreateReturnResolutionPreviewRequest"]:c2(),["LineItemFulfillmentOriginRequestModel"]:c3(),["LineItemFulfillmentRequestModel"]:c4(),["MoneyValue"]:c5(),["OrderDraftLineItemTaxCalculationRequestModel"]:c6(),["OrderDraftTaxComponentRequestModel"]:c7(),["OrderDraftTaxJurisdictionRequestModel"]:c8(),["ReturnEligibilityLineItemRequestModel"]:c9(),["ReturnEligibilitySelectionRequest"]:c10(),["ReturnReplacementLineItemRequest"]:c11(),["ReturnReplacementTaxRequest"]:c12(),["ReturnResolutionAdjustmentRequest"]:c13(),["ReturnResolutionLineItemRequest"]:c14(),["SharedCodec100"]:c15(),["SharedCodec101"]:c16(),["SharedCodec185"]:c17(),["SharedCodec2780"]:c18(),["SharedCodec2782"]:c19(),["SharedCodec2783"]:c20(),["SharedCodec2784"]:c21(),["SharedCodec2892"]:c22(),["SharedCodec2893"]:c23(),["SharedCodec2894"]:c24(),["SharedCodec2895"]:c25(),["SharedCodec2896"]:c26(),["SharedCodec2898"]:c27(),["SharedCodec2899"]:c28(),["SharedCodec2900"]:c29(),["SharedCodec572"]:c30(),["SharedCodec573"]:c31(),["SharedCodec574"]:c32(),["SharedCodec575"]:c33(),["SharedCodec576"]:c34(),["SharedCodec577"]:c35(),["SharedCodec578"]:c36(),["SharedCodec579"]:c37(),["SharedCodec580"]:c38(),["SharedCodec98"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
