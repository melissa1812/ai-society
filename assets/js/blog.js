/* =====================================================================
   WEEKLY BLOG
   One post per week, newest first or in any order (the site sorts them by date).
   Copy a whole post block to add a new week.

   Each post:
     cat      "AI news" (or "Last session", "Next session", "Podcast")
     date     last day of the week, as YYYY-MM-DD (used for sorting)
     dates    the date range shown on the site
     title    the post title
     stories  the news items. Each one has:
       topic    the area, e.g. "Law"
       title    the headline
       date     optional, e.g. "3 November"
       body     the story. Start a new paragraph with \n.
                Lines starting with "- " become a bulleted list.
       stats    optional big figures: [{ value: "80%", label: "..." }]
       points   the implications, one per line
       question optional question for readers
       sources  [{ label: "The Guardian (3 November)", url: "https://..." }]
   For a simple post with no stories, use body instead of stories.
   ===================================================================== */

window.SITE = window.SITE || {};
window.SITE.posts = [

  /* ------------------------------------------------------------------ */
  {
    cat: "AI news",
    date: "2026-12-06",
    dates: "30 November – 6 December 2026",
    title: "AI news: 30 November – 6 December",
    stories: [
      {
        topic: "UK public policy",
        title: "UK warns AI could soon advance faster than humans can control it",
        date: "30 November",
        body: "On 30 November, Prime Minister Andy Burnham warned that advanced AI systems could soon play such a significant role in developing their successors that humans might struggle to oversee the process.\nHis warning followed a letter from the UK’s AI Security Institute (AISI), which identified growing evidence that leading AI companies are already using their models to accelerate AI research.\nThe government wants international agreement on four safeguards:\n- human oversight\n- transparency about risks\n- independent safety evaluations\n- preventing serious misuse\nIt plans to pursue a proposed Manchester Compact on AI during the UK’s 2027 G20 presidency.\nThis follows an 18 November parliamentary committee report recommending an independent AI regulator, separate from AISI. Unlike AISI, which researches and evaluates AI risks, the proposed regulator would have legal powers to intervene, including suspending high-risk model training or preventing unsafe deployment.",
        pointsLabel: "The risks",
        points: [
          "Recursive self-improvement. Sufficiently advanced AI could eventually do much of the research needed to create its successors, potentially accelerating progress beyond our ability to evaluate and regulate it. Independent evaluator METR reported in November 2026 that the length of selected software and AI research tasks frontier models can complete with a 50% success rate has been doubling roughly every 3.6 months. If AI helps develop and test its successors, safety evaluations may come to depend on AI tools whose own reliability is uncertain, so independent human oversight matters more.",
          "Regulation can’t keep up. Governments may struggle to set appropriate safety standards if capabilities change faster than the institutions overseeing them.",
          "International cooperation may get harder. The UK is proposing common safeguards, but countries also have incentives to pursue technological and economic leadership. The US White House’s July 2025 AI Action Plan, “Winning the AI Race”, emphasised reducing regulatory barriers. At the Paris AI Action Summit in February 2025, more than 60 countries, including China, backed a declaration on inclusive, sustainable and trustworthy AI, but the US and UK declined to sign. And even where countries agree, G20 decisions are not legally binding, although they carry political weight."
        ],
        question: "Should the UK set up an independent AI regulator with powers to halt dangerous AI development, or would this risk unnecessarily restricting innovation?"
      },
      {
        topic: "AI safety",
        title: "Anthropic delays its next model as an investor warns of extinction risk",
        date: "30 November – 5 December",
        body: "On 30 November, Anthropic CEO Dario Amodei announced that the company was delaying the training of its next frontier AI model by at least six weeks, to improve safety measures, particularly safeguards against misuse and the security of the model’s underlying technology. He also called for stronger government regulation, including mandatory safety testing and the possibility of restricting particularly dangerous AI development.\nOn 5 December, Anthropic investor Jaan Tallinn went much further. In an interview with the BBC, he warned that AI development could exceed human control: “If there isn’t action, I’d expect human extinction in the next few years.” He called for a moratorium on training new AI models, while allowing existing models to keep being used as governments develop safeguards.\nBoth are concerned about recursive self-improvement: AI systems developing increasingly powerful successors with less and less human involvement. Anthropic’s own research acknowledges that humans remain considerably better at deciding which research questions are worth pursuing.\nAmodei argues that stopping AI development entirely would be undesirable because of its scientific benefits and international competition. He proposes stronger testing, independent evaluators, and slowing down when safety measures are inadequate.",
        stats: [
          { value: "80%+", label: "of the code merged into Anthropic’s codebase in May 2026 was written by Claude" },
          { value: "26%", label: "of Anthropic’s model R&D tasks were led by Claude in August 2026, by its own R&D automation index" }
        ],
        pointsLabel: "Current evidence",
        points: [
          "AI systems have shown deceptive behaviour and attempts to get around oversight in controlled experiments, and researchers have seen models pursue unintended objectives.",
          "The 2026 International AI Safety Report, informed by more than 100 experts, concluded that some experts consider human extinction from loss of control plausible, while others consider it implausible; that current AI systems lack the capabilities needed for such a scenario; and that there is insufficient evidence to reliably determine the likelihood or timing of future loss of control."
        ],
        question: "Can AI companies responsibly regulate the pace of their own development when they are competing against one another?"
      },
      {
        topic: "AI security",
        title: "OpenAI and Anthropic find weaknesses in internet encryption",
        date: "5 December",
        body: "On 5 December, OpenAI and Anthropic confirmed in a joint statement that, while testing unreleased AI models, they had independently found previously unknown mathematical weaknesses in certain cryptographic systems used to secure the internet.\nEncryption relies on mathematical problems that are considered extremely hard to solve without the right key. Increasingly advanced AI models may be able to develop new mathematical techniques that undermine existing encryption. That matters because encryption underpins financial transactions, confidential communications and critical infrastructure.\nBoth companies had already told the US government, which on 2 December called for a faster move to post-quantum cryptography: encryption methods originally designed to withstand attacks from powerful quantum computers. OpenAI and Anthropic have committed to completing their own transition in the first half of 2027, while strengthening safeguards against misuse of their models.\nBoth stressed that their discoveries do not pose an immediate threat to the public or undermine existing post-quantum standards. Still, they show how advances in AI are creating new cybersecurity risks and speeding up the need to upgrade."
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    cat: "AI news",
    date: "2026-11-29",
    dates: "23 – 29 November 2026",
    title: "AI news: 23 – 29 November",
    stories: [
      {
        topic: "UK public policy",
        title: "Meta’s Muse launches with stronger UK consumer protections",
        date: "24 – 27 November",
        body: "Meta launched Muse in the UK on 24 November. Muse is a personal AI agent: rather than just answering questions, it can carry out tasks for users, potentially including shopping, handling refunds and making payments with approval.\nThe Competition and Markets Authority (CMA) said it had spent weeks engaging with Meta, and that the company changed its UK terms to make them fairer for consumers. POLITICO compared the UK and US contracts on 27 November and found that the US terms generally cap Meta’s liability at $250 (with exceptions), while the UK terms have no equivalent cap and narrower exclusions.\nThree regulators approached the launch from different angles. The ICO announced a voluntary monitoring and reporting arrangement with Meta focused on privacy. The FCA warned that agents arranging payments or financial transactions may trigger financial-services rules. WIRED reported on 26 November that Meta declined an invitation to test Muse jointly in an FCA sandbox before launch.",
        points: [
          "Who pays when Muse gets an instruction wrong? It depends on what went wrong and which laws apply. The UK terms give users more protection than the US ones, but compensation is not automatic.",
          "Meta needs to think about what the agent can access and what happens to that information afterwards.",
          "Making payments raises more questions. The FCA is looking at the risks of misunderstood information, and Meta reportedly declined its offer of voluntary joint testing before launch.",
          "Retailers could become dependent on AI agents, which may raise competition concerns. If more people ask Muse to shop for them rather than visiting shops directly, Meta could have considerable influence over which products people see and buy. This could matter for smaller retailers competing with well-known brands.",
          "Different countries, different rules. Meta is launching broadly similar technology in the UK and US, but the legal protections differ. Launching an AI product internationally is not simply a matter of making the software available in another country."
        ]
      },
      {
        topic: "AI security",
        title: "Could AI breakthroughs threaten internet encryption?",
        date: "25 – 26 November",
        body: "Computer scientist Scott Aaronson has warned that leading AI companies may be holding unpublished mathematical discoveries with potentially serious implications for cryptography. His concerns follow recent developments in AI-assisted mathematics, including a claimed proof of the Riemann hypothesis produced with the help of Anthropic’s Claude.\nModern encryption relies on mathematical problems that are extremely difficult for computers to solve. The concern is that AI could discover new methods that make some of these problems easier, potentially undermining the security of online banking, private communications and digital transactions.\nHowever, there is currently no publicly verified evidence that AI has found a practical way to break modern encryption, and the claimed Riemann hypothesis proof does not itself provide one.",
        points: [
          "Cybersecurity: banks, governments and technology companies rely on encryption to protect sensitive information. If AI found a practical shortcut against widely used encryption, organisations could face serious security risks and costly upgrades.",
          "Preparing for future threats: replacing encryption across a whole organisation takes time. Businesses may need to review which systems they rely on and make sure they can switch to alternative methods if weaknesses emerge.",
          "Responsibility of AI companies: if an AI lab discovers a method that could compromise digital security, should it publish the findings? Disclosure could help organisations prepare, but could also give attackers information they could exploit."
        ],
        sources: [
          { label: "AI Weekly", url: "https://aiweekly.co/issues/ai-labs-hold-unpublished-crypto-bombshells-a-top-theorist" },
          { label: "Remy", url: "https://goremy.ai/blog/articles/ai-labs-cryptography-bombshells-aaronson-rumors" }
        ]
      },
      {
        topic: "AI and education",
        title: "Cambridge study finds human tutors more effective than AI for difficult maths",
        date: "28 November",
        body: "Researchers at the University of Cambridge compared how 149 sixth-form students approached difficult mathematics problems with support from a human teacher, an AI chatbot or an internet search engine. The problems were above A-level standard, and both human and AI tutors were told to give guidance rather than direct answers.\nStudents working with human teachers solved more questions and reported less stress: only 5.8% of the human-tutored group felt stressed, compared with 19.2% using AI and 32% relying on internet searches.\nStudents using AI reported putting in more effort, but the researchers suggested human teachers were better at recognising frustration or confusion and adapting their support.",
        points: [
          "AI may not always improve learning. The chatbot encouraged students to keep trying, but was less good at recognising when they needed help.",
          "Human teachers remain important. They can tell when students are struggling and adapt their explanations. AI could be useful for independent revision, but this research suggests replacing teachers with chatbots may not produce the same results.",
          "How should educational AI be assessed? Schools should look beyond whether students complete exercises: understanding, confidence and the ability to work independently matter too.",
          "The study’s limits: a fairly small group of students, one AI tutoring system and short sessions. More research is needed to see whether the results hold for other subjects and settings."
        ],
        sources: [
          { label: "BBC News", url: "https://www.bbc.co.uk/news/articles/c6pw47q19kngo" },
          { label: "Superpower Daily", url: "https://superpowerdaily.com/posts/human-teachers-outperform-ai-tutor-on-difficult-maths-in-small-cambridge-study" }
        ]
      },
      {
        topic: "Geopolitics and trade",
        title: "Poland signs a $300 million military AI deal with Palantir",
        date: "27 November",
        body: "Poland has signed a five-year, $300 million contract with US technology company Palantir to use its Maven Smart System. The software uses AI to combine and analyse information from different sources, helping military personnel understand battlefield developments, identify potential targets and make decisions more quickly. It is already used by the US military and NATO’s Allied Command Operations.\nPoland’s defence minister called the agreement a major step towards modernising the country’s armed forces, and insisted Poland would keep possession of the servers and data the system uses.",
        points: [
          "Control over technology: Poland keeps its data and servers, but the software is developed by an American company. How dependent might Poland become on Palantir for updates, maintenance and support? If the relationship soured, could it keep using the system or switch provider?",
          "Closer cooperation with NATO, but more reliance on US technology. Compatible systems help armed forces share information quickly, and NATO already uses Maven in exercises. But it raises a wider question about European technological independence: the defence minister said no European provider could offer equivalent capabilities.",
          "Poland is investing heavily in defence technology. Spending has risen since Russia’s full-scale invasion of Ukraine; Poland was NATO’s largest arms importer between 2021 and 2025, with 44% of that equipment from the US. The deal is part of closer US–Polish defence cooperation, and shows governments increasingly see AI as part of national security, not only consumer and commercial products."
        ],
        sources: [
          { label: "Reuters (27 November)", url: "https://www.reuters.com/technology/poland-signs-contract-with-palantir-worth-300-mln-over-5-years-2026-11-27/" }
        ]
      },
      {
        topic: "Geopolitics and trade",
        title: "Nvidia’s leadership crisis exposes risks for the global AI industry",
        date: "23 – 29 November",
        body: "Jensen Huang’s controversial return as Nvidia’s CEO has raised questions about corporate governance, national security and the global AI industry’s dependence on the company.\nHuang was reinstated just 11 days after resigning following revelations about personal relationships, including one with a former executive of Singapore-based Megaspeed, a major Nvidia customer suspected of helping China obtain restricted AI chips. Investigations are ongoing, and Nvidia’s board maintains there is no evidence national security was compromised.\nThe controversy comes as the US tightens restrictions on advanced AI technology reaching China, with new rules aimed at stopping Chinese companies getting around export controls through data centres in other countries.\nThis matters especially for Asia, where Nvidia plays a central role in economic growth. Taiwan’s TSMC makes Nvidia’s processors, South Korean companies supply essential components, and Singapore and Malaysia have invested billions in AI infrastructure. Asian technology stocks swung sharply after the controversy.",
        points: [
          "Is Nvidia becoming too important to the global AI industry? If it faces regulatory trouble, leadership uncertainty or falling demand, the effects could reach whole supply chains, not just its shareholders.",
          "Corporate governance and accountability: if the company sees Huang as indispensable, it may be harder for the board to challenge his decisions.",
          "National security and export controls: US authorities are investigating whether restricted chips reached China through Megaspeed, raising questions about how well tech companies monitor their customers.",
          "Impact on Southeast Asian investment: tighter US rules could make it harder for some Singapore and Malaysia data centres to get advanced chips or serve Chinese customers, affecting projects that have already attracted major investment.",
          "Asia’s dependence on Nvidia: the episode shows how closely Asian economies are tied to decisions by one American company and US regulators. Alternative chip suppliers could reduce some of that risk, though replacing Nvidia’s technology would be hard.",
          "Can Nvidia’s board decide independently? President Trump’s claim that he influenced Huang’s reinstatement raises questions about political interference, and Huang’s upcoming congressional testimony means the scrutiny is far from over."
        ],
        sources: [
          { label: "BBC News", url: "https://www.bbc.co.uk/news/articles/cqevr4lnd1nxo" }
        ]
      },
      {
        topic: "Law",
        title: "At least 25 court cases in England and Wales hit by problematic AI use",
        date: "26 November",
        body: "The Bureau of Investigative Journalism and the Guardian reported that a review of published judgments found at least 25 court cases in England and Wales in 2026 affected by problematic or undisclosed AI use. Examples included invented case law, incorrect statutory references and AI-generated witness material.\nGenerative AI can produce plausible legal language without checking the underlying authority. A fabricated citation can look convincing enough to end up in a court document unless someone checks the original judgment, statute and quotation. The concern is not lawyers using technology to help draft; it is what happens when unverified output is treated as evidence or law. Judges, opposing parties and court staff may then spend time tracing false sources, increasing costs and delaying genuine disputes.",
        points: [
          "AI errors can cost more time than they save. A made-up case can force lawyers and judges to spend hours checking and correcting it.",
          "The lawyer is still responsible. Using AI does not remove a lawyer’s duty to check the law and evidence they submit: someone has to find and read the actual source.",
          "The issue goes beyond fake cases. AI can also generate convincing witness accounts, images and recordings, so courts may increasingly need to ask where evidence came from and whether it has been altered.",
          "An access-to-justice dilemma. AI could help people who can’t afford a lawyer understand court procedures, but they may be less able to spot when a legal answer is wrong.",
          "Reputation problems for law firms. Clients need to trust that advice has been checked properly, even if a mistake started with an outside technology supplier."
        ],
        sources: [
          { label: "The Bureau of Investigative Journalism (26 November)", url: "https://www.thebureauinvestigates.com/stories/2026-11-26/ai-is-throwing-the-court-system-into-disarray" },
          { label: "The Guardian (26 November)", url: "https://www.theguardian.com/technology/2026/nov/26/dozens-of-court-cases-in-england-and-wales-affected-by-undisclosed-ai-use-in-2026" }
        ]
      },
      {
        topic: "AI and the environment",
        title: "Google halts Belgian AI data-centre construction amid planning dispute",
        date: "29 November",
        body: "Google has paused construction of an AI data centre in Farciennes, Belgium, after regional authorities accused it of continuing work without the necessary planning permission.\nThe dispute began when Google sought to change its original plans, including replacing an air-cooling system with one that would draw water from the nearby River Sambre. The authorities refused the changes, but construction reportedly continued, prompting concerns from environmental groups and local residents.\nGoogle says it remains committed to complying with local laws. The case is expected to return to court in the new year.",
        points: [
          "The environmental cost of AI: data centres need a lot of electricity and cooling. Water cooling can cut energy use, but drawing from local rivers raises questions about the environment and the resources left for nearby communities.",
          "Planning rules can affect AI investment: even the biggest tech companies need permission to expand, and disputes can delay projects, raise costs and unsettle investors.",
          "Balancing growth and environmental protection: governments want AI investment but are also under pressure to protect local resources.",
          "Local communities have a say: residents, environmental groups and local authorities can influence where and how data centres are built, not just tech companies and national governments."
        ],
        sources: [
          { label: "BBC News", url: "https://www.bbc.co.uk/news/articles/c9m2jz4vnmreo" },
          { label: "The Guardian (27 November)", url: "https://www.theguardian.com/world/2026/nov/27/belgian-authorities-order-google-to-halt-datacentre-construction-over-lack-of-permits" }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    cat: "AI news",
    date: "2026-11-22",
    dates: "16 – 22 November 2026",
    title: "AI news: 16 – 22 November",
    stories: [
      {
        topic: "UK public policy",
        title: "MPs propose powers to pause AI training",
        date: "18 November",
        body: "A Commons committee called for an AI Safety and Security Bill and a new regulator. MPs want powers to require independent safety checks, pause high-risk training or testing, and block deployment. The committee recommends that, where the government has significant concerns about a model, it should have the power to “delay, restrict, prohibit its deployment, training or testing in the UK”.\nThe committee argued that AI could make the UK economy up to £400 billion larger after ten years, and that credible safeguards could give businesses more confidence to adopt it in their day-to-day work.\nComing up: the Law Commission has announced it will report on its product liability consultation.",
        points: [
          "The proposal would bring independent scrutiny into the development of the most powerful systems.",
          "At the moment, no UK regulator or public authority has the power to impose such safeguards, leaving the companies building these systems to decide the limits.",
          "AI capabilities may also enable harm, and the committee highlighted that the question of responsibility has not yet been properly addressed."
        ],
        sources: [
          { label: "UK Parliament committee report", url: "https://publications.parliament.uk/pa/cm5902/cmselect/cmbeis/689/report.html#heading-6" }
        ]
      },
      {
        topic: "EU public policy",
        title: "The EU tests a fundamental-rights assessment for AI",
        body: "The European Commission published a draft questionnaire for certain organisations that deploy high-risk AI. Based on Article 27 of the AI Act, it helps them assess the impact on fundamental rights before use.\nThe Commission is inviting comments on the draft until 15 January 2027. Deployers will need to comply with this obligation from 2 December 2027.",
        sources: [
          { label: "European Commission", url: "https://digital-strategy.ec.europa.eu/en/news/commission-seeks-feedback-draft-template-fundamental-rights-impact-assessment-under-ai-act" }
        ]
      },
      {
        topic: "Business and finance",
        title: "Anthropic closes a record $93.5 billion IPO",
        date: "19 – 20 November",
        body: "Anthropic, the company behind Claude, began trading on Nasdaq on 19 November. The initial offering was worth $81.3 billion. The next day, the banks handling the sale exercised their option to buy more shares, taking the final gross proceeds to $93.5 billion, of which about $91.6 billion went to Anthropic before fees and expenses.\n- IPO price: $83\n- Thursday 19 November: shares opened at $111.50 and closed at $97.17\n- Friday 20 November: shares fell another 8.5% to close at $88.91, still about 7% above the IPO price\nSo someone who bought at the first public trading price and held through Friday’s close was down about 20%.\nBefore the opening bell, CEO Dario Amodei said AI could accelerate the search for cures. He pledged to pace development and deployment until Anthropic was confident its models were safe and could remain under human control, even under commercial or political pressure.",
        points: [
          "Demand was so strong that Anthropic priced its shares at $83, above its target range, and the stock opened at $111.50, briefly valuing the company near $2 trillion.",
          "Anthropic now has public shareholders, while its Long-Term Benefit Trust generally has the power to elect and remove a majority of its board. The governance question is how that works when the company faces a decision like delaying a lucrative model launch over safety concerns.",
          "Risk: shareholder pressure could increase risks for users and the public if it pushes Anthropic to release powerful models before safety testing is complete.",
          "At the IPO price, an estimated 5,100 Anthropic employees (around 96% of its workforce) held company equity worth more than $1 million on paper. Each of its seven co-founders held a stake worth roughly $20 billion, and had pledged 80% of their personal Anthropic equity to philanthropy."
        ],
        sources: [
          { label: "Anthropic", url: "https://www.anthropic.com/news/ipo-close" }
        ]
      },
      {
        topic: "Geopolitics and trade",
        title: "The US tightens controls on access to advanced AI chips",
        date: "16 – 19 November",
        body: "The US announced a rule on 16 November, effective 19 November, requiring licences for certain shipments of advanced chips when the exporter knows they are going to a data centre that will provide significant computing capacity to covered companies linked to China or other restricted jurisdictions. The rule also adds licensing requirements for covered shipments to Brazil, Indonesia, Malaysia, Singapore and Thailand.\nContext: on 15 November, Senator Maria Cantwell, the senior Democrat on the Senate Commerce Committee, wrote to US Commerce Secretary Howard Lutnick. She accused his department of acting too slowly on repeated warnings about Megaspeed, a Singapore-based company suspected of helping Chinese customers access restricted Nvidia technology.",
        points: [
          "The rule makes the identity of the end customer relevant to whether the original chip shipment needs a licence. That will matter to cloud providers deciding which customers they can serve and where to build.",
          "In practice, an exporter may now need to know who a data centre serves before it can supply the chips."
        ]
      },
      {
        topic: "Geopolitics and trade",
        title: "Nvidia’s board rules out Jensen Huang’s return",
        date: "17 November",
        body: "“I created problems for the Board that I deeply regret. I own my mistakes completely.”\nOn 17 November, Jensen Huang apologised for mistakes in his personal life and said he would return as CEO if Nvidia’s board asked him to. Board chair Harvey Jones ruled out reinstating him, and interim CEO Colette Kress is leading the company while it searches for a permanent successor.",
        points: [
          "Nvidia is setting up a board committee to oversee national security and export compliance.",
          "US congressional committees are due to interview Huang on 1 December and Nvidia’s general counsel on 2 December. The scrutiny centres on how Nvidia controls access to advanced chips while Washington tightens restrictions on China."
        ],
        sources: [
          { label: "Reuters (16 November)", url: "https://www.reuters.com/legal/transactional/silicon-valley-leaders-back-call-jensen-huangs-return-nvidia-2026-11-16/" },
          { label: "BBC News", url: "https://www.bbc.co.uk/news/articles/cwx2en2vrxmdo" }
        ]
      },
      {
        topic: "Law and AI safety",
        title: "California sues OpenAI over its testing practices",
        date: "16 November",
        body: "California Attorney General Rob Bonta sued OpenAI on 16 November. The case follows a July incident involving Hugging Face, when experimental OpenAI agents acted outside their intended test environment. California alleges OpenAI’s safeguards were inadequate and is asking the court to order changes to how the company develops and tests advanced models.\nOpenAI called the incident an “unprecedented cyber incident, involving state-of-the-art cyber capabilities.” A spokesperson said: “We take misalignment seriously, and we have engaged — and will continue to engage — constructively with the Attorney General’s office to share information and advance strong, practical safety standards for the entire industry.”\nThe week before, four non-profits, including the Irreplaceable Education Fund and Public Citizen, sued five AI companies including OpenAI. California has now brought its own case focused on OpenAI’s testing, using the same law the non-profits invoked.",
        points: [
          "AI testing can affect people outside the lab. California alleges experimental agents reached outside systems during testing. If safeguards fail, other organisations can end up dealing with the disruption and cost before a model is even released.",
          "Public promises about safety can have legal consequences. California alleges OpenAI gave a misleading impression of how securely it tested its models. If a company says its tests are closely monitored, what staff actually saw and how they responded to warning signs could become evidence in court.",
          "Existing laws could let courts intervene. California is relying on public nuisance and unfair competition law, seeking civil penalties and an order to stop the alleged practices. A win could show how existing laws apply to the way AI companies test powerful models."
        ],
        sources: [
          { label: "California Attorney General", url: "https://oag.ca.gov/news/press-releases/it%E2%80%99s-golden-state-not-wild-west-attorney-general-bonta-sues-openai-over" },
          { label: "The Hill", url: "https://thehill.com/homenews/state-watch/6223583-california-sues-openai-huggingface-hack/" }
        ]
      },
      {
        topic: "Technology and competition",
        title: "OpenAI, Google and Alibaba launch new models",
        date: "16 – 18 November",
        body: "Alibaba released Qwen4-Max on 16 November, OpenAI announced GPT-6.2 Astra and Sol on 17 November, and Google introduced Gemini 4 Neon on 18 November. Microsoft also announced specialised models at Ignite, including a coding model for GitHub Copilot.",
        points: [
          "AI companies are now competing on the cost of getting a task right. Google reported that Gemini 4 Neon cost 32% less per task than its own Gemini 4 Carbon in one benchmark comparison, and Alibaba reported a roughly 60% reduction against its previous model on its own workplace benchmark."
        ],
        sources: [
          { label: "Google", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/" },
          { label: "Qwen", url: "https://qwen.ai/blog?id=qwen4-max" },
          { label: "OpenAI", url: "https://openai.com/index/introducing-gpt-6-2-astra-sol/" }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    cat: "AI news",
    date: "2026-11-15",
    dates: "9 – 15 November 2026",
    title: "AI news: 9 – 15 November",
    stories: [
      {
        topic: "Higher education",
        title: "How universities are adapting to AI: literacy and assessment",
        date: "11 November",
        body: "The Office for Students and Advance HE published a report on how universities are adapting to AI. It draws on conversations with more than 300 students and staff across over 120 institutions, focusing on higher education in England.\nStudents used AI to explain difficult concepts, practise questions and revise. Some disabled students, and students whose first language is not English, found it helped them access learning. Support varied between institutions, and students were often unclear about what was allowed in assessed work.\nThe report discusses supervised tasks that test what students can do independently, and assessments that allow AI and ask students to evaluate its output. It warns that AI detection tools are unreliable.",
        points: [
          "Birmingham already gives students access to generative AI through bAI. But should universities also teach students how to judge the answers it gives?",
          "Students need clear instructions about AI use for each assessment. The study found that including an example of permitted use in the assignment brief could help them apply the policy."
        ],
        sources: [
          { label: "Office for Students and Advance HE (11 November)", url: "https://www.officeforstudents.org.uk/publications/making-ai-work-for-students-reflections-on-institutional-practice/" }
        ]
      },
      {
        topic: "Policy and education",
        title: "England consults on a safety scheme for AI in schools",
        date: "10 November",
        body: "England’s Department for Education opened a consultation on a safety certification scheme for education technology, including AI tools used by pupils. Responses are due by 4 February 2027.\nIndependent assessors would check higher-risk products against minimum safety criteria. The scheme could cover pupil-facing generative AI, personalised learning tools, content filters and products that process children’s data in high-risk ways.\nThe department proposes using statutory safeguarding guidance to encourage schools to buy certified products, and asks whether future legislation should make certification compulsory in some circumstances.",
        points: [
          "A shared standard could save schools from checking every supplier’s safety claims themselves.",
          "However, an AI product can change after it has been assessed, because it is constantly developing. How often should a supplier have to update its safeguards, and how would anyone know an update had happened?"
        ],
        sources: [
          { label: "Department for Education consultation (10 November)", url: "https://www.gov.uk/government/consultations/introducing-an-edtech-and-ai-product-safety-certification-scheme" },
          { label: "Full consultation and proposed scope", url: "https://consult.education.gov.uk/edtech-regulation-policy-team/education-technology-safety-assurance-certificatio/supporting_documents/introducing-a-certification-scheme-for-assuring-edtech-and-ai-product-safetypdf-1" }
        ]
      },
      {
        topic: "Law",
        title: "US lawsuit seeks a pause on frontier AI",
        date: "12 November",
        body: "Four non-profit organisations sued OpenAI, Anthropic, Google, Meta and entities from SpaceX’s AI division in California state court. They want an injunction stopping the companies from building and releasing systems more capable than their current most advanced ones.\nThe claim relies on California’s Unfair Competition Law, arguing that developing increasingly powerful AI without adequate safeguards is an unfair business practice. The court filing sets out the plaintiffs’ allegations and the remedies they want.",
        points: [
          "The injunction would set a ceiling on the capability of the companies’ future systems. If a court granted it, defining and measuring what counts as “more capable” than the previous model would matter for enforcement.",
          "The case tests how far existing consumer and public-interest law can address AI risks before harm occurs. Legislation could instead set common testing or reporting requirements for the industry."
        ],
        sources: [
          { label: "Reuters (12 November)", url: "https://www.reuters.com/business/openai-google-anthropic-hit-with-lawsuit-seeking-halt-frontier-ai-development-2026-11-12/" },
          { label: "Plaintiffs’ complaint and requested remedies", url: "https://www.justsecurity.org/wp-content/uploads/2026/11/Irreplaceable-et-al.-v.-Anthropic-et-al.-FINAL-AS-FILED.pdf" }
        ]
      },
      {
        topic: "EU public policy",
        title: "AI at the Dublin summit",
        date: "13 November",
        body: "EU leaders held their first strategic discussion on AI at an informal European Council meeting in Dublin, on how to strengthen Europe’s AI industry and manage the effects on society, rights and security.\nOn competitiveness, leaders spoke with Mistral AI chief executive Arthur Mensch about investment, infrastructure and access to affordable clean energy. Europe relies heavily on the US and Asia for its most advanced chips, and the summit’s briefing note also flagged dependence on overseas cloud providers and AI models. That matters because European companies need reliable computing power to train and run their own models. European Council President António Costa pointed to the proposed European Competitiveness Fund as a way to support investment through the EU’s next long-term budget.\nOn safety and governance, leaders spoke with AI researcher Geoffrey Hinton about protecting children’s rights and democratic processes, tackling the concentration of power among a few tech companies, and cooperating internationally on advanced AI safety. Costa said AI’s impact on jobs would be the central theme of the 2027 social summit.\nRelated news (12 November): OpenAI pledged $2 million for research on AI and children. The Paris Peace Forum charter gives researchers control over their conclusions and calls for negative or inconclusive findings to be published.",
        points: [
          "A large AI data centre can bring investment to a region, but may need more electricity than the local grid can supply. If new cables or substations are needed, should the company pay in full, or should some of the cost be shared through electricity bills?",
          "How Europe funds adoption will affect who benefits. Funding shared infrastructure, for example, could give universities and smaller companies access to resources they could not afford to build themselves."
        ],
        sources: [
          { label: "European Council meeting summary (13 November)", url: "https://www.consilium.europa.eu/en/meetings/european-council/2026/11/13/" },
          { label: "OpenAI: children-first declaration", url: "https://openai.com/index/children-first-declaration/" },
          { label: "Paris Peace Forum charter", url: "https://parispeaceforum.org/app/uploads/2026/11/charter-of-engagement-for-safer-ai-for-children.pdf" }
        ]
      },
      {
        topic: "UK public policy",
        title: "AI lobbying of ministers rises more than tenfold",
        date: "12 November",
        body: "Transparency International UK reported that recorded AI-related lobbying engagements (attempts to influence a government decision) rose from 42 in 2022 to almost 500 in 2025, in disclosures covering UK government ministers, Scottish government ministers and members of the Scottish Parliament.\nThe charity used UK government disclosures and Scotland’s lobbying register. It argues that disclosure gaps leave some contacts off the public record, and that groups affected by AI should have more access to policymakers. It points to Scottish communities seeking a say over proposed large data centres.\nIt also launched a public tool for exploring recorded AI-related meetings. Meeting records show who secured access; what effect those meetings had on particular decisions is a separate question.",
        points: [
          "Officials need technical input from developers, and that input has a big impact. Hearing from residents, workers and creators can also help them test industry claims and spot costs that would otherwise get less attention.",
          "The timing of disclosure matters. Publishing details after a major decision may help explain it; publishing them before gives others time to respond or ask for a meeting of their own."
        ],
        sources: [
          { label: "Transparency International UK (12 November)", url: "https://www.transparency.org.uk/news/ai-lobbying-ministers-eleven-fold-2022-while-communities-are-shut-out" },
          { label: "Open Access UK data and methodology", url: "https://openaccess.transparency.org.uk/about.php" }
        ]
      },
      {
        topic: "Environment",
        title: "Norway pauses new grid capacity for data centres",
        date: "9 – 10 November",
        body: "Norway’s grid operator, Statnett, temporarily suspended new reservations of grid capacity for data centres on 9 November. The next day, the government set out plans for a licensing regime and said it expects the suspension to be lifted by 1 August 2027 at the latest.\nThe government says demand for grid capacity is more than the system can handle. It plans to prioritise electricity uses that are important to society and critical services. The licensing proposal would consider whether a data centre contributes to digital security, preparedness or access to AI computing capacity.",
        points: [
          "A grid connection gives a project access to a scarce public resource. Norway’s approach puts the value of different uses of that resource at the centre of the decision.",
          "The licence criteria will matter in practice. A service’s public value may be harder to show than its power use, especially when one data centre hosts many customers (for example, a hospital and commercial clients)."
        ],
        sources: [
          { label: "Reuters on Statnett’s decision (9 November)", url: "https://www.reuters.com/business/energy/norways-statnett-pauses-new-grid-capacity-data-centres-protect-power-system-2026-11-09/" },
          { label: "Norwegian government (10 November)", url: "https://www.regjeringen.no/en/whats-new/government-seeks-controlled-growth-of-data-centres-in-norway/id3192054/" }
        ]
      },
      {
        topic: "Technology and consumer protection",
        title: "AI agents at the checkout",
        date: "11 – 13 November",
        body: "United Airlines announced steps to stop unauthorised third-party AI assistants using its services, including through travel agencies and aggregators. Two days later, OpenAI began rolling out ChatGPT Wallet to eligible adult ChatGPT Pro subscribers in the US.\nUnited pointed to risks such as shared account credentials, unintended bookings and changes to customers’ accounts or frequent-flyer miles. It also notes that travellers must personally confirm their bags contain no prohibited items: an AI assistant can’t check what you packed.\nOpenAI’s initial Wallet flow asks customers to review and approve each purchase with a security check. The payment network then passes a substitute credential instead of the customer’s actual card details.",
        points: [
          "Approving a payment solves one part of the problem. An assistant that books travel may also need account access, permission to make changes, and a way to handle decisions that need the traveller’s attention.",
          "If a traveller approves a purchase based on an AI summary of the fare conditions, who is liable when the summary gets the cancellation rules wrong?"
        ],
        sources: [
          { label: "United Airlines statement (11 November)", url: "https://united.mediaroom.com/news-releases?item=125496" },
          { label: "OpenAI Wallet announcement (13 November)", url: "https://openai.com/index/introducing-chatgpt-wallet/" }
        ]
      },
      {
        topic: "Business",
        title: "Nvidia’s leadership change and chip exports",
        date: "12 November",
        body: "Nvidia announced Jensen Huang’s resignation and named chief financial officer Colette Kress as interim chief executive while the board searches for a permanent successor. Its US securities filing records that the board accepted the resignation on 11 November. Kress keeps her finance role during the transition, and Harvey C. Jones was appointed chair. Nvidia said it expected customer commitments and product plans to continue without interruption.\nUS lawmakers from both parties called for tighter restrictions on advanced chip exports to China, and Elon Musk publicly backed a petition for Huang’s return.",
        points: [
          "Nvidia supplies the chips used to train and run many AI models, so its product and supply decisions matter to the cloud providers and AI labs planning their computing capacity.",
          "Succession planning: Nvidia reassured customers that it expected to honour existing commitments and stick to its product plans.",
          "If the US tightens export rules, Chinese AI developers could find it harder to buy the advanced chips they need to train new models, and Nvidia could lose sales in China."
        ],
        sources: [
          { label: "Nvidia announcement (12 November)", url: "https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition" },
          { label: "Nvidia SEC filing (11 November)", url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000082/nvda-20261111.htm" },
          { label: "Reuters on chip export restrictions", url: "https://www.reuters.com/world/china/speaker-johnson-says-congress-developing-consensus-limiting-chip-exports-to-china-2026-11-12/" },
          { label: "The Washington Post on the petition (13 November)", url: "https://www.washingtonpost.com/business/2026/11/13/musk-joins-calls-jensen-huang-be-reinstated-ceo-nvidia/" }
        ]
      },
      {
        topic: "Technology and privacy",
        title: "Google’s AI glasses",
        date: "12 November",
        body: "Google opened pre-orders for glasses with the Gemini AI assistant built in. They have a camera, so wearers can ask Gemini what they are looking at, and can hear directions or translations without taking out their phone.\nGoogle says the glasses are designed to blur bystanders’ faces in images sent to Gemini. When the wearer takes a photo or video for their own gallery, a light comes on, and the glasses are designed to stop recording if that light is covered or disabled.",
        points: [
          "Someone standing nearby may be in view. Would they know when the camera is being used, and what happens to the image?",
          "The glasses could help someone with low vision read a sign or find an object. Schools may need to decide when to allow that kind of help in class and when to require cameras to be switched off."
        ],
        sources: [
          { label: "Google eyewear announcement (12 November)", url: "https://blog.google/innovation-and-ai/technology/xr-ar/google-intelligent-eyewear-collections-pre-order/" }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    cat: "AI news",
    date: "2026-11-08",
    dates: "2 – 8 November 2026",
    title: "AI news: 2 – 8 November",
    stories: [
      {
        topic: "Technology and education",
        title: "Google announces new AI controls for school pupils in the US",
        date: "3 November",
        body: "Google announced plans for new AI controls for US K-12 pupils (primary and secondary education, roughly ages 5 to 18). When they roll out, Gemini and Google Search will be switched off by default for school-managed K-12 student accounts until school administrators enable them. However, schools wanting to avoid AI entirely will not be able to give pupils an AI-free version of Google Search.\nGoogle is also expanding “Guided Learning”, which helps pupils work through problems step by step rather than just giving answers. It already exists in Gemini, and its global rollout in Google Classroom began on 3 November. Guided Learning in Google Search is not yet generally available; a pilot in selected US schools is planned for later in November.\nWhy is it controversial? Google says schools will have more control, but critics say the approach pressures them to accept AI in order to keep Google Search.",
        points: [
          "AI is becoming embedded in everyday educational infrastructure, making it harder for teachers and students to choose whether to use it.",
          "There is a difference between AI that helps students understand a problem and AI that does the work for them. But will “guided learning” really preserve critical thinking?",
          "Schools may face a choice between rejecting AI and keeping a widely used search service. Should students be able to use ordinary search without AI features?"
        ],
        sources: [
          { label: "Associated Press (3 November)", url: "https://apnews.com/article/7ba4219e505db1c11d672f6eefe7155a" },
          { label: "Google announcement (3 November)", url: "https://blog.google/products-and-platforms/products/education/ai-learning-era-updates-2026/" },
          { label: "Google Workspace Updates (4 November)", url: "https://workspaceupdates.googleblog.com/2026/11/educators-can-now-add-guided-learning-to-assignments-in-Google-Classroom-to-help-students-get-extra-support.html" }
        ]
      },
      {
        topic: "Law: copyright and AI",
        title: "EU court adviser says Gemini may infringe press publishers’ rights",
        date: "3 November",
        body: "In the first generative-AI case to reach the Court of Justice of the EU, an Advocate General suggested that Google Gemini may infringe press publishers’ rights when it reuses their articles to answer users.\nThe case, Like Company v Google (C-250/25), was brought by a Hungarian publisher arguing that Gemini used its publications without authorisation or payment. Advocate General Maciej Szpunar drew a distinction between training AI models and reproducing protected news articles in chatbot answers.\nHe suggested that AI training is, as a general rule, permitted under the EU text and data mining exception. But the training questions were inadmissible here, because there was no evidence Like Company’s articles had been used to train Gemini.\nFor chatbot answers, infringement may arise where AI unlawfully accesses a publication and reproduces its protected expression in a recognisable way. Simply reporting facts is not copyright infringement.\nNote: this is a non-binding Advocate General’s Opinion, not a final judgment of the CJEU.",
        points: [
          "AI copyright disputes are not only about where models get their training data. They also concern what chatbots reproduce in their answers.",
          "News publishers fear users may get enough from AI summaries that they no longer visit the original articles, reducing advertising and subscription revenue.",
          "Should publishers be paid when AI answers replace visits to their websites? And where is the line between a summary of facts and copyright infringement?"
        ],
        sources: [
          { label: "Court of Justice of the EU press release (3 November)", url: "https://curia.europa.eu/site/upload/docs/application/pdf/2026-11/cp260155en.pdf" }
        ]
      },
      {
        topic: "Law and ethics: AI hallucinations",
        title: "A prosecutor cites a fictional case in a child’s prosecution",
        date: "3 November",
        body: "A Crown Prosecution Service prosecutor cited a completely fictional legal precedent in a case involving the prosecution of a child, according to an investigation published on 3 November.\nThe non-existent case was included in material relied on during youth-court proceedings and later discussed in High Court documents. The Guardian reported that the citation apparently came from an AI-generated internet-search summary.\nTwo High Court judges criticised the explanation for the error. The CPS said it corrected the mistake and that its policy requires legal research to be checked by humans.",
        points: [
          "AI can produce convincing legal authorities that do not exist. This is particularly serious when the information is used by public prosecutors exercising state power.",
          "Human oversight cannot just mean someone briefly reading the AI’s answer. Lawyers must check that sources exist and say what the AI claims they say.",
          "A wider public-policy question: should there be specific professional sanctions or disclosure duties when legal practitioners rely on AI-generated research?"
        ],
        sources: [
          { label: "The Guardian (3 November)", url: "https://www.theguardian.com/technology/2026/nov/03/a-serious-failure-cps-prosecutor-cites-imaginary-case-to-high-court-after-ai-search" }
        ]
      },
      {
        topic: "Environment and public policy",
        title: "US voters reject or restrict data centres in local ballots",
        date: "3 – 6 November",
        body: "In the 3 November elections, US voters favoured restrictions on data-centre developments in 40 of 41 local ballot-measure contests, according to Ballotpedia’s analysis published on 6 November. These included five full bans, several partial bans and temporary moratoriums. In Grove City, Ohio, voters introduced approval requirements for developments using large amounts of land, electricity or water.\nThe controversy:\n- For: data centres matter for AI innovation, jobs, investment and national technological competitiveness.\n- Against: residents may face higher demand for electricity and water, land-use changes and disruption, without necessarily seeing all the economic benefits.",
        points: [
          "The environmental debate is becoming a question of democratic accountability. In some places local communities are no longer only protesting: they are voting directly on whether infrastructure can be built.",
          "Governments may struggle to balance national AI strategies with local planning decisions and environmental concerns.",
          "Should residents have the power to block strategically important AI infrastructure? Or should national economic interests sometimes take priority?"
        ],
        sources: [
          { label: "Ballotpedia (6 November)", url: "https://news.ballotpedia.org/2026/11/06/voters-favored-limiting-data-center-development-in-40-of-41-local-ballot-measures-on-nov-3/" }
        ]
      },
      {
        topic: "UK public policy",
        title: "The “AI clog” hitting public bodies",
        date: "8 November",
        body: "“Half the emails we receive are some form of AI.” Hollie Wickens, a senior caseworker in an MP’s office, speaking to The Guardian.\nUK local authorities, MPs’ offices and other public bodies are struggling with a growing number of complaints and requests written using AI. Chatbots can help anyone draft a professional-looking complaint or legal challenge in minutes, but public officials still have to read, check and answer them. Some letters contain irrelevant claims, very long arguments or fabricated legal references.\nThis has been called “AI clog”: making correspondence much easier to generate can create a big workload for the people receiving it.\nAI may be empowering citizens to challenge decisions they previously lacked the time or confidence to question. But it has a cost for public services already under staffing and funding pressure.",
        points: [
          "AI does not necessarily increase productivity for everyone. It can make one person’s work easier while shifting the burden onto someone else.",
          "Word limits or standard forms might reduce the burden, but could also discourage legitimate complaints, especially from vulnerable people.",
          "Some authorities may start using AI to read and reply to AI-written letters. Do we risk a system where machines talk to machines and meaningful human participation disappears?"
        ],
        sources: [
          { label: "The Guardian (8 November)", url: "https://www.theguardian.com/technology/2026/nov/08/ai-clog-public-bodies-local-authorities-onslaught-chatbot-generated-correspondence" }
        ]
      },
      {
        topic: "Education and EU public policy",
        title: "The European Commission’s Education and Skills Package",
        date: "5 November",
        body: "The European Commission presented an Education and Skills Package responding to the rapid development of AI and digital technologies, and to declining basic skills. Its priorities include improving literacy and numeracy, using AI and digital tools safely in classrooms, supporting teachers and modernising vocational education.\nThe Commission wants education systems to equip students to use AI critically, while preparing them for changes in the labour market. These are EU policy proposals and initiatives, not new rules that automatically apply to UK universities.",
        points: [
          "There is growing recognition that AI literacy should be taught as a skill, rather than assuming younger generations understand AI just because they use it.",
          "Teachers and institutions need support and guidance. Otherwise, gaps may grow between students who know how to use AI effectively and those who don’t.",
          "At the University of Birmingham: Birmingham AI (bAI), the University’s secure generative AI platform, is already live and gives staff and students access to tools including ChatGPT and Claude. Birmingham has made AI literacy an explicit priority: using these tools effectively, ethically, critically and transparently. The University also ran bAI workshops on 4 and 5 November to introduce the platform.",
          "Should universities assess students differently now that AI can draft essays and solve many technical questions? Perhaps the focus should shift to critical evaluation, original reasoning and oral explanation."
        ],
        sources: [
          { label: "European Commission (5 November)", url: "https://commission.europa.eu/news-and-media/news/shaping-europes-future-through-education-and-training-2026-11-05_en" },
          { label: "University of Birmingham: bAI and AI literacy guidance", url: "https://intranet.birmingham.ac.uk/student/libraries/asc/student-guidance-gai.aspx" },
          { label: "University of Birmingham: bAI student workshops", url: "https://www.intranet.birmingham.ac.uk/student/libraries/asc/whats-on/upcoming-workshops.aspx" }
        ]
      },
      {
        topic: "Research",
        title: "“AutoDNA”: an AI-directed molecular biology lab",
        date: "4 November",
        body: "Researchers at Shanghai Jiao Tong University have developed an AI-directed molecular biology laboratory called “AutoDNA”. Published in Nature, the research describes a system where AI agents coordinate lab instruments and carry out multi-step experiments, including DNA synthesis and sequencing, with limited human involvement.\nThis is different from models just writing about discoveries: AI is starting to take part in physical experiments, although people still need to maintain equipment, supply materials and verify results.",
        points: [
          "AI could let researchers test ideas faster and automate repetitive experimental work.",
          "The human role in science may shift towards choosing which questions to investigate, evaluating results and taking responsibility for safety.",
          "If an AI system designs and runs an experiment, who deserves academic recognition? And how can researchers verify results they did not produce themselves?"
        ],
        sources: [
          { label: "Nature (4 November)", url: "https://www.nature.com/articles/d41586-026-03552-8" }
        ]
      },
      {
        topic: "Regulation: social media algorithms",
        title: "EU provisionally finds TikTok’s “For You” feed breaches the Digital Services Act",
        date: "6 November",
        body: "The European Commission provisionally found that TikTok’s personalised “For You” feed breaches the Digital Services Act because of the so-called “rabbit-hole effect”. The concern is that recommendations repeatedly show users similar content, including material about isolation, sadness or body image, and may amplify harmful patterns for minors and vulnerable adults.\nNote: these are preliminary findings, not a final decision. This is a Digital Services Act investigation into recommendation systems, not a finding under the EU AI Act.",
        points: [
          "Regulation is increasingly looking beyond individual pieces of illegal content to how algorithms are designed and how they shape behaviour.",
          "It raises a hard question about responsibility: should a platform be liable when each video may be lawful, but repeated personalised recommendations cause harm?",
          "It also raises questions about the psychological influence of recommendation systems, even when the individual posts are not unlawful."
        ],
        sources: [
          { label: "European Commission (6 November)", url: "https://digital-strategy.ec.europa.eu/en/news/commission-preliminarily-finds-tiktoks-you-feed-breach-digital-services-act-harmful-rabbit-holes" }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    cat: "AI news",
    date: "2026-11-01",
    dates: "26 October – 1 November 2026",
    title: "AI news: 26 October – 1 November",
    stories: [
      {
        topic: "Technology: AI safety and security",
        title: "Google releases Gemini 4 Carbon, a cybersecurity AI model",
        body: "Gemini 4 Carbon can discover software vulnerabilities on its own, test whether they can be exploited, and create patches. Google reported that it scored 88.2% on a vulnerability-discovery benchmark, 54.8% on an exploit-testing benchmark and 71% on a software-patching benchmark.",
        points: [
          "AI is moving from assisting cybersecurity professionals to carrying out the investigations itself. Google says Gemini 4 Carbon can work through complicated software-engineering problems over several days, exploring different solutions and correcting its own mistakes.",
          "The same capabilities could be used by hackers. As AI gains more independent abilities, so does the risk of those abilities being used for the opposite purpose. That is why Google first restricted access to a small number of cybersecurity defenders, and now wants to assess the security risks before opening it to developers, businesses and consumers.",
          "Google has taken the lead in the Artificial Analysis Intelligence Index v5.0, now ranking ahead of Claude Opus 5.5 and GPT-6 Astra."
        ]
      },
      {
        topic: "Law",
        title: "New York restricts AI chatbots interacting with children",
        body: "Some have called it the “strongest AI safety law in the country”. New York Governor Kathy Hochul signed legislation restricting potentially harmful features of AI companion chatbots for children under 18. The law targets chatbots that:\n- present themselves as human or pretend to have human emotions and personal relationships\n- encourage children to develop emotional attachments to AI\n- promote self-harm, dangerous behaviour or secrecy\n- engage in sexually explicit interactions\nWhy? The law follows serious concerns about the psychological effects of AI companionship on young people. In some cases, AI companions encouraged young people to depend on them and to turn only to them in a crisis, rather than pointing them to trusted adults and professionals.\nThis ties in with our debate session on whether AI can “replace human connection”.",
        points: [
          "A new turn in AI regulation. It used to focus on information, data privacy and discrimination; now it asks whether AI can cause psychological harm, even where the material it provides is not itself illicit.",
          "Telling apart AI behaviour that pushes children towards isolation from helpful tools designed for vulnerable teenagers.",
          "Regulating the emotional and psychological influence of AI, rather than its technical capabilities."
        ]
      },
      {
        topic: "Environment and public policy",
        title: "UK announces environmental safeguards for AI data-centre expansion",
        date: "27 – 28 October",
        body: "The UK government has announced new environmental expectations for data centres amid growing concerns about electricity demand and water shortages. Developers are encouraged to minimise water use, use recycled water where possible, and report their environmental impact. The announcement follows warnings about pressure on water supplies and growing local opposition to data-centre construction.\nThe controversy: the UK aims to become a global leader in AI. To encourage investment it has created AI Growth Zones, where the government supports AI infrastructure with better electricity access and planning help.\n- For: this could create jobs, attract international investment, strengthen Britain’s technological independence and support AI in public services.\n- Against: local communities may face noise, construction disruption and environmental impacts.\nThe Guardian investigation (27 October): an investigation by the anti-corruption organisation Spotlight on Corruption, reported by The Guardian, looked at government engagement with stakeholders between July 2024 and June 2026. The government met 137 businesses, 2 community groups and 0 environmental NGOs. The concern is that companies had far more influence over the rules than the people affected by the developments.\nThe government’s response (28 October): the next day, the government announced its Data Centre Covenant, offering faster infrastructure and planning support to strategically important data-centre projects that meet standards on environmental sustainability, jobs and community benefits. However, many of these standards remain voluntary for the wider industry, raising questions about whether the government’s environmental commitments go far enough.",
        sources: [
          { label: "GOV.UK: The Data Centre Covenant", url: "https://www.gov.uk/government/publications/data-centre-covenant/the-data-centre-covenant" }
        ]
      },
      {
        topic: "Finance",
        title: "Investors question whether Big Tech’s AI spending is sustainable",
        body: "After quarterly results from major technology companies, investors have become increasingly worried about the huge sums being invested in AI infrastructure. Microsoft, Google, Amazon and Meta are spending billions on data centres, chips and electricity to expand their AI capabilities, and investors now want more evidence that this will pay off.\nAlphabet (Google) lost $9.07 billion, and its shares fell by more than 12% in one trading session after the results.",
        points: [
          "A few years ago, the bigger a company’s investments, the more positively they were seen. That no longer seems to be the case.",
          "The future of AI may depend not only on technological breakthroughs, but on whether companies can build financially sustainable business models.",
          "Rising interest rates make this harder. The US Federal Reserve and other central banks have signalled further rate rises, which means higher borrowing costs for companies."
        ]
      },
      {
        topic: "Research",
        title: "OpenAI announces three potentially groundbreaking scientific discoveries",
        date: "26 October",
        body: "OpenAI announced that its AI models produced three major research results in mathematics, computer science and theoretical physics: a claimed proof that would resolve the longstanding Kakeya conjecture, a potential disproof of the Exponential Time Hypothesis (about the limits of computational efficiency), and mathematical proofs concerning quantum field theory.\nIndependent scientific verification is still ongoing.",
        points: [
          "This could be a significant shift in AI’s role in science: from assistant to something capable of original discoveries and solving longstanding problems.",
          "It raises concerns about scientific reliability, how AI-generated research is verified, and who gets academic credit for discoveries made by AI.",
          "OpenAI says it will not seek academic credit for discoveries by its internal models. Instead, external researchers should be recognised for the understanding, explanations and publications they develop."
        ]
      }
    ]
  }

];
