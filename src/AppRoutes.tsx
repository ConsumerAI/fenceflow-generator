import { Routes, Route, useParams, useLocation } from 'react-router-dom';
import AskPicket from './components/AskPicket';
import { Helmet } from 'react-helmet-async';
import Index from './pages/Index';
import CityPage from './pages/[city]';
import NearMePage from './pages/fence-companies-near-me';
import CommercialHubPage from './pages/commercial-hub';
import SecurityFencingPage from './pages/security-fencing';
import FenceRepairCostGuidePage from './pages/fence-repair-cost-guide';
import VinylFenceCostGuidePage from './pages/vinyl-fence-cost-guide';
import WoodFenceCostGuidePage from './pages/wood-fence-cost-guide';
import ShermanAutomaticGatesPage from './pages/sherman-automatic-gates';
import NorthRichlandHillsFenceRepairPage from './pages/north-richland-hills-fence-repair';
import AutomaticGatesPage from './pages/automatic-gates';
import AccessControlHubPage from './pages/access-control-hub';
import ChainLinkFenceCostGuidePage from './pages/chain-link-fence-cost-guide';
import LewisvilleFenceRepairPage from './pages/lewisville-fence-repair';
import AluminumFenceCostGuidePage from './pages/aluminum-fence-cost-guide';
import MetalFenceCostGuidePage from './pages/metal-fence-cost-guide';
import KellerFenceRepairPage from './pages/keller-fence-repair';
import AllenFenceRepairPage from './pages/allen-fence-repair';
import PrivacyFenceCostGuidePage from './pages/privacy-fence-cost-guide';
import CedarFenceCostGuidePage from './pages/cedar-fence-cost-guide';
import IronFenceCostGuidePage from './pages/iron-fence-cost-guide';
import FenceInstallationCostGuidePage from './pages/fence-installation-cost-guide';
import HowToStainAFenceGuidePage from './pages/how-to-stain-a-fence-guide';
import FencePermitsDfwGuidePage from './pages/fence-permits-dfw-guide';
import CityFencePermitsPage from './pages/city-fence-permits';
import DallasAutomaticGatesPage from './pages/dallas-automatic-gates';
import ShermanCommercialFencingPage from './pages/sherman-commercial-fencing';
import PlanoCommercialFencingPage from './pages/plano-commercial-fencing';
import LewisvilleCommercialFencingPage from './pages/lewisville-commercial-fencing';
import FortWorthAutomaticGatesPage from './pages/fort-worth-automatic-gates';
import ShermanAccessControlPage from './pages/sherman-access-control';
import RedOakFenceRepairPage from './pages/red-oak-fence-repair';
import PrincetonFenceRepairPage from './pages/princeton-fence-repair';
import NorthRichlandHillsCommercialFencingPage from './pages/north-richland-hills-commercial-fencing';
import SaginawFenceRepairPage from './pages/saginaw-fence-repair';
import SangerFenceRepairPage from './pages/sanger-fence-repair';
import CarrolltonFenceRepairPage from './pages/carrollton-fence-repair';
import ArgyleFenceRepairPage from './pages/argyle-fence-repair';
import ColleyvilleFenceRepairPage from './pages/colleyville-fence-repair';
import GrandPrairieFenceRepairPage from './pages/grand-prairie-fence-repair';
import MidlothianFenceRepairPage from './pages/midlothian-fence-repair';
import WhiteSettlementFenceRepairPage from './pages/white-settlement-fence-repair';
import RedOakAutomaticGatesPage from './pages/red-oak-automatic-gates';
import ColleyvilleAutomaticGatesPage from './pages/colleyville-automatic-gates';
import FriscoCommercialFencingPage from './pages/frisco-commercial-fencing';
import FlowerMoundAutomaticGatesPage from './pages/flower-mound-automatic-gates';
import SouthlakeFenceRepairPage from './pages/southlake-fence-repair';
import AledoAutomaticGatesPage from './pages/aledo-automatic-gates';
import NorthRichlandHillsAutomaticGatesPage from './pages/north-richland-hills-automatic-gates';
import TheColonyCommercialFencingPage from './pages/the-colony-commercial-fencing';
import SouthlakeCommercialFencingPage from './pages/southlake-commercial-fencing';
import RoanokeFenceRepairPage from './pages/roanoke-fence-repair';
import MesquiteFenceRepairPage from './pages/mesquite-fence-repair';
import ArgyleCommercialFencingPage from './pages/argyle-commercial-fencing';
import RoyseCityFenceRepairPage from './pages/royse-city-fence-repair';
import ShermanFenceRepairPage from './pages/sherman-fence-repair';
import GrapevineAutomaticGatesPage from './pages/grapevine-automatic-gates';
import BridgeportFenceRepairPage from './pages/bridgeport-fence-repair';
import GainesvilleCommercialFencingPage from './pages/gainesville-commercial-fencing';
import GrandPrairieAutomaticGatesPage from './pages/grand-prairie-automatic-gates';
import LakeWorthAutomaticGatesPage from './pages/lake-worth-automatic-gates';
import FarmersBranchCommercialFencingPage from './pages/farmers-branch-commercial-fencing';
import RockwallFenceRepairPage from './pages/rockwall-fence-repair';
import ArgyleAutomaticGatesPage from './pages/argyle-automatic-gates';
import RiverOaksFenceRepairPage from './pages/river-oaks-fence-repair';
import DentonFenceRepairPage from './pages/denton-fence-repair';
import MansfieldAutomaticGatesPage from './pages/mansfield-automatic-gates';
import GarlandAutomaticGatesPage from './pages/garland-automatic-gates';
import RowlettCommercialFencingPage from './pages/rowlett-commercial-fencing';
import CleburneFenceRepairPage from './pages/cleburne-fence-repair';
import ProsperFenceRepairPage from './pages/prosper-fence-repair';
import AledoFenceRepairPage from './pages/aledo-fence-repair';
import LucasAutomaticGatesPage from './pages/lucas-automatic-gates';
import FairviewCommercialFencingPage from './pages/fairview-commercial-fencing';
import CoppellAutomaticGatesPage from './pages/coppell-automatic-gates';
import SachseAutomaticGatesPage from './pages/sachse-automatic-gates';
import BenbrookFenceRepairPage from './pages/benbrook-fence-repair';
import CarrolltonAutomaticGatesPage from './pages/carrollton-automatic-gates';
import DenisonFenceRepairPage from './pages/denison-fence-repair';
import IrvingAutomaticGatesPage from './pages/irving-automatic-gates';
import RanchFarmFencingGuidePage from './pages/ranch-farm-fencing-guide';
import SouthlakeAutomaticGatesPage from './pages/southlake-automatic-gates';
import FortWorthCommercialFencingPage from './pages/fort-worth-commercial-fencing';
import HutchinsCommercialFencingPage from './pages/hutchins-commercial-fencing';
import SaginawCommercialFencingPage from './pages/saginaw-commercial-fencing';
import CarrolltonCommercialFencingPage from './pages/carrollton-commercial-fencing';
import SaginawAccessControlPage from './pages/saginaw-access-control';
import SeagovilleFenceRepairPage from './pages/seagoville-fence-repair';
import ForestHillAutomaticGatesPage from './pages/forest-hill-automatic-gates';
import KellerAutomaticGatesPage from './pages/keller-automatic-gates';
import PlanoAutomaticGatesPage from './pages/plano-automatic-gates';
import WhiteSettlementAutomaticGatesPage from './pages/white-settlement-automatic-gates';
import EulessAutomaticGatesPage from './pages/euless-automatic-gates';
import BenbrookCommercialFencingPage from './pages/benbrook-commercial-fencing';
import GrandPrairieCommercialFencingPage from './pages/grand-prairie-commercial-fencing';
import RepairOrReplaceFenceGuidePage from './pages/repair-or-replace-fence-guide';
import HowOftenStainCedarFenceGuidePage from './pages/how-often-stain-cedar-fence-guide';
import CedarVsPineFenceGuidePage from './pages/cedar-vs-pine-fence-guide';
import TexasPoolFenceCodeGuidePage from './pages/texas-pool-fence-code-guide';
import GateInstallationCostGuidePage from './pages/gate-installation-cost-guide';
import FenceRemovalCostGuidePage from './pages/fence-removal-cost-guide';
import ServicePage from './pages/[service]';
import CityServicePage from './components/CityServicePage';
import NotFound from './pages/NotFound';
import ScrollToTop from './components/ScrollToTop';
import PrivacyPolicyPage from './pages/privacy-policy';
import TermsAndConditionsPage from './pages/terms-and-conditions';
import EmbedPage from './pages/embed';
import EmbedEstimatePage from './pages/embed-estimate';
import EmbedPermitCheckerPage from './pages/embed-permit-checker';
import EmbedRepairReplacePage from './pages/embed-repair-or-replace';
import ToolsPermitCheckerPage from './pages/tools-permit-checker';
import ToolsRepairReplacePage from './pages/tools-repair-or-replace';
import EmbedPoolCompliancePage from './pages/embed-pool-compliance';
import EmbedStainSchedulePage from './pages/embed-stain-schedule';
import ToolsPoolCompliancePage from './pages/tools-pool-compliance';
import ToolsStainSchedulePage from './pages/tools-stain-schedule';
import EmbedsDirectoryPage from './pages/embeds';
import LpEstimatePage from './pages/lp-estimate';
import LpEstimateBPage from './pages/lp-estimate-b';
import FenceCalculatorPage from './pages/fence-calculator';
import WhiteSettlementFenceStainingPage from './pages/white-settlement-fence-staining';
import EvermanFenceStainingPage from './pages/everman-fence-staining';
import ArlingtonAutomaticGatesPage from './pages/arlington-automatic-gates';
import RockwallAutomaticGatesPage from './pages/rockwall-automatic-gates';
import TrophyClubAutomaticGatesPage from './pages/trophy-club-automatic-gates';
import McKinneyFenceRepairPage from './pages/mckinney-fence-repair';
import FarmersBranchFenceRepairPage from './pages/farmers-branch-fence-repair';
import WaxahachieFenceRepairPage from './pages/waxahachie-fence-repair';
import ForneyFenceRepairPage from './pages/forney-fence-repair';
import DecaturAutomaticGatesPage from './pages/decatur-automatic-gates';
import RoyseCityCommercialFencingPage from './pages/royse-city-commercial-fencing';
import RiverOaksCommercialFencingPage from './pages/river-oaks-commercial-fencing';
import HaltomCityFenceRepairPage from './pages/haltom-city-fence-repair';
import DallasCommercialFencingPage from './pages/dallas-commercial-fencing';
import KennedaleAutomaticGatesPage from './pages/kennedale-automatic-gates';
import SaginawAutomaticGatesPage from './pages/saginaw-automatic-gates';
import RoanokeAccessControlPage from './pages/roanoke-access-control';
import GarlandFenceRepairPage from './pages/garland-fence-repair';
import DentonAccessControlPage from './pages/denton-access-control';
import FarmersBranchAutomaticGatesPage from './pages/farmers-branch-automatic-gates';
import FriscoAccessControlPage from './pages/frisco-access-control';
import BurlesonAutomaticGatesPage from './pages/burleson-automatic-gates';
import SpringtownCommercialFencingPage from './pages/springtown-commercial-fencing';
import DallasAccessControlPage from './pages/dallas-access-control';
import DecaturCommercialFencingPage from './pages/decatur-commercial-fencing';
import FortWorthAccessControlPage from './pages/fort-worth-access-control';
import GranburyAutomaticGatesPage from './pages/granbury-automatic-gates';
import BedfordFenceRepairPage from './pages/bedford-fence-repair';
import RockwallCommercialFencingPage from './pages/rockwall-commercial-fencing';
import AnnaFenceRepairPage from './pages/anna-fence-repair';
import EvermanAutomaticGatesPage from './pages/everman-automatic-gates';
import MesquiteCommercialFencingPage from './pages/mesquite-commercial-fencing';
import AnnaFenceStainingPage from './pages/anna-fence-staining';
import FateFenceRepairPage from './pages/fate-fence-repair';
import JoshuaAutomaticGatesPage from './pages/joshua-automatic-gates';
import RowlettFenceRepairPage from './pages/rowlett-fence-repair';
import SpringtownAutomaticGatesPage from './pages/springtown-automatic-gates';
import RoanokeAutomaticGatesPage from './pages/roanoke-automatic-gates';
import DecaturFenceRepairPage from './pages/decatur-fence-repair';
import CleburneAutomaticGatesPage from './pages/cleburne-automatic-gates';
import MckinneyAutomaticGatesPage from './pages/mckinney-automatic-gates';
import RiverOaksAutomaticGatesPage from './pages/river-oaks-automatic-gates';
import GrapevineFenceRepairPage from './pages/grapevine-fence-repair';
import HurstFenceRepairPage from './pages/hurst-fence-repair';
import IrvingFenceRepairPage from './pages/irving-fence-repair';
import GranburyFenceRepairPage from './pages/granbury-fence-repair';
import PlanoFenceRepairPage from './pages/plano-fence-repair';
import ProsperAutomaticGatesPage from './pages/prosper-automatic-gates';
import RiverOaksFenceStainingPage from './pages/river-oaks-fence-staining';
import HaltomCityFenceStainingPage from './pages/haltom-city-fence-staining';
import KennedaleFenceStainingPage from './pages/kennedale-fence-staining';
import RiverOaksAccessControlPage from './pages/river-oaks-access-control';
import BenbrookFenceStainingPage from './pages/benbrook-fence-staining';
import FriscoFenceRepairPage from './pages/frisco-fence-repair';
import MelissaFenceStainingPage from './pages/melissa-fence-staining';
import BurlesonCommercialFencingPage from './pages/burleson-commercial-fencing';
import AzleFenceRepairPage from './pages/azle-fence-repair';
import EulessFenceRepairPage from './pages/euless-fence-repair';
import BurlesonFenceRepairPage from './pages/burleson-fence-repair';
import CrowleyFenceRepairPage from './pages/crowley-fence-repair';
import RichardsonAutomaticGatesPage from './pages/richardson-automatic-gates';
import CrowleyFenceStainingPage from './pages/crowley-fence-staining';
import SeagovilleFenceStainingPage from './pages/seagoville-fence-staining';
import WataugaFenceStainingPage from './pages/watauga-fence-staining';
import IrvingCommercialFencingPage from './pages/irving-commercial-fencing';
import RichardsonCommercialFencingPage from './pages/richardson-commercial-fencing';
import HurstAutomaticGatesPage from './pages/hurst-automatic-gates';
import AledoFenceStainingPage from './pages/aledo-fence-staining';
import MidlothianAutomaticGatesPage from './pages/midlothian-automatic-gates';
import MurphyAutomaticGatesPage from './pages/murphy-automatic-gates';
import NorthRichlandHillsFenceStainingPage from './pages/north-richland-hills-fence-staining';
import AllenCommercialFencingPage from './pages/allen-commercial-fencing';
import MesquiteAutomaticGatesPage from './pages/mesquite-automatic-gates';
import SunnyvaleAutomaticGatesPage from './pages/sunnyvale-automatic-gates';
import WaxahachieAutomaticGatesPage from './pages/waxahachie-automatic-gates';
import BedfordAutomaticGatesPage from './pages/bedford-automatic-gates';
import CelinaFenceStainingPage from './pages/celina-fence-staining';
import DentonAutomaticGatesPage from './pages/denton-automatic-gates';
import JoshuaFenceRepairPage from './pages/joshua-fence-repair';
import MansfieldFenceRepairPage from './pages/mansfield-fence-repair';
import BenbrookAutomaticGatesPage from './pages/benbrook-automatic-gates';
import GlennHeightsFenceRepairPage from './pages/glenn-heights-fence-repair';
import GreenvilleAutomaticGatesPage from './pages/greenville-automatic-gates';
import MckinneyCommercialFencingPage from './pages/mckinney-commercial-fencing';
import GreenvilleFenceRepairPage from './pages/greenville-fence-repair';
import EulessFenceStainingPage from './pages/euless-fence-staining';
import ProsperCommercialFencingPage from './pages/prosper-commercial-fencing';
import DentonCommercialFencingPage from './pages/denton-commercial-fencing';
import MckinneyAccessControlPage from './pages/mckinney-access-control';
import HurstFenceStainingPage from './pages/hurst-fence-staining';
import ArlingtonFenceRepairPage from './pages/arlington-fence-repair';
import MurphyFenceRepairPage from './pages/murphy-fence-repair';
import RichardsonFenceRepairPage from './pages/richardson-fence-repair';
import WylieFenceRepairPage from './pages/wylie-fence-repair';
import CelinaCommercialFencingPage from './pages/celina-commercial-fencing';
import LucasCommercialFencingPage from './pages/lucas-commercial-fencing';
import WylieAutomaticGatesPage from './pages/wylie-automatic-gates';
import ArlingtonCommercialFencingPage from './pages/arlington-commercial-fencing';
import GainesvilleAutomaticGatesPage from './pages/gainesville-automatic-gates';
import WylieCommercialFencingPage from './pages/wylie-commercial-fencing';
import ColleyvilleCommercialFencingPage from './pages/colleyville-commercial-fencing';
import SaginawFenceStainingPage from './pages/saginaw-fence-staining';
import FriscoAutomaticGatesPage from './pages/frisco-automatic-gates';
import HoustonPage from './pages/houston';
import HoustonResidentialFencingPage from './pages/houston-residential-fencing';
import HoustonFencePermitsPage from './pages/houston-fence-permits';
import HoustonCommercialFencingPage from './pages/houston-commercial-fencing';
import HoustonAutomaticGatesPage from './pages/houston-automatic-gates';
import HoustonAccessControlPage from './pages/houston-access-control';
import { serviceRouteMap } from './lib/routes';
import { isCityValid } from './lib/cities';
import { ServiceType } from './lib/types';

// Wrapper component to handle dynamic CityServicePage routing
const CityServicePageWrapper = () => {
  const { city, service } = useParams();
  if (!city || !service) return <NotFound />;

  // Validate city
  if (!isCityValid(city)) return <NotFound />;

  // Format the service parameter to match the serviceRouteMap keys
  const formattedService = service.toLowerCase().replace(/\s+/g, '-');

  // Convert URL slugs back to proper format
  const serviceType = serviceRouteMap[formattedService];

  if (!serviceType) return <NotFound />;

  // Pass both city and service as props
  return <CityServicePage city={city} service={formattedService} />;
};

/**
 * The full route tree, shared by the browser app (App.tsx, BrowserRouter)
 * and the build-time prerenderer (entry-server.tsx, StaticRouter).
 */
// Ask Picket rides on every regular page and never on the embed
// routes, whose whole point is a bare tool inside someone else's
// page. The panel itself ships behind the PICKET_CHAT_LIVE flag
// in src/lib/picketChat.ts.
const AskPicketMount = () => {
  const { pathname } = useLocation();
  if (pathname.startsWith('/embed')) return null;
  return <AskPicket />;
};

function AppRoutes() {
  // Debug function to log route registration during development
  const logRoute = (path: string, component: string) => {
    console.log(`Registered route: ${path} => ${component}`);
    return path;
  };

  return (
    <>
      {/* Hotjar Tracking Code */}
      <Helmet>
        <script>
          {`
            (function(h,o,t,j,a,r){
                h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
                h._hjSettings={hjid:6374569,hjsv:6};
                a=o.getElementsByTagName('head')[0];
                r=o.createElement('script');r.async=1;
                r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
                a.appendChild(r);
            })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
          `}
        </script>
      </Helmet>
      <ScrollToTop />
      <Routes>
        {/* Home Page */}
        <Route path={logRoute("/", "Index")} element={<Index />} />

        {/* Embeddable estimate widget: webmaster page and the chromeless
            iframe endpoint (Nov 30, 2026). Static routes, registered
            ahead of the dynamic city routes they could otherwise shadow. */}
        <Route path={logRoute("/embed", "EmbedPage")} element={<EmbedPage />} />
        <Route path={logRoute("/embed/estimate", "EmbedEstimatePage")} element={<EmbedEstimatePage />} />

        {/* Embeddable tools wave 1 (Dec 1, 2026): the permit checker and
            the repair or replace checker, each with a chromeless iframe
            endpoint and a full landing page, plus the tools directory.
            Static routes, registered ahead of the dynamic routes for the
            same reason as the estimate widget. */}
        <Route path={logRoute("/embed/permit-checker", "EmbedPermitCheckerPage")} element={<EmbedPermitCheckerPage />} />
        <Route path={logRoute("/embed/repair-or-replace", "EmbedRepairReplacePage")} element={<EmbedRepairReplacePage />} />
        <Route path={logRoute("/tools/permit-checker", "ToolsPermitCheckerPage")} element={<ToolsPermitCheckerPage />} />
        <Route path={logRoute("/tools/repair-or-replace", "ToolsRepairReplacePage")} element={<ToolsRepairReplacePage />} />
        {/* Embeddable tools wave 2 (Dec 1, 2026): the Texas pool fence
            compliance checker and the fence stain schedule calculator,
            same architecture as wave 1. */}
        <Route path={logRoute("/embed/pool-compliance", "EmbedPoolCompliancePage")} element={<EmbedPoolCompliancePage />} />
        <Route path={logRoute("/embed/stain-schedule", "EmbedStainSchedulePage")} element={<EmbedStainSchedulePage />} />
        <Route path={logRoute("/tools/pool-compliance", "ToolsPoolCompliancePage")} element={<ToolsPoolCompliancePage />} />
        <Route path={logRoute("/tools/stain-schedule", "ToolsStainSchedulePage")} element={<ToolsStainSchedulePage />} />
        <Route path={logRoute("/embeds", "EmbedsDirectoryPage")} element={<EmbedsDirectoryPage />} />

        {/* Dedicated cold traffic landing page for the Facebook funnel
            test (Dec 1, 2026). Static route, registered ahead of the
            dynamic routes. noindex and prerender-only: it never enters
            the sitemap (see scripts/routes.mjs). */}
        <Route path={logRoute("/lp/estimate", "LpEstimatePage")} element={<LpEstimatePage />} />

        {/* Variant B of the cold traffic landing page for the Facebook
            funnel A/B test (Dec 2, 2026): identical shell, USA style
            step form. Same treatment as variant A: static route ahead
            of the dynamic routes, noindex, prerender-only, never in
            the sitemap. */}
        <Route path={logRoute("/lp/estimate-b", "LpEstimateBPage")} element={<LpEstimateBPage />} />

        {/* Fence Calculator lead magnet (Dec 4, 2026): the draw your
            fence tool as a public, indexable landing page. Static
            route, registered ahead of the dynamic city route. Unlike
            the /lp pages it is meant to be found: it is in the sitemap
            (see scripts/routes.mjs) with normal indexable meta. */}
        <Route path={logRoute("/fence-calculator", "FenceCalculatorPage")} element={<FenceCalculatorPage />} />

        {/* City-specific Pages */}
        <Route path={logRoute("/:city", "CityPage")} element={<CityPage />} />

        {/* Special Pages with explicit paths */}
        <Route path={logRoute("/fence-companies-near-me", "NearMePage")} element={<NearMePage />} />
        <Route path={logRoute("/guides/fence-repair-cost", "FenceRepairCostGuidePage")} element={<FenceRepairCostGuidePage />} />
        <Route path={logRoute("/guides/vinyl-fence-cost", "VinylFenceCostGuidePage")} element={<VinylFenceCostGuidePage />} />
        <Route path={logRoute("/guides/wood-fence-cost", "WoodFenceCostGuidePage")} element={<WoodFenceCostGuidePage />} />
        <Route path={logRoute("/sherman/automatic-gates", "ShermanAutomaticGatesPage")} element={<ShermanAutomaticGatesPage />} />
        <Route path={logRoute("/north-richland-hills/fence-repair", "NorthRichlandHillsFenceRepairPage")} element={<NorthRichlandHillsFenceRepairPage />} />
        <Route path={logRoute("/automatic-gates", "AutomaticGatesPage")} element={<AutomaticGatesPage />} />
        <Route path={logRoute("/access-control", "AccessControlHubPage")} element={<AccessControlHubPage />} />
        <Route path={logRoute("/guides/chain-link-fence-cost", "ChainLinkFenceCostGuidePage")} element={<ChainLinkFenceCostGuidePage />} />
        <Route path={logRoute("/lewisville/fence-repair", "LewisvilleFenceRepairPage")} element={<LewisvilleFenceRepairPage />} />
        <Route path={logRoute("/guides/aluminum-fence-cost", "AluminumFenceCostGuidePage")} element={<AluminumFenceCostGuidePage />} />
        <Route path={logRoute("/guides/metal-fence-cost", "MetalFenceCostGuidePage")} element={<MetalFenceCostGuidePage />} />
        <Route path={logRoute("/keller/fence-repair", "KellerFenceRepairPage")} element={<KellerFenceRepairPage />} />
        <Route path={logRoute("/allen/fence-repair", "AllenFenceRepairPage")} element={<AllenFenceRepairPage />} />
        <Route path={logRoute("/guides/privacy-fence-cost", "PrivacyFenceCostGuidePage")} element={<PrivacyFenceCostGuidePage />} />
        <Route path={logRoute("/guides/cedar-fence-cost", "CedarFenceCostGuidePage")} element={<CedarFenceCostGuidePage />} />
        <Route path={logRoute("/guides/iron-fence-cost", "IronFenceCostGuidePage")} element={<IronFenceCostGuidePage />} />
        <Route path={logRoute("/guides/fence-installation-cost", "FenceInstallationCostGuidePage")} element={<FenceInstallationCostGuidePage />} />
        <Route path={logRoute("/guides/how-to-stain-a-fence", "HowToStainAFenceGuidePage")} element={<HowToStainAFenceGuidePage />} />
        <Route path={logRoute("/guides/fence-permits-dfw", "FencePermitsDfwGuidePage")} element={<FencePermitsDfwGuidePage />} />
        <Route path={logRoute("/dallas/automatic-gates", "DallasAutomaticGatesPage")} element={<DallasAutomaticGatesPage />} />
        <Route path={logRoute("/sherman/commercial-fencing", "ShermanCommercialFencingPage")} element={<ShermanCommercialFencingPage />} />
        <Route path={logRoute("/plano/commercial-fencing", "PlanoCommercialFencingPage")} element={<PlanoCommercialFencingPage />} />
        <Route path={logRoute("/lewisville/commercial-fencing", "LewisvilleCommercialFencingPage")} element={<LewisvilleCommercialFencingPage />} />
        <Route path={logRoute("/fort-worth/automatic-gates", "FortWorthAutomaticGatesPage")} element={<FortWorthAutomaticGatesPage />} />
        <Route path={logRoute("/sherman/access-control", "ShermanAccessControlPage")} element={<ShermanAccessControlPage />} />
        <Route path={logRoute("/red-oak/fence-repair", "RedOakFenceRepairPage")} element={<RedOakFenceRepairPage />} />
        <Route path={logRoute("/princeton/fence-repair", "PrincetonFenceRepairPage")} element={<PrincetonFenceRepairPage />} />
        <Route path={logRoute("/north-richland-hills/commercial-fencing", "NorthRichlandHillsCommercialFencingPage")} element={<NorthRichlandHillsCommercialFencingPage />} />
        <Route path={logRoute("/saginaw/fence-repair", "SaginawFenceRepairPage")} element={<SaginawFenceRepairPage />} />
        <Route path={logRoute("/sanger/fence-repair", "SangerFenceRepairPage")} element={<SangerFenceRepairPage />} />
        <Route path={logRoute("/carrollton/fence-repair", "CarrolltonFenceRepairPage")} element={<CarrolltonFenceRepairPage />} />
        <Route path={logRoute("/argyle/fence-repair", "ArgyleFenceRepairPage")} element={<ArgyleFenceRepairPage />} />
        <Route path={logRoute("/colleyville/fence-repair", "ColleyvilleFenceRepairPage")} element={<ColleyvilleFenceRepairPage />} />
        <Route path={logRoute("/grand-prairie/fence-repair", "GrandPrairieFenceRepairPage")} element={<GrandPrairieFenceRepairPage />} />
        <Route path={logRoute("/midlothian/fence-repair", "MidlothianFenceRepairPage")} element={<MidlothianFenceRepairPage />} />
        <Route path={logRoute("/white-settlement/fence-repair", "WhiteSettlementFenceRepairPage")} element={<WhiteSettlementFenceRepairPage />} />
        <Route path={logRoute("/red-oak/automatic-gates", "RedOakAutomaticGatesPage")} element={<RedOakAutomaticGatesPage />} />
        <Route path={logRoute("/colleyville/automatic-gates", "ColleyvilleAutomaticGatesPage")} element={<ColleyvilleAutomaticGatesPage />} />
        <Route path={logRoute("/frisco/commercial-fencing", "FriscoCommercialFencingPage")} element={<FriscoCommercialFencingPage />} />
        <Route path={logRoute("/flower-mound/automatic-gates", "FlowerMoundAutomaticGatesPage")} element={<FlowerMoundAutomaticGatesPage />} />
        <Route path={logRoute("/southlake/fence-repair", "SouthlakeFenceRepairPage")} element={<SouthlakeFenceRepairPage />} />
        <Route path={logRoute("/aledo/automatic-gates", "AledoAutomaticGatesPage")} element={<AledoAutomaticGatesPage />} />
        <Route path={logRoute("/north-richland-hills/automatic-gates", "NorthRichlandHillsAutomaticGatesPage")} element={<NorthRichlandHillsAutomaticGatesPage />} />
        <Route path={logRoute("/the-colony/commercial-fencing", "TheColonyCommercialFencingPage")} element={<TheColonyCommercialFencingPage />} />
        <Route path={logRoute("/southlake/commercial-fencing", "SouthlakeCommercialFencingPage")} element={<SouthlakeCommercialFencingPage />} />
        <Route path={logRoute("/roanoke/fence-repair", "RoanokeFenceRepairPage")} element={<RoanokeFenceRepairPage />} />
        <Route path={logRoute("/mesquite/fence-repair", "MesquiteFenceRepairPage")} element={<MesquiteFenceRepairPage />} />
        <Route path={logRoute("/argyle/commercial-fencing", "ArgyleCommercialFencingPage")} element={<ArgyleCommercialFencingPage />} />
        <Route path={logRoute("/royse-city/fence-repair", "RoyseCityFenceRepairPage")} element={<RoyseCityFenceRepairPage />} />
        <Route path={logRoute("/sherman/fence-repair", "ShermanFenceRepairPage")} element={<ShermanFenceRepairPage />} />
        <Route path={logRoute("/grapevine/automatic-gates", "GrapevineAutomaticGatesPage")} element={<GrapevineAutomaticGatesPage />} />
        <Route path={logRoute("/bridgeport/fence-repair", "BridgeportFenceRepairPage")} element={<BridgeportFenceRepairPage />} />
        <Route path={logRoute("/gainesville/commercial-fencing", "GainesvilleCommercialFencingPage")} element={<GainesvilleCommercialFencingPage />} />
        <Route path={logRoute("/grand-prairie/automatic-gates", "GrandPrairieAutomaticGatesPage")} element={<GrandPrairieAutomaticGatesPage />} />
        <Route path={logRoute("/lake-worth/automatic-gates", "LakeWorthAutomaticGatesPage")} element={<LakeWorthAutomaticGatesPage />} />
        <Route path={logRoute("/farmers-branch/commercial-fencing", "FarmersBranchCommercialFencingPage")} element={<FarmersBranchCommercialFencingPage />} />
        <Route path={logRoute("/rockwall/fence-repair", "RockwallFenceRepairPage")} element={<RockwallFenceRepairPage />} />
        <Route path={logRoute("/argyle/automatic-gates", "ArgyleAutomaticGatesPage")} element={<ArgyleAutomaticGatesPage />} />
        <Route path={logRoute("/river-oaks/fence-repair", "RiverOaksFenceRepairPage")} element={<RiverOaksFenceRepairPage />} />
        <Route path={logRoute("/denton/fence-repair", "DentonFenceRepairPage")} element={<DentonFenceRepairPage />} />
        <Route path={logRoute("/mansfield/automatic-gates", "MansfieldAutomaticGatesPage")} element={<MansfieldAutomaticGatesPage />} />
        <Route path={logRoute("/garland/automatic-gates", "GarlandAutomaticGatesPage")} element={<GarlandAutomaticGatesPage />} />
        <Route path={logRoute("/rowlett/commercial-fencing", "RowlettCommercialFencingPage")} element={<RowlettCommercialFencingPage />} />
        <Route path={logRoute("/cleburne/fence-repair", "CleburneFenceRepairPage")} element={<CleburneFenceRepairPage />} />
        <Route path={logRoute("/prosper/fence-repair", "ProsperFenceRepairPage")} element={<ProsperFenceRepairPage />} />
        <Route path={logRoute("/aledo/fence-repair", "AledoFenceRepairPage")} element={<AledoFenceRepairPage />} />
        <Route path={logRoute("/lucas/automatic-gates", "LucasAutomaticGatesPage")} element={<LucasAutomaticGatesPage />} />
        <Route path={logRoute("/fairview/commercial-fencing", "FairviewCommercialFencingPage")} element={<FairviewCommercialFencingPage />} />
        <Route path={logRoute("/coppell/automatic-gates", "CoppellAutomaticGatesPage")} element={<CoppellAutomaticGatesPage />} />
        <Route path={logRoute("/sachse/automatic-gates", "SachseAutomaticGatesPage")} element={<SachseAutomaticGatesPage />} />
        <Route path={logRoute("/benbrook/fence-repair", "BenbrookFenceRepairPage")} element={<BenbrookFenceRepairPage />} />
        <Route path={logRoute("/carrollton/automatic-gates", "CarrolltonAutomaticGatesPage")} element={<CarrolltonAutomaticGatesPage />} />
        <Route path={logRoute("/denison/fence-repair", "DenisonFenceRepairPage")} element={<DenisonFenceRepairPage />} />
        <Route path={logRoute("/irving/automatic-gates", "IrvingAutomaticGatesPage")} element={<IrvingAutomaticGatesPage />} />
        <Route path={logRoute("/guides/ranch-farm-fencing", "RanchFarmFencingGuidePage")} element={<RanchFarmFencingGuidePage />} />
        <Route path={logRoute("/southlake/automatic-gates", "SouthlakeAutomaticGatesPage")} element={<SouthlakeAutomaticGatesPage />} />
        <Route path={logRoute("/fort-worth/commercial-fencing", "FortWorthCommercialFencingPage")} element={<FortWorthCommercialFencingPage />} />
        <Route path={logRoute("/hutchins/commercial-fencing", "HutchinsCommercialFencingPage")} element={<HutchinsCommercialFencingPage />} />
        <Route path={logRoute("/saginaw/commercial-fencing", "SaginawCommercialFencingPage")} element={<SaginawCommercialFencingPage />} />
        <Route path={logRoute("/carrollton/commercial-fencing", "CarrolltonCommercialFencingPage")} element={<CarrolltonCommercialFencingPage />} />
        <Route path={logRoute("/saginaw/access-control", "SaginawAccessControlPage")} element={<SaginawAccessControlPage />} />
        <Route path={logRoute("/seagoville/fence-repair", "SeagovilleFenceRepairPage")} element={<SeagovilleFenceRepairPage />} />
        <Route path={logRoute("/forest-hill/automatic-gates", "ForestHillAutomaticGatesPage")} element={<ForestHillAutomaticGatesPage />} />
        <Route path={logRoute("/keller/automatic-gates", "KellerAutomaticGatesPage")} element={<KellerAutomaticGatesPage />} />
        <Route path={logRoute("/plano/automatic-gates", "PlanoAutomaticGatesPage")} element={<PlanoAutomaticGatesPage />} />
        <Route path={logRoute("/white-settlement/automatic-gates", "WhiteSettlementAutomaticGatesPage")} element={<WhiteSettlementAutomaticGatesPage />} />
        <Route path={logRoute("/euless/automatic-gates", "EulessAutomaticGatesPage")} element={<EulessAutomaticGatesPage />} />
        <Route path={logRoute("/benbrook/commercial-fencing", "BenbrookCommercialFencingPage")} element={<BenbrookCommercialFencingPage />} />
        <Route path={logRoute("/grand-prairie/commercial-fencing", "GrandPrairieCommercialFencingPage")} element={<GrandPrairieCommercialFencingPage />} />
        <Route path={logRoute("/guides/repair-or-replace-fence", "RepairOrReplaceFenceGuidePage")} element={<RepairOrReplaceFenceGuidePage />} />
        <Route path={logRoute("/guides/how-often-stain-cedar-fence-texas", "HowOftenStainCedarFenceGuidePage")} element={<HowOftenStainCedarFenceGuidePage />} />
        <Route path={logRoute("/guides/cedar-vs-pine-fence", "CedarVsPineFenceGuidePage")} element={<CedarVsPineFenceGuidePage />} />
        <Route path={logRoute("/guides/texas-pool-fence-code", "TexasPoolFenceCodeGuidePage")} element={<TexasPoolFenceCodeGuidePage />} />
        <Route path={logRoute("/guides/gate-installation-cost", "GateInstallationCostGuidePage")} element={<GateInstallationCostGuidePage />} />
        <Route path={logRoute("/guides/fence-removal-cost", "FenceRemovalCostGuidePage")} element={<FenceRemovalCostGuidePage />} />
        <Route path={logRoute("/privacy-policy", "PrivacyPolicyPage")} element={<PrivacyPolicyPage />} />
        <Route path={logRoute("/terms-and-conditions", "TermsAndConditionsPage")} element={<TermsAndConditionsPage />} />

        {/* General Service Pages - Using explicit path matching for clarity */}
        <Route path={logRoute("/residential-fencing", "ServicePage:Residential")} element={<ServicePage service={ServiceType.ResidentialFencing} cityName="" />} />
        <Route path={logRoute("/commercial-fencing", "CommercialHubPage")} element={<CommercialHubPage />} />
        <Route path={logRoute("/security-fencing", "SecurityFencingPage")} element={<SecurityFencingPage />} />
        <Route path={logRoute("/athletic-courts-and-sports-facilities", "ServicePage:Athletic")} element={<ServicePage service={ServiceType.AthleticCourts} cityName="" />} />
        <Route path={logRoute("/sports-courts", "ServicePage:Athletic")} element={<ServicePage service={ServiceType.AthleticCourts} cityName="" />} />

        {/* Additional Service-related Routes (for deeper content linking) */}
        <Route path={logRoute("/fence-types", "ServicePage:Residential")} element={<ServicePage service={ServiceType.ResidentialFencing} cityName="" />} />
        <Route path={logRoute("/commercial-security-fencing", "ServicePage:Commercial")} element={<ServicePage service={ServiceType.CommercialFencing} cityName="" />} />
        <Route path={logRoute("/residential-fence-styles", "ServicePage:Residential")} element={<ServicePage service={ServiceType.ResidentialFencing} cityName="" />} />

        {/* Per city fence permit pages: the static second segment wins over the dynamic route below */}
        <Route path={logRoute("/:city/fence-permits", "CityFencePermitsPage")} element={<CityFencePermitsPage />} />

        {/* City-specific Service Pages using dynamic routing pattern */}
        <Route path={logRoute("/white-settlement/fence-staining", "WhiteSettlementFenceStainingPage")} element={<WhiteSettlementFenceStainingPage />} />
        <Route path={logRoute("/everman/fence-staining", "EvermanFenceStainingPage")} element={<EvermanFenceStainingPage />} />
        <Route path={logRoute("/arlington/automatic-gates", "ArlingtonAutomaticGatesPage")} element={<ArlingtonAutomaticGatesPage />} />
        <Route path={logRoute("/rockwall/automatic-gates", "RockwallAutomaticGatesPage")} element={<RockwallAutomaticGatesPage />} />
        <Route path={logRoute("/trophy-club/automatic-gates", "TrophyClubAutomaticGatesPage")} element={<TrophyClubAutomaticGatesPage />} />
        <Route path={logRoute("/mckinney/fence-repair", "McKinneyFenceRepairPage")} element={<McKinneyFenceRepairPage />} />
        <Route path={logRoute("/farmers-branch/fence-repair", "FarmersBranchFenceRepairPage")} element={<FarmersBranchFenceRepairPage />} />
        <Route path={logRoute("/waxahachie/fence-repair", "WaxahachieFenceRepairPage")} element={<WaxahachieFenceRepairPage />} />
        <Route path={logRoute("/forney/fence-repair", "ForneyFenceRepairPage")} element={<ForneyFenceRepairPage />} />
        <Route path={logRoute("/decatur/automatic-gates", "DecaturAutomaticGatesPage")} element={<DecaturAutomaticGatesPage />} />
        <Route path={logRoute("/royse-city/commercial-fencing", "RoyseCityCommercialFencingPage")} element={<RoyseCityCommercialFencingPage />} />
        <Route path={logRoute("/river-oaks/commercial-fencing", "RiverOaksCommercialFencingPage")} element={<RiverOaksCommercialFencingPage />} />
        <Route path={logRoute("/haltom-city/fence-repair", "HaltomCityFenceRepairPage")} element={<HaltomCityFenceRepairPage />} />
        <Route path={logRoute("/dallas/commercial-fencing", "DallasCommercialFencingPage")} element={<DallasCommercialFencingPage />} />
        <Route path={logRoute("/kennedale/automatic-gates", "KennedaleAutomaticGatesPage")} element={<KennedaleAutomaticGatesPage />} />
        <Route path={logRoute("/saginaw/automatic-gates", "SaginawAutomaticGatesPage")} element={<SaginawAutomaticGatesPage />} />
        <Route path={logRoute("/roanoke/access-control", "RoanokeAccessControlPage")} element={<RoanokeAccessControlPage />} />
        <Route path={logRoute("/garland/fence-repair", "GarlandFenceRepairPage")} element={<GarlandFenceRepairPage />} />
        <Route path={logRoute("/denton/access-control", "DentonAccessControlPage")} element={<DentonAccessControlPage />} />
        <Route path={logRoute("/farmers-branch/automatic-gates", "FarmersBranchAutomaticGatesPage")} element={<FarmersBranchAutomaticGatesPage />} />
        <Route path={logRoute("/frisco/access-control", "FriscoAccessControlPage")} element={<FriscoAccessControlPage />} />
        <Route path={logRoute("/burleson/automatic-gates", "BurlesonAutomaticGatesPage")} element={<BurlesonAutomaticGatesPage />} />
        <Route path={logRoute("/springtown/commercial-fencing", "SpringtownCommercialFencingPage")} element={<SpringtownCommercialFencingPage />} />
        <Route path={logRoute("/dallas/access-control", "DallasAccessControlPage")} element={<DallasAccessControlPage />} />
        <Route path={logRoute("/decatur/commercial-fencing", "DecaturCommercialFencingPage")} element={<DecaturCommercialFencingPage />} />
        <Route path={logRoute("/fort-worth/access-control", "FortWorthAccessControlPage")} element={<FortWorthAccessControlPage />} />
        <Route path={logRoute("/granbury/automatic-gates", "GranburyAutomaticGatesPage")} element={<GranburyAutomaticGatesPage />} />
        <Route path={logRoute("/bedford/fence-repair", "BedfordFenceRepairPage")} element={<BedfordFenceRepairPage />} />
        <Route path={logRoute("/rockwall/commercial-fencing", "RockwallCommercialFencingPage")} element={<RockwallCommercialFencingPage />} />
        <Route path={logRoute("/anna/fence-repair", "AnnaFenceRepairPage")} element={<AnnaFenceRepairPage />} />
        <Route path={logRoute("/everman/automatic-gates", "EvermanAutomaticGatesPage")} element={<EvermanAutomaticGatesPage />} />
        <Route path={logRoute("/mesquite/commercial-fencing", "MesquiteCommercialFencingPage")} element={<MesquiteCommercialFencingPage />} />
        <Route path={logRoute("/anna/fence-staining", "AnnaFenceStainingPage")} element={<AnnaFenceStainingPage />} />
        <Route path={logRoute("/fate/fence-repair", "FateFenceRepairPage")} element={<FateFenceRepairPage />} />
        <Route path={logRoute("/joshua/automatic-gates", "JoshuaAutomaticGatesPage")} element={<JoshuaAutomaticGatesPage />} />
        <Route path={logRoute("/rowlett/fence-repair", "RowlettFenceRepairPage")} element={<RowlettFenceRepairPage />} />
        <Route path={logRoute("/springtown/automatic-gates", "SpringtownAutomaticGatesPage")} element={<SpringtownAutomaticGatesPage />} />
        <Route path={logRoute("/roanoke/automatic-gates", "RoanokeAutomaticGatesPage")} element={<RoanokeAutomaticGatesPage />} />
        <Route path={logRoute("/decatur/fence-repair", "DecaturFenceRepairPage")} element={<DecaturFenceRepairPage />} />
        <Route path={logRoute("/cleburne/automatic-gates", "CleburneAutomaticGatesPage")} element={<CleburneAutomaticGatesPage />} />
        <Route path={logRoute("/mckinney/automatic-gates", "MckinneyAutomaticGatesPage")} element={<MckinneyAutomaticGatesPage />} />
        <Route path={logRoute("/river-oaks/automatic-gates", "RiverOaksAutomaticGatesPage")} element={<RiverOaksAutomaticGatesPage />} />
        <Route path={logRoute("/grapevine/fence-repair", "GrapevineFenceRepairPage")} element={<GrapevineFenceRepairPage />} />
        <Route path={logRoute("/hurst/fence-repair", "HurstFenceRepairPage")} element={<HurstFenceRepairPage />} />
        <Route path={logRoute("/irving/fence-repair", "IrvingFenceRepairPage")} element={<IrvingFenceRepairPage />} />
        <Route path={logRoute("/granbury/fence-repair", "GranburyFenceRepairPage")} element={<GranburyFenceRepairPage />} />
        <Route path={logRoute("/plano/fence-repair", "PlanoFenceRepairPage")} element={<PlanoFenceRepairPage />} />
        <Route path={logRoute("/prosper/automatic-gates", "ProsperAutomaticGatesPage")} element={<ProsperAutomaticGatesPage />} />
        <Route path={logRoute("/river-oaks/fence-staining", "RiverOaksFenceStainingPage")} element={<RiverOaksFenceStainingPage />} />
        <Route path={logRoute("/haltom-city/fence-staining", "HaltomCityFenceStainingPage")} element={<HaltomCityFenceStainingPage />} />
        <Route path={logRoute("/kennedale/fence-staining", "KennedaleFenceStainingPage")} element={<KennedaleFenceStainingPage />} />
        <Route path={logRoute("/river-oaks/access-control", "RiverOaksAccessControlPage")} element={<RiverOaksAccessControlPage />} />
        <Route path={logRoute("/benbrook/fence-staining", "BenbrookFenceStainingPage")} element={<BenbrookFenceStainingPage />} />
        <Route path={logRoute("/frisco/fence-repair", "FriscoFenceRepairPage")} element={<FriscoFenceRepairPage />} />
        <Route path={logRoute("/melissa/fence-staining", "MelissaFenceStainingPage")} element={<MelissaFenceStainingPage />} />
        <Route path={logRoute("/burleson/commercial-fencing", "BurlesonCommercialFencingPage")} element={<BurlesonCommercialFencingPage />} />
        <Route path={logRoute("/azle/fence-repair", "AzleFenceRepairPage")} element={<AzleFenceRepairPage />} />
        <Route path={logRoute("/euless/fence-repair", "EulessFenceRepairPage")} element={<EulessFenceRepairPage />} />
        <Route path={logRoute("/burleson/fence-repair", "BurlesonFenceRepairPage")} element={<BurlesonFenceRepairPage />} />
        <Route path={logRoute("/crowley/fence-repair", "CrowleyFenceRepairPage")} element={<CrowleyFenceRepairPage />} />
        <Route path={logRoute("/richardson/automatic-gates", "RichardsonAutomaticGatesPage")} element={<RichardsonAutomaticGatesPage />} />
        <Route path={logRoute("/crowley/fence-staining", "CrowleyFenceStainingPage")} element={<CrowleyFenceStainingPage />} />
        <Route path={logRoute("/seagoville/fence-staining", "SeagovilleFenceStainingPage")} element={<SeagovilleFenceStainingPage />} />
        <Route path={logRoute("/watauga/fence-staining", "WataugaFenceStainingPage")} element={<WataugaFenceStainingPage />} />
        <Route path={logRoute("/irving/commercial-fencing", "IrvingCommercialFencingPage")} element={<IrvingCommercialFencingPage />} />
        <Route path={logRoute("/richardson/commercial-fencing", "RichardsonCommercialFencingPage")} element={<RichardsonCommercialFencingPage />} />
        <Route path={logRoute("/hurst/automatic-gates", "HurstAutomaticGatesPage")} element={<HurstAutomaticGatesPage />} />
        <Route path={logRoute("/aledo/fence-staining", "AledoFenceStainingPage")} element={<AledoFenceStainingPage />} />
        <Route path={logRoute("/midlothian/automatic-gates", "MidlothianAutomaticGatesPage")} element={<MidlothianAutomaticGatesPage />} />
        <Route path={logRoute("/murphy/automatic-gates", "MurphyAutomaticGatesPage")} element={<MurphyAutomaticGatesPage />} />
        <Route path={logRoute("/north-richland-hills/fence-staining", "NorthRichlandHillsFenceStainingPage")} element={<NorthRichlandHillsFenceStainingPage />} />
        <Route path={logRoute("/allen/commercial-fencing", "AllenCommercialFencingPage")} element={<AllenCommercialFencingPage />} />
        <Route path={logRoute("/mesquite/automatic-gates", "MesquiteAutomaticGatesPage")} element={<MesquiteAutomaticGatesPage />} />
        <Route path={logRoute("/sunnyvale/automatic-gates", "SunnyvaleAutomaticGatesPage")} element={<SunnyvaleAutomaticGatesPage />} />
        <Route path={logRoute("/waxahachie/automatic-gates", "WaxahachieAutomaticGatesPage")} element={<WaxahachieAutomaticGatesPage />} />
        <Route path={logRoute("/bedford/automatic-gates", "BedfordAutomaticGatesPage")} element={<BedfordAutomaticGatesPage />} />
        <Route path={logRoute("/celina/fence-staining", "CelinaFenceStainingPage")} element={<CelinaFenceStainingPage />} />
        <Route path={logRoute("/denton/automatic-gates", "DentonAutomaticGatesPage")} element={<DentonAutomaticGatesPage />} />
        <Route path={logRoute("/joshua/fence-repair", "JoshuaFenceRepairPage")} element={<JoshuaFenceRepairPage />} />
        <Route path={logRoute("/mansfield/fence-repair", "MansfieldFenceRepairPage")} element={<MansfieldFenceRepairPage />} />
        <Route path={logRoute("/benbrook/automatic-gates", "BenbrookAutomaticGatesPage")} element={<BenbrookAutomaticGatesPage />} />
        <Route path={logRoute("/glenn-heights/fence-repair", "GlennHeightsFenceRepairPage")} element={<GlennHeightsFenceRepairPage />} />
        <Route path={logRoute("/greenville/automatic-gates", "GreenvilleAutomaticGatesPage")} element={<GreenvilleAutomaticGatesPage />} />
        <Route path={logRoute("/mckinney/commercial-fencing", "MckinneyCommercialFencingPage")} element={<MckinneyCommercialFencingPage />} />
        <Route path={logRoute("/greenville/fence-repair", "GreenvilleFenceRepairPage")} element={<GreenvilleFenceRepairPage />} />
        <Route path={logRoute("/euless/fence-staining", "EulessFenceStainingPage")} element={<EulessFenceStainingPage />} />
        <Route path={logRoute("/prosper/commercial-fencing", "ProsperCommercialFencingPage")} element={<ProsperCommercialFencingPage />} />
        <Route path={logRoute("/denton/commercial-fencing", "DentonCommercialFencingPage")} element={<DentonCommercialFencingPage />} />
        <Route path={logRoute("/mckinney/access-control", "MckinneyAccessControlPage")} element={<MckinneyAccessControlPage />} />
        <Route path={logRoute("/hurst/fence-staining", "HurstFenceStainingPage")} element={<HurstFenceStainingPage />} />
        <Route path={logRoute("/arlington/fence-repair", "ArlingtonFenceRepairPage")} element={<ArlingtonFenceRepairPage />} />
        <Route path={logRoute("/murphy/fence-repair", "MurphyFenceRepairPage")} element={<MurphyFenceRepairPage />} />
        <Route path={logRoute("/richardson/fence-repair", "RichardsonFenceRepairPage")} element={<RichardsonFenceRepairPage />} />
        <Route path={logRoute("/wylie/fence-repair", "WylieFenceRepairPage")} element={<WylieFenceRepairPage />} />
        <Route path={logRoute("/celina/commercial-fencing", "CelinaCommercialFencingPage")} element={<CelinaCommercialFencingPage />} />
        <Route path={logRoute("/lucas/commercial-fencing", "LucasCommercialFencingPage")} element={<LucasCommercialFencingPage />} />
        <Route path={logRoute("/wylie/automatic-gates", "WylieAutomaticGatesPage")} element={<WylieAutomaticGatesPage />} />
        <Route path={logRoute("/arlington/commercial-fencing", "ArlingtonCommercialFencingPage")} element={<ArlingtonCommercialFencingPage />} />
        <Route path={logRoute("/gainesville/automatic-gates", "GainesvilleAutomaticGatesPage")} element={<GainesvilleAutomaticGatesPage />} />
        <Route path={logRoute("/wylie/commercial-fencing", "WylieCommercialFencingPage")} element={<WylieCommercialFencingPage />} />
        <Route path={logRoute("/colleyville/commercial-fencing", "ColleyvilleCommercialFencingPage")} element={<ColleyvilleCommercialFencingPage />} />
        <Route path={logRoute("/saginaw/fence-staining", "SaginawFenceStainingPage")} element={<SaginawFenceStainingPage />} />
        <Route path={logRoute("/frisco/automatic-gates", "FriscoAutomaticGatesPage")} element={<FriscoAutomaticGatesPage />} />
        <Route path={logRoute("/houston", "HoustonPage")} element={<HoustonPage />} />
        <Route path={logRoute("/houston/residential-fencing", "HoustonResidentialFencingPage")} element={<HoustonResidentialFencingPage />} />
        <Route path={logRoute("/houston/fence-permits", "HoustonFencePermitsPage")} element={<HoustonFencePermitsPage />} />
        <Route path={logRoute("/houston/commercial-fencing", "HoustonCommercialFencingPage")} element={<HoustonCommercialFencingPage />} />
        <Route path={logRoute("/houston/automatic-gates", "HoustonAutomaticGatesPage")} element={<HoustonAutomaticGatesPage />} />
        <Route path={logRoute("/houston/access-control", "HoustonAccessControlPage")} element={<HoustonAccessControlPage />} />
        <Route path={logRoute("/:city/:service", "CityServicePageWrapper")} element={<CityServicePageWrapper />} />

        {/* 404 Not Found - Must be last */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <AskPicketMount />
    </>
  );
}

export default AppRoutes;
