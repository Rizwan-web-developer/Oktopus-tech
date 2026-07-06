"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState("Web Development");
  const [selectedSubService, setSelectedSubService] = useState(null);

  // 🔒 SMART SCROLL LOCK (No Page Jump to Top)
  useEffect(() => {
    const handleScrollPrevent = (e) => {
      if (selectedSubService) {
        e.preventDefault();
      }
    };

    if (selectedSubService) {
      window.addEventListener("wheel", handleScrollPrevent, { passive: false });
      window.addEventListener("touchmove", handleScrollPrevent, { passive: false });
    }

    return () => {
      window.removeEventListener("wheel", handleScrollPrevent);
      window.removeEventListener("touchmove", handleScrollPrevent);
    };
  }, [selectedSubService]);

  const servicesData = {
    "Web Development": {
      slug: "/services/web-development",
      items: [
        { 
          title: "Custom Next.js Apps", 
          desc: "High-performance dynamic web applications built with scalable SSR and modern React patterns.",
          p1: "We engineer enterprise-grade Next.js ecosystems designed for ultimate speed, absolute scalability, and top-tier core web vitals performance out of the box.",
          p2: "By utilizing smart Server-Side Rendering (SSR) and Incremental Static Regeneration (ISR), your platform gains real-time data accuracy with minimal server overhead.",
          p3: "Our development workflow integrates strict TypeScript parameters, modular architecture design, and comprehensive automated performance metrics testing. This ensures that as your user base grows exponentially, the application maintains its lightning-fast interactivity, seamless page transitions, and secure state management flow across all client devices.",
          p4: "Furthermore, we align our codebase with modern Vercel integration standards, incorporating continuous deployment guardrails and real-time edge middleware. This proactive setup eliminates hydration mismatches, stabilizes production branches, and delivers a robust architectural solution that adapts fluidly to future upgrades."
        },
        { 
          title: "E-Commerce Systems", 
          desc: "Optimized digital storefronts with secure payment systems and seamless multi-vendor checkout layouts.",
          p1: "Our high-conversion storefronts are customized to handle intense transaction volumes seamlessly while protecting operational integrity through secure protocols.",
          p2: "Enjoy deep integrations with payment channels, automated inventory sync architectures, and lightning-fast search capabilities for global consumers.",
          p3: "We focus heavily on reducing cart abandonment rates by engineering highly optimized checkout pathways, implementing persistent user sessions, and embedding dynamic coupon workflows. The underlying infrastructure connects smoothly with major third-party logistics APIs, shipping gateways, and enterprise resource planning software systems.",
          p4: "To further optimize operations, we implement automated customer order lifecycle updates alongside analytics pipelines. This lets your management teams monitor purchasing trends, cart activity, and individual store metrics through a single dashboard layout."
        },
        { 
          title: "SaaS Platform Architectures", 
          desc: "Multi-tenant platforms featuring automated subscription management and RBAC access parameters.",
          p1: "We deploy secure, centralized subscription cloud software layers configured for high-frequency workflows, absolute isolation, and unified multi-tenant setups.",
          p2: "Every deployment embeds automated recurring billing configurations, extensive analytics logging, and role-based access tokens tailored for direct enterprise scale.",
          p3: "Our structural setup guarantees that individual tenant databases remain completely segregated while utilizing a unified codebase framework. This allows your operational teams to roll out system updates universally without risking data leaks, system interruptions, or access control failures between competitive corporate accounts.",
          p4: "We wrap our environments in automated webhooks that sync telemetry data directly to secondary monitoring nodes. This ongoing analytics layer detects operational resource issues before they cause system downtime, maintaining high reliability rates."
        },
        { 
          title: "Headless CMS Deployments", 
          desc: "Decoupled structures powered by Sanity or Strapi combined with clean atomic design principles.",
          p1: "Separate your database core entirely from your visual delivery interface to achieve unmatched security, faster asset delivery, and structural independence.",
          p2: "Empower non-technical content management handlers via fluid administrative control boards matching structured GraphQL or RESTful content delivery frameworks.",
          p3: "By creating atomic design blocks within the editor, your marketing teams can build custom landing pages autonomously without needing continuous engineering interventions. The decoupled setup drastically minimizes direct security attack surfaces, meaning malicious entities cannot breach your backend systems through standard client interface exploits.",
          p4: "Our headless setups include instant asset optimization triggers that format uploaded heavy media content automatically. This ensures your global asset deliveries never compromise rendering metrics while leaving your layout trees fully flexible."
        },
        { 
          title: "PWA Implementations", 
          desc: "Progressive web applications that ensure fast loading speeds and fully offline system operations.",
          p1: "Bridge the gap between browser experiences and standard software capabilities with custom service-worker caching operations deployed natively.",
          p2: "Your users gain access to real-time system alerts, secure offline capability storage, and background processing states without installing heavyweight local data packages.",
          p3: "We configure advanced caching behaviors that intelligently pre-fetch critical routes before the user even clicks them, yielding immediate screen updates. These native web applications behave exactly like standalone desktop or mobile software setups, significantly boosting user retention metrics and organic interaction frequencies.",
          p4: "We also embed background sync APIs that automatically process pending user offline interactions the moment network connectivity returns. This reliable transaction flow maintains optimal service experiences under any external connectivity state."
        }
      ]
    },
    "SEO": {
      slug: "/services/seo",
      items: [
        { 
          title: "Technical SEO Audits", 
          desc: "Deep structural indexing checks to maximize Core Web Vitals and clean schema architecture mappings.",
          p1: "We locate performance blockages, rendering issues, and security bottlenecks deep inside your application structure to streamline search crawling actions.",
          p2: "By restructuring metadata elements, resolving status anomalies, and optimizing internal linking paths, your platform establishes high crawl authority metrics.",
          p3: "Our technical analysis inspects deep server-side responses, image compression levels, JavaScript payload delays, and duplicate content canonical configurations. We ensure that search engine indexers can read every structural node effortlessly, which dynamically improves your baseline keyword position distributions across global target layouts.",
          p4: "We also set up automated search console alert wrappers that log indexation errors instantly to your technical channels. This immediate notification loop protects organic ranking progress from unexpected site file breaks."
        },
        { 
          title: "On-Page Keyword Mapping", 
          desc: "Algorithmic alignment matching active search intent directly onto standard DOM text layouts.",
          p1: "We analyze competitive search volumes to organically insert semantic keyword groups within strategic sections of your presentation layout layers.",
          p2: "This methodology builds strong thematic relevance across landing pathways, expanding direct organic footprinting profiles on premium search arrays.",
          p3: "Instead of outdated keyword stuffing routines, we map content nodes using modern LSI (Latent Semantic Indexing) schemas and strict contextual entities. This guarantees that search engine bots match your educational data directly with user query trends, leading to sustainable organic click paths and improved visitor dwell cycles.",
          p4: "Our on-page frameworks align perfectly with continuous content variation tests to track real-time user click responses. This ongoing structural feedback loops clear performance signals directly into content planning."
        },
        { 
          title: "Authority Backlink Scaling", 
          desc: "High-quality white-hat contextual links acquisition focused on increasing search visibility matrices.",
          p1: "Our team manages calculated digital distribution pathways to capture editorial mentions from highly reputable networks in your industry niche.",
          p2: "These trusted algorithmic reference pathways signals authentic authority directly back to your domain, elevating top-tier keyword category positioning.",
          p3: "We execute strict vetting methodologies to ensure every connecting domain has high trust factors, clean backlink history, and contextual alignment. This systematic generation of organic domain authority acts as a powerful signal to algorithms, shielding your rankings from sudden search updates or competitor campaigns.",
          p4: "By managing persistent editorial relationships globally, we build a steady authority network around your operational assets. This prevents authority drops and establishes permanent search channel footprints."
        },
        { 
          title: "Local Schema Optimization", 
          desc: "Hyper-targeted local ecosystem scaling through structural map data integrations.",
          p1: "We construct advanced local data structures ensuring your business coordinates integrate flawlessly with major navigation and geocoded directory index spaces.",
          p2: "This optimization converts high-intent proximate searches into direct active leads by highlighting localized user information accurately across digital maps.",
          p3: "We embed specialized JSON-LD schema layers deep within your localized layouts to clarify operating hours, service regions, and verified corporate contact parameters. This directly maximizes your placement inside maps and local carousels, driving high-intent physical traffic to your precise regional hubs.",
          p4: "We also clean up profile data inconsistencies across dozens of map nodes to ensure search engines recognize your locations. This systematic consistency removes ranking penalties while scaling local authority."
        },
        { 
          title: "Programmatic SEO Builds", 
          desc: "Scalable landing pages generated dynamically from clean structured datasets to capture organic footprints.",
          p1: "We implement code-driven generation logic to deploy thousands of target-specific, human-grade pages designed to secure niche high-intent searches.",
          p2: "Using automated layout updates, each generated node presents unique content blocks that ensure safe indexation metrics without template duplication flags.",
          p3: "Our systems extract clean records from secure relational databases to populate localized templates with real-time specific details. This approach allows your platform to simultaneously target thousands of long-tail search expressions without creating manual labor overhead, generating massive organic traffic gains rapidly.",
          p4: "Each programmatic route is paired with internal layout links to distribute structural indexing authority smoothly. This prevents orphan pages and keeps your dynamic directory map optimized for crawlers."
        }
      ]
    },
    "SMM": {
      slug: "/services/social-media-marketing",
      items: [
        { 
          title: "Paid Acquisition Frameworks", 
          desc: "Performance-driven ad structures configured across Meta and LinkedIn setups to optimize user acquisition costs.",
          p1: "We design, deploy, and scale high-return targeted media spend pools targeting verified target groups to lower customer acquisition thresholds.",
          p2: "Through continuous multi-variant layout testing, real-time pixel monitoring, and custom scaling models, your direct conversion metrics scale securely.",
          p3: "Our analytical marketing frameworks leverage custom lookalike models, behavioral tracking variables, and retargeting workflows. By continually optimizing budget distributions between winning variants, we systematically reduce waste and enhance the compound return on ad spend across all targeted media channels.",
          p4: "We couple these pipelines with secure visual performance pipelines that alert spending managers regarding ad creative decay thresholds. This data step limits performance plateaus and safeguards campaign lifetimes."
        },
        { 
          title: "Brand Advocacy Campaigns", 
          desc: "Building strong corporate communities using data-driven narrative patterns on major target channels.",
          p1: "Turn standard platform profiles into active user gathering hubs by curating professional narratives matching customer pain-points perfectly.",
          p2: "We maintain consistent brand tones that build long-term corporate trust while increasing active dialogue across major visibility paths.",
          p3: "By encouraging user-generated content validation, structural referral programs, and transparent discussion panels, we convert standard customers into vocal brand defenders. This continuous community layer feeds directly into your product improvement cycles while establishing an organic shield against negative competitive market pressures.",
          p4: "Our team coordinates consistent publishing pipelines to match peak interaction timeframes across global regions. This systematic distribution maximizes baseline corporate profile exposure records organically."
        },
        { 
          title: "Viral Content Blueprinting", 
          desc: "Algorithmically optimized high-impact media designed to maximize structural share loops.",
          p1: "Our creative systems engineer short-form interactive loops tailored precisely to match evolving platform distribution algorithm filters.",
          p2: "We leverage fast-paced hooks and culturally relevant engagement methods to drive high organic reach cycles for your digital product releases.",
          p3: "Every asset produced goes through structural format adjustments ensuring maximum viewer retention within the first critical seconds of playback. We align content topics with real-time cultural discussions, triggering psychological sharing vectors that accelerate your brand's presence across major media streams.",
          p4: "We systematically analyze post performance parameters to uncover successful layout variables. This iterative production methodology stabilizes your baseline reach numbers over extended marketing horizons."
        },
        { 
          title: "Influencer Core Pipelines", 
          desc: "Comprehensive creator matching setups mapping direct commercial funnels for brand exposure.",
          p1: "We vet and source relevant profile partners possessing genuine customer authority to showcase your products to active target niches.",
          p2: "From tracking key contractual arrangements to executing unified delivery strategies, we ensure every partner alignment returns clear attribution analytics.",
          p3: "We look beyond raw follower metrics to analyze true engagement depth, historical conversions, and audience demographic matches. This data-backed curation ensures your message is delivered by creators who command real trust, producing high response rates and measurable product sales.",
          p4: "Our pipeline management handles product shipments, tracking codes, and approval timelines. This structured tracking system eliminates communication delays and keeps media schedules predictable."
        },
        { 
          title: "Social Listening Analytics", 
          desc: "Real-time user sentiment tracking to programmatically adjust live campaign optimization vectors.",
          p1: "We monitor multi-channel digital mentions to isolate active market sentiment changes regarding your products or direct competitive alternatives.",
          p2: "This actionable tracking data maps fast modifications into active performance funnels, safeguarding corporate positioning patterns dynamically.",
          p3: "Our predictive tracking models monitor key industry words and semantic brand evaluations continuously across thousands of text feeds. This gives your decision-makers early warning indicators regarding market shifts, enabling quick PR course corrections and timely competitive adaptations.",
          p4: "This detailed scanning framework categorizes specific product complaints automatically into actionable engineering lists. This lets your product teams patch software pain points based directly on consumer feedback."
        }
      ]
    },
    "Graphic Designing": {
      slug: "/services/graphic-designing",
      items: [
        { 
          title: "Vector Brand Identities", 
          desc: "Scalable modern emblem designs mapped alongside unified typographic system standard guidelines.",
          p1: "We conceptualize and build responsive visual systems that present your business values clearly across physical and virtual corporate asset layouts.",
          p2: "Every delivery includes pixel-perfect icon variations, detailed color hierarchy charts, and comprehensive rule sheets to enforce consistency.",
          p3: "Our visual branding solutions are engineered mathematically to retain layout clarity from tiny mobile application buttons up to massive billboard displays. We ensure that your brand aesthetics remain instantly recognizable across a variety of marketing channels, digital assets, and corporate packages.",
          p4: "We construct these design libraries to sync directly with popular modern prototyping interfaces. This enables internal creative teams to build consistent content layouts quickly without deviating from original brand guidelines."
        },
        { 
          title: "Interactive UI Design Systems", 
          desc: "Component-focused design frames engineered inside Figma layouts for swift frontend transitions.",
          p1: "Our designers deploy responsive interface prototypes constructed inside organized component libraries matching modern engineering realities.",
          p2: "This ensures your frontend transitions execute cleanly by incorporating precise spacing documentation, fluid dark-mode options, and typography configurations.",
          p3: "We apply atomic design parameters throughout our creative assets, establishing reusable tokens for borders, shadows, layout shapes, and animation states. This structured documentation minimizes engineering design interpretation errors, significantly reducing development cycles and ensuring a unified product UI look.",
          p4: "Every prototype goes through extreme screen testing layouts inside our workspace setups before engineering transfers happen. This limits design regressions and keeps responsive interactions fluid across diverse hardware setups."
        },
        { 
          title: "Marketing Collateral Assets", 
          desc: "High-conversion digital ad templates engineered across strict platform layout sizes.",
          p1: "We craft targeted promotional display layouts built intentionally to draw viewer attention and increase downstream registration actions.",
          p2: "Each graphic configuration undergoes size variant testing to fit digital placement spaces perfectly without pixel distortions or text clipping.",
          p3: "By organizing clear focal structures, custom layout separations, and highly visible call-to-action blocks, our designs consistently score higher engagement metrics. We deliver flexible source files structured for rapid content variations, helping your marketing groups deploy new updates smoothly.",
          p4: "Our asset management systems catalog your ongoing media templates safely within cloud setups. This centralized setup gives your marketing assets immediate access points, cutting content layout cycle delays."
        },
        { 
          title: "Custom Vector Illustration", 
          desc: "Unique graphic assets drafted carefully to maintain consistent visual brand communications.",
          p1: "We produce distinct mathematically calculated graphic assets tailored precisely around unique creative parameters of your platform's story structure.",
          p2: "These custom layouts inject premium visual appeal across web applications, replacing generic template styles with unique brand illustrations.",
          p3: "Our illustration design methodologies emphasize geometric precision and tailored brand styling. This ensures that every tailored icon set, data graphic, or mascot asset coordinates with your corporate messaging guidelines, improving user affinity metrics across all consumer touchpoints.",
          p4: "We supply our illustration nodes across raw formats to keep future changes completely unconstrained. This asset management allows internal designers to resize custom graphics without encountering pixel distortions."
        },
        { 
          title: "Premium Motion Graphics", 
          desc: "Fluid UI micro-interactions created explicitly to support smooth user journey transformations.",
          p1: "Enhance user engagement by embedding premium interface transitions and dynamic text behaviors inside key application sequences.",
          p2: "We maintain highly optimized lightweight asset sizes to prevent layout loading lags while maintaining top-tier frame rendering playback.",
          p3: "Our motion design assets use highly performant formatting wrappers like Lottie or custom CSS configurations to render smoothly on lower-tier mobile terminals. These clean micro-interactions deliver positive sensory confirmations for complex interactive procedures, guiding users smoothly through product flows.",
          p4: "We synchronize visual timing charts perfectly with key backend execution updates. This parallel rendering system hides server delays behind smooth transitions, making user wait cycles feel faster."
        }
      ]
    },
    "Web Hosting": {
      slug: "/services/web-hosting",
      items: [
        { 
          title: "Managed AWS Cloud Stacks", 
          desc: "Isolated cloud container frameworks running smart load balancing and autoscaling actions.",
          p1: "We construct enterprise cloud structures with custom automated container configurations to maintain fast responses during unexpected traffic spikes.",
          p2: "Our server setups provide maximum application availability margins through continuous health checks and isolated microservice storage layers.",
          p3: "We integrate automated container orchestration controls that adjust system resources in tandem with changing transactional volumes. This dynamic configuration prevents sudden service crashes during sales events while maintaining optimal cost efficiencies by scaling down active resources during quiet hours.",
          p4: "Our hosting team handles security patches and OS kernel updates automatically at scheduled background intervals. This continuous monitoring layout shields your backend environments from service vulnerabilities without interrupting client routines."
        },
        { 
          title: "Blazing Edge CDN Controls", 
          desc: "Global content caching distributions configured to maintain minimum request delays.",
          p1: "Distribute your application assets globally across ultra-fast local memory layers to dramatically slash site loading delays worldwide.",
          p2: "By routing visitor requests through optimal geographical entryways, we keep static image and text delivery instantaneous for every terminal.",
          p3: "Our content configuration setups contain optimized rule fields that handle file compressions, image modifications, and dynamic cache tracking automatically at edge locations. This unburdens your core cloud systems, leading to high speed records and enhanced search engine indexing scores globally.",
          p4: "We pair these setups with advanced cache invalidation rules that refresh modified site content layout variations across global edge points instantly. This keeps your global user baselines connected to real-time static assets."
        },
        { 
          title: "Zero-Downtime Migration Ops", 
          desc: "Safe structural server transfers engineered without data corruption or production halts.",
          p1: "We handle complex multi-tier system data transfers between separate hosting environments with careful verification protocols.",
          p2: "Your live users remain completely unaffected during structural server shifts as we execute background replication actions flawlessly.",
          p3: "Our infrastructure team sets up parallel runtime setups and dual-routing DNS configurations to test stability metrics thoroughly before executing full structural handovers. This detailed management framework guarantees that your enterprise transitions operations without experiencing data fragmentation or communication delays.",
          p4: "We run end-to-end relational sync logic checks across your database systems post handover to protect records. This verification step ensures structural data files match previous configurations identically."
        },
        { 
          title: "Automated Backup Isolation", 
          desc: "Encrypted structural point-in-time snapshots protecting system code-trees securely.",
          p1: "Protect precious business transactions via isolated, encrypted time-interval storage rules capturing full systems code states periodically.",
          p2: "If database anomalies occur, our structured extraction processes facilitate full system rollback states safely within mere minutes.",
          p3: "Every historical record is compiled across isolated storage clouds located away from the primary server infrastructure to protect against system exploits. We run automated integrity validations on historical logs periodically to ensure all data assets are instantly restorable during emergency events.",
          p4: "Our storage architecture relies on immutable data policies that block accidental deletions or ransomware overwrites. This high level safety framework locks your system recovery points securely against security incidents."
        },
        { 
          title: "SSL & Advanced Firewall Guard", 
          desc: "Advanced threat filtering blocks preventing DDoS waves from reaching target backends.",
          p1: "We build multi-layered security walls in front of your network access spaces to filter out malicious connection signals before they affect operations.",
          p2: "Continuous security updates safeguard user entry forms while providing fully automated renewal structures for all data certificates.",
          p3: "Our security controls include deep packet inspection logic capable of neutralizing sophisticated application-layer threats instantly. By enforcing end-to-end data encryptions alongside continuous structural scanning frameworks, we guarantee complete transaction security across your web platform.",
          p4: "We pair these blockades with strict geo-location filtering and rate-limiting profiles built to neutralize malicious bots. This perimeter shielding preserves your processing power purely for real transactional connections."
        }
      ]
    },
    "AI Automation": {
      slug: "/services/ai-automation",
      items: [
        { 
          title: "LLM Pipeline Customization", 
          desc: "Fine-tuning localized AI models to handle semantic operations and internal knowledge graphs.",
          p1: "We connect advanced context models to your proprietary internal business documentation to generate high-accuracy operational responses securely.",
          p2: "These secure systems help reduce search times across corporate records while preventing information leakage via strict system boundaries.",
          p3: "By leveraging RAG (Retrieval-Augmented Generation) frameworks and custom vector index arrangements, our models provide factual data citations based purely on internal files. This suppresses standard AI hallucinations, turning complex unstructured datasets into useful corporate insights.",
          p4: "Our fine-tuning protocols keep data isolated within your private dedicated server environments. This setup completely stops public engines from scraping internal records, complying fully with enterprise compliance expectations."
        },
        { 
          title: "Workflow Automation Syncs", 
          desc: "Eliminating manual processing loops by interconnecting distinct cross-platform APIs safely.",
          p1: "We engineer custom cloud triggers that automatically bridge your CRMs, data storage pools, and notification tools without human delays.",
          p2: "Replacing manual file sorting routines with automated computational routines drastically cuts operating expenses while preventing manual data errors.",
          p3: "Our engineering team sets up detailed retry frameworks and error tracking mechanisms to handle data anomalies across external apps without system failures. These secure software configurations handle thousands of repetitive transactional assignments daily, allowing staff to focus on strategic goals.",
          p4: "Each automation system includes secure status logging frameworks that summarize daily processing flows inside clear report files. This tracking provides complete visibility regarding external system interactions instantly."
        },
        { 
          title: "Predictive Analytics Systems", 
          desc: "Smart computational matrices evaluating complex transactional histories to map demand projections.",
          p1: "We deploy analytical processing systems that evaluate customer history patterns to discover latent operational opportunities ahead of time.",
          p2: "These data insights help you plan resource distributions accurately, minimizing inventory waste margins through structured predictive outputs.",
          p3: "Our systems use custom statistical learning configurations that adjust parameters automatically as new market metrics load into databases. This adaptive processing logic delivers highly refined probability maps for sales developments, operational trends, and consumer churn metrics.",
          p4: "We compile these probability curves into clean visualization interfaces built to assist leadership decisions. This analytical clarity shifts strategic adjustments from speculative guesses into data backed choices."
        },
        { 
          title: "Cognitive Document Processing", 
          desc: "Automated neural extractions separating unstructured textual content into categorized JSON feeds.",
          p1: "Convert disorganized input data like email structures or invoice sheets into structured data pipelines automatically using vision algorithms.",
          p2: "This structured stream feeds directly into central systems databases, saving accounting teams hours of manual verification labor.",
          p3: "Our advanced verification architectures use highly trained natural language models to extract complex data records from poorly formatted physical printouts or dense multi-page contracts. This cognitive layer flags missing parameter lines instantly, maintaining high data accuracy records universally.",
          p4: "The processing system scales content extraction volumes continuously across elastic background queues. This data workflow cleans up immense historic document backlogs quickly without causing processing holdups."
        },
        { 
          title: "AI-Driven Customer Care", 
          desc: "Deploying production-ready chat interfaces capable of sorting tier-1 inquiries simultaneously.",
          p1: "Integrate production-ready autonomous conversational agents that resolve high-volume client inquiries instantly in dozens of different languages.",
          p2: "By solving basic tracking or billing requests autonomously, your support division retains optimal bandwidth to handle complex high-priority cases.",
          p3: "These context-aware support tools integrate directly with your centralized shipping and user databases to provide instantaneous status updates securely. The system tracks user tone and intent carefully, smoothly handing over edge-case client tracking tickets to your live personnel teams when needed.",
          p4: "We embed automatic conversation summaries inside your central ticketing dashboards. This comprehensive log context gives human operators instantaneous understanding when resolving escalated customer requests."
        }
      ]
    }
  };

  const tabs = Object.keys(servicesData);

  return (
    <section className="relative z-40 w-full bg-[#06020a] text-white py-24 px-6 md:px-12 overflow-hidden min-h-[850px] flex items-center font-poppins sans-serif">
      
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="flex flex-col mb-16">
          <div className="inline-flex items-center gap-2 text-xs md:text-sm font-medium tracking-wide text-purple-300 bg-purple-500/10 px-4 py-1.5 rounded-full border border-purple-500/20 w-fit mb-4 font-poppins sans-serif capitalize">
            <span className="w-2 h-2 rounded-full bg-[#a855f7] shadow-[0_0_10px_#a855f7]" />
            Capabilities
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white/95 leading-tight font-syne capitalize">
            Our Services
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            {tabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="text-left w-full transition-all duration-300 py-2 focus:outline-none group"
                >
                  <h3 className={`text-2xl sm:text-3xl md:text-4xl lg:text-4xl tracking-tight transition-all duration-500 font-syne capitalize ${
                    isActive 
                      ? "text-purple-400 font-bold translate-x-2" 
                      : "text-zinc-600 hover:text-zinc-400"
                  }`}>
                    {tab}
                  </h3>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 min-h-[450px] bg-zinc-950/40 border border-zinc-800/80 rounded-3xl p-6 md:p-8 backdrop-blur-md relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-1"
              >
                {servicesData[activeTab].items.map((item) => (
                  <div
                    key={item.title}
                    onClick={() => setSelectedSubService(item)}
                    className="flex items-center justify-between p-4 rounded-xl border-b border-zinc-900 hover:bg-white/[0.02] transition-all duration-200 cursor-pointer group"
                  >
                    <span className="text-lg font-light text-zinc-300 group-hover:text-purple-300 transition-colors font-poppins sans-serif first-letter:capitalize">
                      {item.title}
                    </span>
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0 text-xs text-purple-400 font-medium font-poppins sans-serif capitalize">
                      View Details &rarr;
                    </div>
                  </div>
                ))}

                <div className="mt-6 pt-4 border-t border-zinc-900 flex justify-end">
                  <Link href={servicesData[activeTab].slug}>
                    <span className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-purple-400 hover:text-purple-300 transition-colors cursor-pointer font-poppins sans-serif">
                      View All {activeTab} Solutions &rarr;
                    </span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Drawer Layout Framework */}
      <AnimatePresence>
        {selectedSubService && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSubService(null)}
              className="fixed inset-0 bg-black/80 z-[100] cursor-pointer backdrop-blur-sm"
              style={{ position: "fixed" }}
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 240 }}
              className="fixed right-0 top-0 bottom-0 h-screen w-full md:w-[60%] lg:w-[50%] bg-[#090514] border-l border-zinc-800/80 p-8 md:p-12 z-[100] shadow-[-25px_0_60px_rgba(0,0,0,0.95)] flex flex-col justify-start overflow-y-auto"
              style={{ position: "fixed" }}
              onWheel={(e) => e.stopPropagation()}
              onTouchMove={(e) => e.stopPropagation()}
            >
              <div className="w-full flex flex-col">
                <div className="flex justify-end items-center mb-8">
                  <button
                    onClick={() => setSelectedSubService(null)}
                    className="w-10 h-10 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white transition-all transform hover:rotate-90 duration-200"
                  >
                    ✕
                  </button>
                </div>

                {/* Subservice Drawer Title */}
                <h4 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-6 bg-gradient-to-r from-white to-purple-400 bg-clip-text text-transparent font-syne capitalize">
                  {selectedSubService.title}
                </h4>
                
                {/* Paragraph 1 */}
                <p className="text-zinc-300 text-sm md:text-base leading-relaxed mb-4 font-light font-poppins sans-serif">
                  {selectedSubService.p1}
                </p>

                {/* Paragraph 2 */}
                <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-4 font-light font-poppins sans-serif">
                  {selectedSubService.p2}
                </p>

                {/* Paragraph 3 */}
                <p className="text-zinc-500 text-sm md:text-base leading-relaxed mb-4 font-light font-poppins sans-serif">
                  {selectedSubService.p3}
                </p>

                {/* Paragraph 4 (Extra spacing cover block) */}
                <p className="text-zinc-500/80 text-sm md:text-base leading-relaxed font-light font-poppins sans-serif">
                  {selectedSubService.p4}
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}