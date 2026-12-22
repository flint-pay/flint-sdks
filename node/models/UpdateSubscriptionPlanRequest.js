import { d8682 as c0, d8683 as c1, d8673 as c4, d8675 as c13, d8676 as c14, d8674 as c15 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8684 as c2, d8698 as c16 } from '../descriptors/data/386.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9366 as c3, d9363 as c30, d9364 as c31, d9365 as c32 } from '../descriptors/data/424.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c5 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8923 as c6 } from '../descriptors/data/400.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9537 as c7 } from '../descriptors/data/434.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9501 as c8 } from '../descriptors/data/432.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11860 as c9, d11861 as c10, d11862 as c11, d11863 as c12, d11859 as c38 } from '../descriptors/data/572.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9050 as c17 } from '../descriptors/data/407.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11867 as c18, d11868 as c19, d11869 as c20, d11870 as c21 } from '../descriptors/data/573.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9393 as c22, d9394 as c24, d9395 as c27, d9396 as c28, d9397 as c29 } from '../descriptors/data/426.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9384 as c23, d9385 as c25, d9386 as c26 } from '../descriptors/data/425.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11875 as c33, d11876 as c34, d11877 as c35, d11878 as c36, d11880 as c37, d11883 as c39, d11885 as c41 } from '../descriptors/data/574.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8595 as c40 } from '../descriptors/data/379.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8416 as c42 } from '../descriptors/data/360.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8416 as d8416 } from '../descriptors/data/360.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8416;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ImageInputFile"]:c0(),["ImageInputSourceURL"]:c1(),["ImageRequest"]:c2(),["InventoryRoutingSourceRequest"]:c3(),["MetadataRequest"]:c4(),["MoneyValue"]:c5(),["OrderLineItemTaxRequest"]:c6(),["SharedCodec219"]:c7(),["SharedCodec220"]:c8(),["SharedCodec3250"]:c9(),["SharedCodec3251"]:c10(),["SharedCodec3252"]:c11(),["SharedCodec3253"]:c12(),["SharedCodec3356"]:c13(),["SharedCodec3357"]:c14(),["SharedCodec3358"]:c15(),["SharedCodec3360"]:c16(),["SharedCodec3362"]:c17(),["SharedCodec3506"]:c18(),["SharedCodec3507"]:c19(),["SharedCodec3508"]:c20(),["SharedCodec3509"]:c21(),["SharedCodec550"]:c22(),["SharedCodec551"]:c23(),["SharedCodec552"]:c24(),["SharedCodec553"]:c25(),["SharedCodec554"]:c26(),["SharedCodec566"]:c27(),["SharedCodec567"]:c28(),["SharedCodec568"]:c29(),["SharedCodec660"]:c30(),["SharedCodec661"]:c31(),["SharedCodec662"]:c32(),["SharedCodec677"]:c33(),["SharedCodec678"]:c34(),["SharedCodec679"]:c35(),["SharedCodec680"]:c36(),["SubscriptionEndAfterCyclesRequest"]:c37(),["SubscriptionIntervalOptionRequest"]:c38(),["SubscriptionPlanChangeOptionRequest"]:c39(),["TextModifierRequest"]:c40(),["UpdateSubscriptionPlanLineItemRequest"]:c41(),["UpdateSubscriptionPlanRequest"]:c42()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateSubscriptionPlanRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
