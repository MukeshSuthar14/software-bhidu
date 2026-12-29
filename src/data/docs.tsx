import { ApiFixGame } from "@/components/docs/ApiFixGame";
import { CloudStack } from "@/components/docs/CloudStack";
import { GradientGame } from "@/components/docs/GradientGame";
import { McpWires } from "@/components/docs/McpWires";
import { OsiGame } from "@/components/docs/OsiGame";
import { RushHourGame } from "@/components/docs/RushHourGame";
import {
  AreWeThereYet,
  DoubleSpend,
  FakeFare,
  HeavyStack,
  KeySweep,
  MidnightMeter,
  PoolJam,
  PostcardSpy,
  ReadRush,
  RowHunt,
  WireMess,
} from "@/components/docs/Scenes";
import { Solve } from "@/components/docs/Solve";
import { SorterGame } from "@/components/docs/SorterGame";
import { Toggle } from "@/components/docs/Toggle";
import {
  ChatTraffic,
  DbCopies,
  PoolQueue,
  RaceLanes,
  RedisKeys,
  RequestPath,
  RowScan,
  WireView,
} from "@/components/docs/Visuals";
import { VmBill } from "@/components/docs/VmBill";
import { WhereConsole } from "@/components/docs/WhereConsole";

interface DocVideo {
  id: string;
  label: string;
  isShort?: boolean;
}

interface DocEntry {
  /** Used as the #anchor, so keep it stable */
  id: string;
  title: string;
  intro: string;
  isGame?: boolean;
  /** Animated problem to solve, shown above the visual. Games don't need one. */
  solve?: React.ReactNode;
  visual: React.ReactNode;
  rule: string;
  videos: DocVideo[];
}

interface DocTopic {
  slug: string;
  title: string;
  description: string;
  seriesSlug?: string;
  entries: DocEntry[];
}

/** To add a doc: add an entry here. The hub, topic page and sitemap pick it up. */
export const DOC_TOPICS: DocTopic[] = [
  {
    slug: "chalo-system-design",
    title: "Chalo App System Design",
    description: "Uber jaisa app banate hain. Pehle todte hain, phir jodte hain.",
    seriesSlug: "chalo-system-design",
    entries: [
      {
        id: "rush-hour",
        title: "6 baje ki rush, Chalo bacha",
        intro: "Tu on-call hai. Har baar kuch tootega. Sahi piece laga, app zinda rakh.",
        isGame: true,
        visual: <RushHourGame />,
        rule: "Pehle dikkat dekh, phir piece jod. Bina dikkat ke Redis lagana fashion hai.",
        videos: [
          { id: "TbiDBMjiGGQ", label: "System design roadmap, 6 steps" },
          { id: "5RdrFr2fA8Y", label: "Load balancer", isShort: true },
          { id: "1dq0w0oIVTk", label: "Message queue", isShort: true },
          { id: "mLR-SLlWZsU", label: "Vertical vs horizontal scaling", isShort: true },
        ],
      },
      {
        id: "book-ride",
        title: "Book Ride dabaya, phir kya hua?",
        intro: "Ek second ke andar request paanch stops karti hai.",
        solve: (
          <Solve
            question="Rider ne app hack karke ₹1 ka fare bhej diya. Kaise rokega?"
            options={[
              { label: "Server pe fare calculate kar" },
              { label: "App mein fare ka box chhupa de", oops: "Hacker box nahi, seedha API ko call karta hai." },
              { label: "Rider ko sorry bol de", oops: "Sorry se driver ka petrol nahi aata." },
            ]}
            win="Client ka ₹1 kachre mein. Server ne khud ₹249 nikala."
            problem={<FakeFare />}
            solved={<FakeFare isSolved />}
          />
        ),
        visual: <RequestPath />,
        rule: "Client pe bharosa mat kar. Fare server pe hi calculate hoga.",
        videos: [
          { id: "6jN-U9gmW_U", label: "Client to server deep dive" },
          { id: "69GKOxe5NLo", label: "Client aur server", isShort: true },
        ],
      },
      {
        id: "sql-nosql-cache",
        title: "SQL, NoSQL ya cache?",
        intro: "Chalo ka data aa raha hai. Har cheez ko sahi jagah rakh.",
        isGame: true,
        visual: (
          <SorterGame
            bins={["SQL", "NoSQL", "Redis cache"]}
            items={[
              { label: "Ride ka payment", answer: 0, why: "Paisa hai. Ya poora hoga, ya kuch nahi." },
              { label: "Driver ki GPS location, har 3 second", answer: 1, why: "Likhna bahut zyada hai. Load kai servers pe baant de." },
              { label: "Andheri ka surge price", answer: 2, why: "10 lakh log wahi number padhte hain, aur woh kam badalta hai." },
              { label: "Wallet balance, payment ke waqt", answer: 0, why: "Purana balance dikha toh paisa gaya. Live SQL se padh." },
              { label: "Ride history ke 100 TB GPS logs", answer: 1, why: "Bahut bada data. Tukdon mein kai machines pe rakh." },
            ]}
          />
        ),
        rule: "Paisa SQL mein, location NoSQL mein, baar baar padha jaane wala cache mein.",
        videos: [
          { id: "EoUHAyKNQt8", label: "Database, Geohash, sharding" },
          { id: "CotFRaMp-HY", label: "Caching aur Redis" },
          { id: "3Pk8SNGOHKo", label: "SQL ya NoSQL?", isShort: true },
          { id: "cGcj01EM6gU", label: "Redis cache", isShort: true },
        ],
      },
      {
        id: "replication-sharding",
        title: "Photocopy ya tukde?",
        intro: "Database bhar gaya. Do ilaaj hain, aur dono alag bimari ke liye.",
        solve: (
          <Solve
            question="Data chhota hai, par padhne wale 10 guna ho gaye. Kya karega?"
            options={[
              { label: "Data ke tukde kar (sharding)", oops: "Tukde bade data ke liye hain. Yahan data chhota hai, padhne wale zyada." },
              { label: "Database restart kar", oops: "Restart hote hi wahi bheed phir aayegi." },
              { label: "Copies bana (replication)" },
            ]}
            win="Teen copies, bheed bat gayi. Writes ab bhi primary pe jaayenge."
            problem={<ReadRush />}
            solved={<ReadRush isSolved />}
          />
        ),
        visual: (
          <Toggle
            labels={["Replication", "Sharding"]}
            before={<DbCopies isSharded={false} />}
            after={<DbCopies isSharded />}
          />
        ),
        rule: "Zyada reads: replication. Bada data: sharding.",
        videos: [
          { id: "mDh4OGCJ1oU", label: "Replication vs sharding", isShort: true },
          { id: "EoUHAyKNQt8", label: "Database, Geohash, sharding" },
        ],
      },
    ],
  },
  {
    slug: "api-mistakes",
    title: "API Mistakes",
    description: "Teri API slow kyun hai? Khud theek karke dekh.",
    seriesSlug: "slow-api",
    entries: [
      {
        id: "fix-slow-api",
        title: "7 second ki API ko 1 second mein la",
        intro: "Boss ne kaha aaj hi chahiye. Kam se kam fix mein 1,000 ms ke neeche la.",
        isGame: true,
        visual: <ApiFixGame />,
        rule: "Pehle naap, phir sabse bada time khaane wala theek kar.",
        videos: [
          { id: "qpTpMB2R3qg", label: "N+1, SELECT *, caching", isShort: true },
          { id: "yqJNcsfMhek", label: "Timeout aur heavy work", isShort: true },
          { id: "JFkKj5cxuq4", label: "Final checklist", isShort: true },
        ],
      },
      {
        id: "index",
        title: "Hari row dhoondh",
        intro: "Same table, same query. Fark sirf index ka hai.",
        solve: (
          <Solve
            question="Hari ko dhoondhne mein 3.2 second. Sahi ilaaj?"
            options={[
              { label: "Bada server le", oops: "Bada server bhi har row padhega, bas thoda jaldi." },
              { label: "Naam pe index laga" },
              { label: "SELECT * kar de", oops: "Ab har row poori bhi padhega. Aur slow." },
            ]}
            win="Index ne seedha hari ka address de diya."
            problem={<RowHunt />}
            solved={<RowHunt isSolved />}
          />
        ),
        visual: (
          <Toggle
            labels={["Bina index", "Index ke saath"]}
            before={<RowScan hasIndex={false} />}
            after={<RowScan hasIndex />}
          />
        ),
        rule: "WHERE LOWER(email) likha toh normal index kaam nahi aayega. Column ko seedha compare kar.",
        videos: [
          { id: "Z-i-B5HegWs", label: "Index lagaya phir bhi slow?", isShort: true },
          { id: "uAHmPRcCp08", label: "Backend ki 3 galtiyan", isShort: true },
        ],
      },
      {
        id: "connection-pool",
        title: "10 connection, 50 request",
        intro: "Database theek hai, line lambi hai. Har row 10 requests hai, number batata hai kab chance mila.",
        solve: (
          <Solve
            question="Transaction ke andar email ja raha hai, baaki sab line mein. Kya karega?"
            options={[
              { label: "Pool ko 10,000 kar de", oops: "Database hi baith jayega. Har connection memory khaata hai." },
              { label: "Timeout hata de", oops: "Ab line kabhi khatam hi nahi hogi." },
              { label: "Email ko transaction ke bahar nikaal" },
            ]}
            win="COMMIT 50 ms mein, email queue se. Line chal padi."
            problem={<PoolJam />}
            solved={<PoolJam isSolved />}
          />
        ),
        visual: (
          <Toggle
            labels={["Lamba transaction", "Chhota transaction"]}
            before={<PoolQueue isShort={false} />}
            after={<PoolQueue isShort />}
          />
        ),
        rule: "Transaction ke andar vendor API ya email mat bhej. Kaam kar, COMMIT kar, nikal.",
        videos: [{ id: "a97bmerakik", label: "Connection pool aur lamba transaction", isShort: true }],
      },
    ],
  },
  {
    slug: "backend-tips",
    title: "Backend Tips",
    description: "Woh galtiyan jo production mein hi yaad aati hain. Yahan kar le, free hai.",
    entries: [
      {
        id: "where-bhool-gaya",
        title: "WHERE bhool gaya, sab Rahul",
        intro: "Yeh table todne ke liye hi hai. Pehle bina BEGIN ke tod, phir BEGIN ke saath.",
        isGame: true,
        visual: <WhereConsole />,
        rule: "Pehle same WHERE se SELECT, phir BEGIN, UPDATE, check, COMMIT.",
        videos: [{ id: "s_4AZRVJY6o", label: "UPDATE mein WHERE bhool gaya", isShort: true }],
      },
      {
        id: "race-condition",
        title: "₹500 the, ₹1,000 nikle",
        intro: "ATM aur phone se ek hi pal mein paisa nikala. Upar se neeche padh.",
        solve: (
          <Solve
            question="₹500 the, dono jagah se nikal gaye. Kaise bachega?"
            options={[
              { label: "Balance do baar check kar", oops: "Dono do baar bhi ₹500 hi dekhenge." },
              { label: "Row pe lock laga" },
              { label: "Server fast kar de", oops: "Fast server pe race aur fast hogi." },
            ]}
            win="ATM ne lock liya. Phone ruka, phir ₹0 dekha."
            problem={<DoubleSpend />}
            solved={<DoubleSpend isSolved />}
          />
        ),
        visual: (
          <Toggle
            labels={["Bina lock", "Lock ke saath"]}
            before={<RaceLanes hasLock={false} />}
            after={<RaceLanes hasLock />}
          />
        ),
        rule: "Padh ke likhna hai aur paisa hai? Row lock kar.",
        videos: [{ id: "zTYnuDjqCg8", label: "Race condition vs database lock", isShort: true }],
      },
      {
        id: "redis-prefix",
        title: "Staging test, prod logout",
        intro: "Ek Redis, do environment, ek hi key.",
        solve: (
          <Solve
            question="Staging ke test ne asli users ko logout kar diya. Fix?"
            options={[
              { label: "Key ke aage prod: aur stg: laga" },
              { label: "Test raat ko chala", oops: "Raat ke users bhi users hain, bhidu." },
              { label: "FLUSHALL kar", oops: "Ab sab logout. Tu bhi." },
            ]}
            win="Jhaadu sirf stg: pe chala. Prod safe."
            problem={<KeySweep />}
            solved={<KeySweep isSolved />}
          />
        ),
        visual: (
          <Toggle
            labels={["Bina prefix", "Prefix ke saath"]}
            before={<RedisKeys hasPrefix={false} />}
            after={<RedisKeys hasPrefix />}
          />
        ),
        rule: "Redis share hai toh har key ke aage environment ka naam.",
        videos: [{ id: "07C7ggX0YRA", label: "Redis prefix bug", isShort: true }],
      },
    ],
  },
  {
    slug: "protocols",
    title: "Protocols",
    description: "Data raaste mein kaise jaata hai, aur beech mein kaun dekh raha hai.",
    entries: [
      {
        id: "tcp-udp",
        title: "Courier ya scooter?",
        intro: "TCP courier hai: receipt leta hai. UDP scooter hai: phenka aur nikla.",
        isGame: true,
        visual: (
          <SorterGame
            bins={["TCP", "UDP"]}
            items={[
              { label: "Bank payment", answer: 0, why: "Ek bhi byte gum nahi hona chahiye." },
              { label: "Video call", answer: 1, why: "Ek frame gaya toh gaya. Ruk ke wait karna usse bura hai." },
              { label: "PDF download", answer: 0, why: "Aadhi file kisi kaam ki nahi." },
              { label: "Online game mein player ki position", answer: 1, why: "Purani position dobara bhejne ka kya fayda? Nayi aa rahi hai." },
              { label: "HTTP/3 kis ke upar chalta hai?", answer: 1, why: "HTTP/3 QUIC pe hai, aur QUIC UDP pe. Bharosa QUIC khud sambhaalta hai." },
            ]}
          />
        ),
        rule: "Sahi data chahiye toh TCP. Speed chahiye toh UDP.",
        videos: [
          { id: "V7AzfEEcCBw", label: "TCP vs UDP", isShort: true },
          { id: "dOifqoT47HQ", label: "HTTP/3 aur QUIC", isShort: true },
        ],
      },
      {
        id: "osi",
        title: "7 manzila courier office",
        intro: "Packet upar se neeche ja raha hai. Har floor pe sahi layer bitha.",
        isGame: true,
        visual: <OsiGame />,
        rule: "Debug neeche se kar: cable, IP, port, phir app.",
        videos: [{ id: "TC6sJm5LpCQ", label: "OSI model, real examples" }],
      },
      {
        id: "https",
        title: "Ek chhota s",
        intro: "Cafe ka free Wi-Fi, aur tu login kar raha hai.",
        solve: (
          <Solve
            question="Cafe ke Wi-Fi pe hacker tera password padh raha hai. Kya karega?"
            options={[
              { label: "Password base64 kar de", oops: "base64 taala nahi hai. Koi bhi ek second mein khol lega." },
              { label: "HTTPS laga" },
              { label: "Wi-Fi ka naam badal", oops: "Naam badla, hacker wahi hai." },
            ]}
            win="Lifafa seal. Hacker ko sirf 9f#x!Q dikha."
            problem={<PostcardSpy />}
            solved={<PostcardSpy isSolved />}
          />
        ),
        visual: (
          <Toggle
            labels={["HTTP", "HTTPS"]}
            before={<WireView isHttps={false} />}
            after={<WireView isHttps />}
          />
        ),
        rule: "Login, payment, token: hamesha HTTPS.",
        videos: [
          { id: "mIna2H-DHQw", label: "HTTP vs HTTPS", isShort: true },
          { id: "xwfonT0VvFk", label: "SSH aur keys", isShort: true },
        ],
      },
      {
        id: "websocket",
        title: "Message aaya kya? Aaya kya?",
        intro: "Har khaana ek second hai. Hara matlab message aaya.",
        solve: (
          <Solve
            question="App har second poochti hai: message aaya kya? Server pareshan. Fix?"
            options={[
              { label: "Har 0.1 second pooch", oops: "Ab server 10 guna pareshan." },
              { label: "User ko bol refresh kare", oops: "2005 se call aaya, website wapas maang rahe hain." },
              { label: "WebSocket khol" },
            ]}
            win="Ek line khuli. Message aate hi server khud bolega."
            problem={<AreWeThereYet />}
            solved={<AreWeThereYet isSolved />}
          />
        ),
        visual: (
          <Toggle
            labels={["Polling", "WebSocket"]}
            before={<ChatTraffic isSocket={false} />}
            after={<ChatTraffic isSocket />}
          />
        ),
        rule: "Chat, live score, cab tracking: WebSocket.",
        videos: [
          { id: "Vc_0i6bRbSQ", label: "Polling vs WebSocket", isShort: true },
          { id: "iQXFHjWfZro", label: "WebRTC", isShort: true },
        ],
      },
    ],
  },
  {
    slug: "ai-engineering",
    title: "AI Engineering",
    description: "Machine kaise seekhti hai, aur kab AI ki zaroorat hi nahi hai.",
    seriesSlug: "ai-engineering",
    entries: [
      {
        id: "ai-ya-if-else",
        title: "Har cheez mein GenAI mat ghusa",
        intro: "Food delivery app ke kaam aa rahe hain. Sabse sasta tool jo kaam kar de, woh chun.",
        isGame: true,
        visual: (
          <SorterGame
            bins={["If-else", "Machine Learning", "Deep Learning", "GenAI"]}
            items={[
              { label: "Cart ₹500 se upar, toh free delivery", answer: 0, why: "Fixed rule hai. 0.01 ms, zero cost." },
              { label: "Photo mein burger jala hua hai?", answer: 2, why: "Photo samajhni hai. Yeh neural network ka kaam hai." },
              { label: "Delivery time ka andaaza, purane orders se", answer: 1, why: "Table wala data, ek number chahiye. ML kaafi hai." },
              { label: "Gusse wale customer ko reply likhna", answer: 3, why: "Naya content banana hai. Yahan LLM ka paisa vasool." },
              { label: "Coupon expire hua ya nahi", answer: 0, why: "Do dates compare kar. LLM ko mat jagaa." },
            ]}
          />
        ),
        rule: "Fixed rule pe code likh. Naya content banana ho tab GenAI bula.",
        videos: [
          { id: "8zlDWlxO1nM", label: "AI vs ML vs DL vs GenAI" },
          { id: "t1lZxidyDiI", label: "100x cloud bill trap", isShort: true },
        ],
      },
      {
        id: "gradient-descent",
        title: "Aankh pe patti, pahad se utar",
        intro: "Machine galti (loss) kam karte karte seekhti hai. Teeno learning rate try kar.",
        isGame: true,
        visual: <GradientGame />,
        rule: "Loss har step pe badh raha hai? Learning rate kam kar.",
        videos: [{ id: "-4vOpYk0aH4", label: "Gradient descent" }],
      },
      {
        id: "mcp",
        title: "AI ka USB-C port",
        intro: "Har AI app ko har tool se jodna hai. Slider hila aur taar gin.",
        solve: (
          <Solve
            question="3 AI apps, 4 tools, 12 alag connectors. Kaise suljhega?"
            options={[
              { label: "Sab MCP bolein" },
              { label: "Har jodi ka naya connector likh", oops: "Wahi toh 12 taar hain. 13va mat jod." },
              { label: "Sirf ek app rakh", oops: "Baaki do team tujhe dhoondh rahi hain." },
            ]}
            win="12 se 7. Ek baar plug bana, sab jagah laga."
            problem={<WireMess />}
            solved={<WireMess isSolved />}
          />
        ),
        visual: <McpWires />,
        rule: "Tool ek baar MCP plug banaye, har AI app use kar le.",
        videos: [
          { id: "Zf9ietG0Cb4", label: "MCP protocol, step by step" },
          { id: "XbPtJTv35xg", label: "MCP in 30 seconds", isShort: true },
        ],
      },
    ],
  },
  {
    slug: "cloud",
    title: "Cloud",
    description: "Server kiraye pe liya hai. Meter chal raha hai, bhidu.",
    entries: [
      {
        id: "vm-bill",
        title: "₹57,600 ka bill",
        intro: "Testing ke liye VM liya aur band karna bhool gaya. Slider aage badha.",
        solve: (
          <Solve
            question="Testing khatam, sab so gaye, meter chal raha hai. Kya karega?"
            options={[
              { label: "Monitor band kar", oops: "Monitor tera hai. Server Mumbai mein jaag raha hai." },
              { label: "Kal dekhenge", oops: "Kal tak ₹1,920 aur." },
              { label: "VM band kar" },
            ]}
            win="Compute ka meter ruka. Disk ka chhota kiraya phir bhi lag sakta hai."
            problem={<MidnightMeter />}
            solved={<MidnightMeter isSolved />}
          />
        ),
        visual: <VmBill />,
        rule: "Kaam khatam, VM band. Billing alert pehle din hi laga.",
        videos: [{ id: "oOIORO3m3Eg", label: "Cloud kya hai?" }],
      },
      {
        id: "iaas-paas-saas",
        title: "Khaali flat, furnished flat, hotel",
        intro: "Kaunsi cheez tu sambhaalega, kaunsi provider? Badal ke dekh.",
        solve: (
          <Solve
            question="Tujhe sirf code chalana hai, server se panga nahi. Kya lega?"
            options={[
              { label: "Apna server kharid", oops: "Ab OS, runtime, bijli, sab tera." },
              { label: "PaaS" },
              { label: "IaaS (khaali VM)", oops: "Machine mili, par OS aur runtime phir bhi tu dekhega." },
            ]}
            win="Tu code utha, baaki provider uthayega."
            problem={<HeavyStack />}
            solved={<HeavyStack isSolved />}
          />
        ),
        visual: <CloudStack />,
        rule: "Sirf code dena hai? PaaS. Data ki zimmedari har baar teri.",
        videos: [{ id: "oOIORO3m3Eg", label: "Cloud kya hai?" }],
      },
    ],
  },
];

export function getDocTopic(slug: string): DocTopic | undefined {
  return DOC_TOPICS.find((topic) => topic.slug === slug);
}
