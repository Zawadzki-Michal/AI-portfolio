import type { Locale } from "@/i18n/routing";

export type DetailGroup = {
  heading?: string;
  items: string[];
};

type ProjectContent = {
  title: string;
  summary: string;
  ctaText?: string;
  /** Flat list, used by card teasers. Required unless `detailGroups` is set. */
  details?: string[];
  /** Optional grouped view for the full project page; also the source of truth for `details` when set. */
  detailGroups?: DetailGroup[];
};

export type Project = {
  slug: string;
  category: "azure" | "ai" | "devops";
  tags: string[];
  relatedPostSlug?: string;
  title: string;
  summary: string;
  ctaText?: string;
  details: string[];
  detailGroups?: DetailGroup[];
};

type ProjectData = {
  slug: string;
  category: "azure" | "ai" | "devops";
  tags: string[];
  relatedPostSlug?: string;
  content: Record<Locale, ProjectContent>;
};

function resolveDetails(content: ProjectContent): string[] {
  return content.detailGroups ? content.detailGroups.flatMap((group) => group.items) : (content.details ?? []);
}

const projectsData: ProjectData[] = [
  {
    slug: "lifeos",
    category: "ai",
    tags: ["ai", "llm", "self-hosted", "automation"],
    content: {
      en: {
        title: "LifeOS — a self-hosted AI assistant",
        summary:
          "A personal AI assistant I'm building for myself: a FastAPI backend behind a Telegram bot and a small React web app, routing between a local Ollama model and OpenRouter depending on the task.",
        details: [
          "Handles goals, calendar, and budget tracking through conversation, with voice input/output and Google Calendar integration.",
          "Self-hosted on a k3s cluster on Oracle Cloud, Terraform-provisioned with CI/CD deploying on every push to main — started as a WSL2 box at home, now kept running as a cold-standby rollback instead of being torn down.",
          "Custom domain (lifeos.michalzawadzki.dev) backed by a Terraform-managed Cloudflare DNS record — imported from a hand-created one into IaC rather than left undocumented, DNS-only/unproxied so cert-manager's HTTP-01 challenge and the app's SSE/voice streaming don't pick up an extra proxying layer.",
          "Routes per-request, not per-conversation: a local Ollama model handles transactional tool-calling (expenses, calendar, health logs), and a purpose-built redaction gateway strips household names before anything genuinely open-ended gets handed off to a cloud model.",
          "90 pytest tests and GitHub Actions CI cover the tool-dispatch table, the finance/calendar/health clients (mocked against real API responses), and the full session API — caught real bugs before they shipped, including a units mismatch that inflated a day's tracked calories by 7x.",
          "Health data syncs itself: an iPhone automation (Health Auto Export) pushes a JSON payload to a bearer-token-gated endpoint whenever new data lands, parsed into daily metrics and workouts so the model can pull it into a morning/evening brief or answer \"how was my week\" on demand — no manual export step.",
          "Security is scoped deliberately, not bolted on: Google OAuth behind an email allow-list with a signed session cookie, a constant-time bearer-token check gating the one webhook exposed on the public tunnel (the health sync endpoint above), a redaction gateway with its own test suite, and the DB admin UI (Adminer) bound to localhost only, never routed through the tunnel.",
        ],
      },
      pl: {
        title: "LifeOS — samodzielnie hostowany asystent AI",
        summary:
          "Osobisty asystent AI, który buduję dla siebie: backend w FastAPI za botem na Telegramie i małą aplikacją webową w React, przełączający się między lokalnym modelem Ollama a OpenRouter w zależności od zadania.",
        details: [
          "Obsługuje cele, kalendarz i budżet przez rozmowę, z wejściem/wyjściem głosowym i integracją z Google Calendar.",
          "Samodzielnie hostowany na klastrze k3s w Oracle Cloud, przygotowanym w Terraformie, z CI/CD wdrażającym przy każdym pushu do main — zaczęło się jako skrzynka WSL2 w domu, teraz działa jako cold-standby na wypadek rollbacku, zamiast być wyłączona.",
          "Własna domena (lifeos.michalzawadzki.dev) oparta na rekordzie DNS w Cloudflare zarządzanym przez Terraform — zaimportowanym z ręcznie utworzonego wpisu do IaC zamiast zostawiać go nieudokumentowanym, DNS-only/bez proxy, żeby wyzwanie HTTP-01 cert-managera i streaming SSE/głosowy aplikacji nie przechodziły przez dodatkową warstwę proxy.",
          "Wybiera model per żądanie, nie per rozmowa: lokalny model Ollama obsługuje transakcyjne wywołania narzędzi (wydatki, kalendarz, wpisy zdrowotne), a zbudowana od zera bramka anonimizacji usuwa imiona domowników, zanim cokolwiek naprawdę otwartego trafi do modelu w chmurze.",
          "90 testów pytest i CI w GitHub Actions pokrywają tabelę wywołań narzędzi, klientów finansów/kalendarza/zdrowia (mockowanych na realnych odpowiedziach API) i cały interfejs sesji — złapały prawdziwe błędy zanim trafiły na produkcję, w tym pomyłkę w jednostkach, która zawyżyła dzienny licznik kalorii siedmiokrotnie.",
          "Dane zdrowotne synchronizują się same: automatyzacja na iPhonie (Health Auto Export) wysyła payload JSON do endpointu zabezpieczonego tokenem bearer za każdym razem, gdy pojawią się nowe dane, sparsowane do dziennych metryk i treningów, żeby model mógł je wykorzystać w porannym/wieczornym podsumowaniu albo odpowiedzieć na pytanie \"jak minął tydzień\" — bez ręcznego eksportu.",
          "Bezpieczeństwo jest świadomie zawężone, nie doklejone na końcu: Google OAuth za allow-listą e-maili z podpisanym ciasteczkiem sesji, porównanie tokena bearer w czasie stałym zabezpieczające jedyny webhook wystawiony publicznie przez tunel (endpoint synchronizacji zdrowia powyżej), bramka anonimizacji z własnym zestawem testów oraz UI administracyjne bazy (Adminer) związane wyłącznie z localhost, nigdy nie routowane przez tunel.",
        ],
      },
    },
  },
  {
    slug: "small-business-booking-assistant",
    category: "ai",
    tags: ["ai", "automation", "self-hosted"],
    content: {
      en: {
        title: "AI-assisted booking system for a small service business",
        summary:
          "A client management and scheduling tool I built for someone close to me who runs a one-person, appointment-based business — natural-language input instead of forms, on top of a self-hosted stack.",
        ctaText: "Building something for someone whose income depends on it? I'd like to hear about it.",
        detailGroups: [
          {
            heading: "Infrastructure & reliability",
            items: [
              "What's live today didn't start on Vercel — the first version was a self-hosted FastAPI + Postgres + Redis stack in Docker Compose, tunneled out via ngrok from a home computer, so the whole booking system went down whenever that machine was off or the power blipped.",
              "Rewrote it as a single Next.js app — API routes and frontend together — deployed on Vercel with Supabase as the managed database, so uptime no longer depends on a home PC; the local Ollama chat model is now the only piece still tied to that machine, reached through its own secured tunnel, same pattern as LifeOS.",
              "That rewrite meant redoing auth too: swapped a hand-rolled OAuth flow (raw httpx calls plus itsdangerous-signed cookies) for Auth.js — kept the same email-allowlist trust model, even the same environment variable name for continuity, with far less auth code left to maintain.",
              "A GitHub Actions pipeline runs the backend test suite against a disposable Postgres database on every push, since a bug here affects someone else's actual income.",
            ],
          },
          {
            heading: "Business features",
            items: [
              "Two-way SMS reminders through a self-hosted gateway running on an actual Android phone's SIM card, instead of a paid per-message API.",
              "An AI chat assistant running on a local model, so client names and notes never leave the machine — the harder part was getting tool-calling reliable enough to trust with real bookings.",
              "Beyond bookings — client documents with an on-canvas signature saved as a generated PDF, and a business finance view (revenue, costs, per-period totals) kept entirely separate from the owner's personal budget.",
              "Prepaid packages and vouchers that draw down over visits, plus a before/after photo log per client — both stored in private Supabase buckets, never public.",
              "A product resale ledger — catalog with stock levels and a per-sale record that snapshots cost at the time of sale, so margin stays accurate even after supplier prices change later.",
            ],
          },
          {
            heading: "Data & trust",
            items: [
              "A second Supabase + Vercel environment, seeded with realistic-but-fake Polish client data, so this write-up could ship with real screenshots without exposing an actual client's information — its schema migrations apply automatically in CI on every merge, deliberately kept separate from production's manual, reviewed rollout.",
            ],
          },
        ],
      },
      pl: {
        title: "System rezerwacji z AI dla małej firmy usługowej",
        summary:
          "Narzędzie do zarządzania klientami i kalendarzem, które zbudowałem dla kogoś bliskiego, kto prowadzi jednoosobową firmę usługową — wprowadzanie danych językiem naturalnym zamiast formularzy, na bazie samodzielnie hostowanego stacku.",
        ctaText: "Budujesz coś dla kogoś, kogo dochód od tego zależy? Chętnie posłucham.",
        detailGroups: [
          {
            heading: "Infrastruktura i niezawodność",
            items: [
              "To, co działa dziś, nie zaczęło się na Vercel — pierwsza wersja to samodzielnie hostowany stack FastAPI + Postgres + Redis w Docker Compose, wystawiony przez tunel ngrok z komputera w domu, więc cały system rezerwacji padał, gdy tylko ta maszyna była wyłączona albo zabrakło prądu.",
              "Przepisałem to jako pojedynczą aplikację Next.js (API routes i frontend razem) hostowaną na Vercel z Supabase jako zarządzaną bazą danych, żeby dostępność przestała zależeć od domowego peceta — lokalny model czatu Ollama jest teraz jedynym elementem wciąż związanym z tą maszyną, wystawionym przez własny zabezpieczony tunel, ten sam wzorzec co w LifeOS.",
              "To przepisanie wymagało też przerobienia auth: zamiast ręcznie napisanego flow OAuth (surowe wywołania httpx plus ciasteczka podpisywane przez itsdangerous) wszedł Auth.js — ten sam model zaufania oparty na allow-liście e-maili i ta sama nazwa zmiennej środowiskowej dla ciągłości, ale dużo mniej kodu auth do utrzymania.",
              "Pipeline w GitHub Actions odpala zestaw testów backendu na jednorazowej bazie Postgres przy każdym pushu, bo bug tutaj wpływa na prawdziwy dochód kogoś innego.",
            ],
          },
          {
            heading: "Funkcje biznesowe",
            items: [
              "Dwukierunkowe SMS-y z przypomnieniami przez samodzielnie hostowaną bramkę działającą na karcie SIM w prawdziwym telefonie Android, a nie płatne API rozliczane za wiadomość.",
              "Asystent AI oparty na lokalnym modelu, żeby dane klientów nigdy nie wychodziły poza maszynę — trudniejsze niż oczekiwałem było uzyskanie tool-callingu wystarczająco pewnego, by ufać mu przy prawdziwych rezerwacjach.",
              "Poza rezerwacjami — dokumenty klientki z podpisem na canvasie zapisywanym jako wygenerowany PDF oraz widok finansów biznesowych (przychody, koszty, sumy okresowe) całkowicie osobny od prywatnego budżetu właścicielki.",
              "Przedpłacone karnety i vouchery rozliczane stopniowo przy kolejnych wizytach oraz log zdjęć przed/po dla każdej klientki — oba w prywatnych bucketach Supabase, nigdy publiczne.",
              "Ewidencja sprzedaży produktów — katalog ze stanami magazynowymi i wpis dla każdej sprzedaży zapisujący koszt z chwili sprzedaży, żeby marża zostawała dokładna nawet po późniejszej zmianie cen u dostawcy.",
            ],
          },
          {
            heading: "Dane i zaufanie",
            items: [
              "Drugie środowisko Supabase + Vercel, zasiane realistycznymi, ale fikcyjnymi danymi po polsku, dzięki czemu ten opis mógł powstać z prawdziwymi zrzutami ekranu bez ujawniania danych żadnej prawdziwej klientki — jego migracje schematu stosują się automatycznie w CI przy każdym mergu, celowo osobno od ręcznego, recenzowanego wdrożenia na produkcji.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "day-trading-from-zero-automation",
    category: "devops",
    tags: ["automation", "ci-cd", "ai", "education"],
    relatedPostSlug: "2026-12-10-day-trading-from-zero-automation",
    content: {
      en: {
        title: "Day Trading From Zero: an automated course channel",
        summary:
          "An English futures course for beginners, planned as 400 lessons, with a website and a scheduled publishing pipeline to social media. A catalog CSV drives everything, an AI-generated host (always disclosed) presents the lessons, and I approve each one before it goes out.",
        ctaText: "Automating content too? I'd like to hear how you stop it posting twice.",
        detailGroups: [
          {
            heading: "Website",
            items: [
              "An Astro site at daytradingfromzero.com: each lesson has an article, a short video, a quiz and, where it helps, a small interactive exercise such as a tick ladder or a futures symbol decoder.",
              "Lessons come from the catalog CSV and only editorially approved ones appear in production. Pull requests get a lesson preview build first.",
              "Page descriptions, canonical links and social card metadata are set per lesson, so a shared link looks right.",
            ],
          },
          {
            heading: "Content pipeline",
            items: [
              "A catalog of 400 lessons in 24 chapters is the source of truth. A small Python CLI validates the catalog and its dependencies, picks the next lesson whose prerequisites are approved, builds its working folder and tracks editorial state.",
              "Claude Code works the repo under a written contract: no hype, no signals or performance claims, and every number in a script or chart comes from a data file with an assertion, never typed by hand.",
              "Every paid or external job (voice, render, upload) has an idempotency key in a ledger, so a crash or rerun does not pay or post twice. Only I can approve a lesson for publication.",
              "The host, Theo, and his voice are AI-generated, and every description says so and uses each platform's synthetic-content setting.",
            ],
          },
          {
            heading: "Chapter tutorials and extended module",
            items: [
              "Each of the 24 chapters gets a long tutorial: a 12 to 15 minute 16:9 film (1920x1080) built from the chapter's lesson scripts and the same AI-generated voice clips, with on-screen rows anchored to the spoken words, captions and chapter markers. Nothing is recorded twice.",
              "A long written guide accompanies each film on the site, and the film's publication is gated on my approval.",
              "An extended module per chapter adds a longer quiz, with explained answers, and a final assessment exercise that checks the chapter's skill. The first chapter, Futures Basics for Beginners, is published: the film is on YouTube and its guide and quiz are on the site.",
            ],
          },
          {
            heading: "Scheduled publishing",
            items: [
              "A GitHub Actions cron publishes one approved lesson per day to Instagram Reels and Facebook Reels, with educational image posts on Tuesdays and Thursdays and Facebook text posts. YouTube runs as a local task, because API uploads always arrive as private.",
              "A git tag per lesson, version and platform is the one-time ledger that prevents a second publication. Daily publishing sits behind a switch, and manual runs default to a dry run.",
              "The first version skipped any run that started outside a time window. When GitHub delayed the cron by hours two days in a row, nothing was published. It now runs at a fixed time, late runs still publish, and the tag ledger prevents doubles.",
            ],
          },
          {
            heading: "First results",
            items: [
              "In the first week on YouTube (3 to 9 December 2026) the channel got 298 views, 116 of them in the last 48 hours, 2 subscribers and about 1 hour of watch time. Small numbers from a brand-new channel, reported as they are.",
              "One week is too little to say what drove it, so the daily schedule stays an experiment until there is more data to compare.",
            ],
          },
          {
            heading: "Quality",
            items: [
              "A growth audit of the existing lessons found claims that were too absolute, such as a futures price always following its index and a market order filling at the displayed price. Those lessons were queued for correction before promotion.",
              "Education only. No signals, no performance claims.",
            ],
          },
        ],
      },
      pl: {
        title: "Day Trading From Zero: zautomatyzowany kanał z kursem",
        summary:
          "Angielskojęzyczny kurs futures dla początkujących, zaplanowany na 400 lekcji, ze stroną internetową i zaplanowanym publikowaniem w mediach społecznościowych. Wszystko napędza plik CSV z katalogiem, lekcje prowadzi generowany przez AI prowadzący (zawsze oznaczony), a każdą lekcję zatwierdzam sam, zanim wyjdzie.",
        ctaText: "Też automatyzujesz treści? Chętnie posłucham, jak zapobiegasz podwójnym publikacjom.",
        detailGroups: [
          {
            heading: "Strona internetowa",
            items: [
              "Strona w Astro pod adresem daytradingfromzero.com: każda lekcja ma artykuł, krótki film, quiz i tam, gdzie to pomaga, małe ćwiczenie interaktywne, takie jak drabinka ticków albo dekoder symboli kontraktów futures.",
              "Lekcje pochodzą z katalogu CSV, a na produkcji pojawiają się tylko te zatwierdzone redakcyjnie. Pull requesty najpierw dostają build z podglądem lekcji.",
              "Opisy stron, linki kanoniczne i metadane kart społecznościowych są ustawiane dla każdej lekcji, żeby udostępniony link wyglądał dobrze.",
            ],
          },
          {
            heading: "Pipeline treści",
            items: [
              "Źródłem prawdy jest katalog 400 lekcji w 24 rozdziałach. Małe CLI w Pythonie waliduje katalog i zależności, wybiera następną lekcję, której wymagania są zatwierdzone, buduje jej folder roboczy i śledzi stan redakcyjny.",
              "Claude Code pracuje na repozytorium według spisanego kontraktu: bez hype'u, bez sygnałów i obietnic wyników, a każda liczba w skrypcie lub na wykresie pochodzi z pliku danych z asercją, nigdy nie jest wpisana ręcznie.",
              "Każde płatne lub zewnętrzne zadanie (głos, render, wysyłka) ma klucz idempotencji w rejestrze, więc awaria lub ponowne uruchomienie nie zapłaci ani nie opublikuje dwa razy. Lekcję do publikacji zatwierdzam wyłącznie ja.",
              "Prowadzący, Theo, i jego głos są generowane przez AI, a każdy opis to mówi i używa ustawienia treści syntetycznych na danej platformie.",
            ],
          },
          {
            heading: "Tutoriale rozdziałów i moduł rozszerzony",
            items: [
              "Każdy z 24 rozdziałów dostaje długi tutorial: film 16:9 (1920x1080) trwający 12 do 15 minut, zbudowany ze skryptów lekcji rozdziału i tych samych generowanych przez AI nagrań głosu, z napisami na ekranie zakotwiczonymi w wypowiadanych słowach, napisami i znacznikami rozdziałów. Nic nie jest nagrywane dwa razy.",
              "Do każdego filmu na stronie dołączony jest długi przewodnik pisemny, a publikacja filmu wymaga mojej akceptacji.",
              "Moduł rozszerzony dla każdego rozdziału dodaje dłuższy quiz z wyjaśnionymi odpowiedziami oraz końcowe ćwiczenie sprawdzające umiejętność z rozdziału. Pierwszy rozdział, Futures Basics for Beginners, jest już opublikowany: film jest na YouTube, a przewodnik z quizem na stronie.",
            ],
          },
          {
            heading: "Zaplanowane publikowanie",
            items: [
              "Cron w GitHub Actions publikuje jedną zatwierdzoną lekcję dziennie na Instagram Reels i Facebook Reels, a do tego edukacyjne posty obrazkowe we wtorki i czwartki oraz posty tekstowe na Facebooku. YouTube działa jako lokalne zadanie, bo wysyłki przez API zawsze trafiają jako prywatne.",
              "Tag git dla każdej lekcji, wersji i platformy jest jednorazowym rejestrem, który zapobiega drugiej publikacji. Codzienne publikowanie jest za przełącznikiem, a ręczne uruchomienia domyślnie są próbne.",
              "Pierwsza wersja pomijała każde uruchomienie rozpoczęte poza oknem czasowym. Gdy GitHub opóźnił cron o godziny dwa dni z rzędu, nic nie zostało opublikowane. Teraz zadanie startuje o stałej porze, spóźnione uruchomienia nadal publikują, a rejestr tagów zapobiega dublom.",
            ],
          },
          {
            heading: "Pierwsze wyniki",
            items: [
              "W pierwszym tygodniu na YouTube (3 do 9 grudnia 2026) kanał zebrał 298 wyświetleń, w tym 116 w ostatnich 48 godzinach, 2 subskrybentów i około 1 godziny czasu oglądania. Małe liczby zupełnie nowego kanału, podane takie, jakie są.",
              "Jeden tydzień to za mało, żeby powiedzieć, co za tym stoi, więc codzienny harmonogram pozostaje eksperymentem, dopóki nie będzie więcej danych do porównania.",
            ],
          },
          {
            heading: "Jakość",
            items: [
              "Audyt wzrostu istniejących lekcji wykrył zbyt absolutne twierdzenia, na przykład że cena kontraktu zawsze podąża za indeksem albo że zlecenie rynkowe wypełnia się po wyświetlanej cenie. Te lekcje czekały na poprawkę przed promocją.",
              "Wyłącznie edukacja. Bez sygnałów i bez obietnic wyników.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "automated-publish-pipeline",
    category: "devops",
    tags: ["devops", "automation", "ci-cd", "linkedin"],
    content: {
      en: {
        title: "This site's own publish pipeline",
        summary:
          "Merge a Markdown post to main and it deploys, then publishes itself to LinkedIn with a link back — no manual copy-paste step.",
        details: [
          "GitHub Actions handles the full flow: build, deploy, wait for the live URL, then publish to LinkedIn via the official REST API.",
          "The deploy check used to just poll for a 200 — which would pass even against a stale cached page. It now also confirms the actual post title is present in the response body before publishing goes ahead, with unit tests covering that logic so it can't silently regress.",
          "Everything is versioned and reviewed through a normal pull request, same as any other change to the site — CI runs typecheck, the full unit test suite, and a production build on every push.",
          "A weekly scheduled job pulls from a handful of RSS feeds, drafts a bilingual post with an LLM against a fixed voice/style prompt, and opens a PR — nothing publishes without a human reading it first.",
          "A GitHub OAuth-gated admin panel gives a manual path alongside the automated one — writing and editing posts directly, and moderating comments — without needing a PR for every small fix.",
          "The site itself is now properly discoverable: JSON-LD structured data, dynamically generated OG images per post, sitemap/robots.txt, and canonical/hreflang tags across both locales; a public RSS feed and Vercel Web Analytics track who's actually reading.",
          "Reader-facing polish followed the same pipeline discipline — a light/dark theme (recolored via CSS variables, not per-component), a reading-progress bar, tag-scored related posts, and a full tags index, all shipped through the same PR + CI review as everything else.",
          "Sentry now watches client, server, and edge runtimes for unhandled errors — error capture only, tracing and session replay deliberately left off since neither earns its bundle-size cost at this site's traffic. No-ops safely if the DSN isn't set, so it never breaks a build.",
        ],
      },
      pl: {
        title: "Własny pipeline publikacji tej strony",
        summary:
          "Merge posta w Markdown do main uruchamia deploy, a strona sama publikuje się na LinkedIn z linkiem zwrotnym — bez ręcznego kopiowania i wklejania.",
        details: [
          "GitHub Actions ogarnia cały flow: build, deploy, czekanie na żywy URL, a potem publikację na LinkedIn przez oficjalne REST API.",
          "Sprawdzanie deployu wcześniej tylko odpytywało o status 200 — co przechodziłoby nawet dla nieodświeżonego cache'a. Teraz dodatkowo potwierdza, że tytuł posta faktycznie pojawia się w treści odpowiedzi, zanim publikacja ruszy dalej, z testami jednostkowymi pilnującymi tej logiki.",
          "Wszystko jest wersjonowane i przechodzi normalny pull request, tak jak każda inna zmiana na tej stronie — CI odpala typecheck, pełny zestaw testów jednostkowych i produkcyjny build przy każdym pushu.",
          "Cotygodniowe zadanie pobiera kilka kanałów RSS, tworzy dwujęzycznego draft posta modelem LLM według ustalonego promptu stylu/głosu i otwiera PR — nic nie publikuje się bez wcześniejszego przeczytania przez człowieka.",
          "Panel administracyjny, zablokowany logowaniem przez GitHub OAuth, daje ręczną ścieżkę obok automatycznej — pisanie i edytowanie postów wprost, a także moderację komentarzy — bez PR-a przy każdej drobnej poprawce.",
          "Sama strona jest teraz porządnie wykrywalna: dane strukturalne JSON-LD, dynamicznie generowane obrazki OG dla każdego posta, sitemap.xml/robots.txt oraz tagi canonical/hreflang w obu językach; publiczny kanał RSS i Vercel Web Analytics pokazują, kto faktycznie czyta.",
          "Udogodnienia dla czytelników poszły tą samą ścieżką co reszta pipeline'u — jasny/ciemny motyw (przekolorowany przez zmienne CSS, nie komponent po komponencie), pasek postępu czytania, powiązane wpisy dobierane po wspólnych tagach i pełny indeks tagów — wszystko wdrożone przez ten sam PR + CI, co każda inna zmiana na stronie.",
          "Sentry pilnuje teraz błędów po stronie klienta, serwera i edge runtime — samo wyłapywanie błędów, bez tracingu i session replay, bo żadne z nich nie zwraca kosztu w rozmiarze bundle'a przy ruchu, jaki ma ta strona. Bezpiecznie nie robi nic, jeśli DSN nie jest ustawiony, więc nigdy nie psuje builda.",
        ],
      },
    },
  },
  {
    slug: "btc-futures-decision-assistant",
    category: "ai",
    tags: ["ai", "automation", "trading", "mcp"],
    relatedPostSlug: "2026-12-10-btc-futures-decision-assistant",
    content: {
      en: {
        title: "BTC Futures: a decision assistant that can't place an order",
        summary:
          "A personal assistant for BTC perpetual futures. Claude analyses market data through read-only MCP servers and draws the result on TradingView, and a rule-based Entry Gate decides whether anything reaches me at all. Every order needs my own Accept.",
        ctaText: "Built something that keeps you honest instead of making you faster? I'd like to hear where you drew the line.",
        detailGroups: [
          {
            heading: "Analysis with Claude and MCP",
            items: [
              "A read-only MCP server gives Claude market snapshots, confirmed candles, indicators, levels, derivatives, higher timeframes, calendars and a regime read. Claude returns a scenario with an entry zone, stop, targets, expiry and explicit predicates, and has no way to touch an account.",
              "A second MCP drives TradingView Desktop: one command runs a top-down technical analysis from the monthly chart down to 15 minutes and draws levels, zones and fair value gaps on the chart, with price alerts added once I approve the plan. It only draws and alerts, it never trades.",
              "Started with BTC and now covers many altcoins (SOL, XRP, HYPE, DOGE, LINK, AVAX and more), plus gold and USD/EUR.",
            ],
          },
          {
            heading: "Entry Gate and safety",
            items: [
              "Closed 15-minute candles pass through hard, versioned rules: time windows, macro-event blackouts, daily and weekly loss limits, cooldown after stops. Only when every item passes is Claude asked for a view, and it can only veto.",
              "A proposal arrives in Telegram with Accept and Reject. Accept re-checks everything against a fresh quote and sends a limit order with the stop attached. A kill switch blocks any new exposure at once.",
              "Credentials are split by purpose: read-only keys for data, a separate trade key used only by the gate's own transport, and nothing sensitive in the repo, the MCP or Claude's context.",
            ],
          },
          {
            heading: "Terminal, Tailscale and local LLM",
            items: [
              "A web terminal with Now, Setups, News and macro, Results, Account and Analysis views, built around confirmed candles with every source timestamped and stale data labelled as stale.",
              "The terminal listens only on my Tailscale network, so it is reachable from my phone and from nowhere else.",
              "Auto-analysis renders its own charts and sends them to a local Ollama vision model next to the Claude CLI, so chart review runs on my own machine.",
            ],
          },
          {
            heading: "Edge Desk and honest findings",
            items: [
              "Edge Desk is a paper-only dashboard where four trading repos each vote on an instrument by fixed rules and the trade idea comes out of the votes. Nothing in it places orders.",
              "Backtests of the rules, and a Markov/HMM regime engine, showed no real directional edge after costs. The gate's value is discipline, not prediction, and the project documents that openly.",
              "A weekly job writes a review note per ISO week from the journal, including setups the rules refused, so the review does not learn only from the trades that survived.",
            ],
          },
        ],
      },
      pl: {
        title: "BTC Futures: asystent decyzji, który nie złoży zlecenia",
        summary:
          "Osobisty asystent do kontraktów perpetual na BTC. Claude analizuje dane rynkowe przez serwery MCP tylko do odczytu i rysuje wynik na TradingView, a oparty na regułach Entry Gate decyduje, czy cokolwiek w ogóle do mnie dotrze. Każde zlecenie wymaga mojego własnego Accept.",
        ctaText: "Zbudowałeś coś, co pilnuje cię uczciwie zamiast przyspieszać? Chętnie posłucham, gdzie postawiłeś granicę.",
        detailGroups: [
          {
            heading: "Analiza z Claude i MCP",
            items: [
              "Serwer MCP tylko do odczytu daje Claude migawki rynku, zamknięte świece, wskaźniki, poziomy, dane z instrumentów pochodnych, wyższe interwały, kalendarze i odczyt reżimu rynku. Claude zwraca scenariusz ze strefą wejścia, stopem, celami, wygaśnięciem i jawnymi warunkami, a do konta nie ma żadnego dostępu.",
              "Drugi MCP steruje TradingView Desktop: jedna komenda robi analizę techniczną od wykresu miesięcznego do 15 minut i rysuje na wykresie poziomy, strefy i luki wartości godziwej, a alerty cenowe dochodzą dopiero po zatwierdzeniu planu. Tylko rysuje i ustawia alerty, nigdy nie handluje.",
              "Zaczęło się od BTC, a teraz obejmuje wiele altcoinów (SOL, XRP, HYPE, DOGE, LINK, AVAX i inne), a także złoto i USD/EUR.",
            ],
          },
          {
            heading: "Entry Gate i bezpieczeństwo",
            items: [
              "Zamknięte świece 15-minutowe przechodzą przez twarde, wersjonowane reguły: okna czasowe, blokady wokół wydarzeń makro, dzienne i tygodniowe limity strat, przerwa po stopach. Dopiero gdy każdy punkt przejdzie, Claude jest pytany o opinię i może ją tylko zawetować.",
              "Propozycja trafia na Telegram z przyciskami Accept i Reject. Accept ponownie sprawdza wszystko na świeżej wycenie i wysyła zlecenie limit z dołączonym stopem. Kill switch natychmiast blokuje każdą nową ekspozycję.",
              "Poświadczenia są rozdzielone według celu: klucze tylko do odczytu dla danych, osobny klucz handlowy używany wyłącznie przez transport bramki i nic wrażliwego w repozytorium, MCP ani kontekście Claude.",
            ],
          },
          {
            heading: "Terminal, Tailscale i lokalny LLM",
            items: [
              "Webowy terminal z widokami Now, Setups, News and macro, Results, Account i Analysis, oparty na zamkniętych świecach, z czasem każdego źródła i wyraźnym oznaczeniem nieświeżych danych.",
              "Terminal nasłuchuje tylko w mojej sieci Tailscale, więc jest dostępny z telefonu i znikąd indziej.",
              "Auto-analiza renderuje własne wykresy i wysyła je do lokalnego modelu wizyjnego Ollama obok Claude CLI, więc przegląd wykresów odbywa się na mojej własnej maszynie.",
            ],
          },
          {
            heading: "Edge Desk i uczciwe wnioski",
            items: [
              "Edge Desk to dashboard tylko na papierze, w którym cztery repozytoria handlowe głosują na instrument według stałych reguł, a pomysł handlowy powstaje z tych głosów. Nic w nim nie składa zleceń.",
              "Backtesty reguł i silnik reżimu Markov/HMM nie pokazały realnej przewagi kierunkowej po kosztach. Wartość bramki to dyscyplina, nie przewidywanie, i projekt mówi o tym otwarcie.",
              "Cotygodniowe zadanie zapisuje notatkę przeglądową na każdy tydzień ISO na podstawie dziennika, razem z setupami odrzuconymi przez reguły, żeby przegląd nie uczył się tylko z transakcji, które przeszły dalej.",
            ],
          },
        ],
      },
    },
  },
];

export function getProjects(locale: Locale): Project[] {
  return projectsData.map(({ content, ...base }) => {
    const c = content[locale];
    return { ...base, ...c, details: resolveDetails(c) };
  });
}

export function getProjectSlugs(): string[] {
  return projectsData.map((p) => p.slug);
}

export function getProject(slug: string, locale: Locale): Project | undefined {
  const data = projectsData.find((p) => p.slug === slug);
  if (!data) return undefined;
  const { content, ...base } = data;
  const c = content[locale];
  return { ...base, ...c, details: resolveDetails(c) };
}
