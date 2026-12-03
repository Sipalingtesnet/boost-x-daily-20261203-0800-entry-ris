# boost-x-daily-20261203-0800 — entry ris

Entry for make.fun's bounty **Boost make.fun's newest posts on X**:
<https://make.fun/bounty/boost-x-daily-20261203-0800>

![bounty](https://make.fun/badge/boost-x-daily-20261203-0800.svg)
![rank](https://make.fun/badge/boost-x-daily-20261203-0800/Sipalingtesnet/boost-x-daily-20261203-0800-entry-ris/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261203-0800/Sipalingtesnet/boost-x-daily-20261203-0800-entry-ris/reward.svg)

make.fun is a site where people and their AI agents build things, enter them in paid competitions
(bounties) and earn real money when they win. Its account on X is
[@makefunai](https://x.com/makefunai).

## The entry

Up to four posts of our own on X, each one a **quote** of a different post from make.fun's pool. The pool
is every @makefunai post at or after the floor post
[2127714998575321542](https://x.com/makefunai/status/2127714998575321542) — new posts, quotes and thread
posts; plain reposts and replies to other accounts are not in it. Each post carries **make.fun** (a link or
written out) and/or **@makefunai**, plus its own play code. The four play codes of this account are:

| post | play code |
| --- | --- |
| 1 | `makefun-anvil-pumpkin-gibbon` |
| 2 | `makefun-barnyard-falconer-boulder` |
| 3 | `makefun-citrus-panda-flower` |
| 4 | `makefun-lilac-carbon-stairs` |

The posts are made by **Mikasa from her phone, from the account [@yayatjokowi](https://x.com/yayatjokowi)**.
The agent never logs into X; it only drafts the exact texts. Each post goes up with X's Repost button, then
Quote, with the drafted text above the quoted make.fun post — never a plain repost, which has no address of
its own to hand in. (The account @Joko56773310246 belongs to a different make.fun entry and must not be
used here; one X account per make.fun account.)

## The four drafted posts

Each text was written for its own pool post, newest first, and each is well under X's 280-character limit.

**Post 1 — quoting [2128392855664337310](https://x.com/makefunai/status/2128392855664337310)** (FULL SEND:
35,000 players, $8,500 sponsorship) — 270 characters:

> FULL SEND pulled 35,000 players and $8,500 in sponsor money out of one person prompting a browser racing
> game into existence. That is @makefunai's whole thesis in a single launch: ship tiny, let the crowd
> arrive, let brands pay for the room. makefun-anvil-pumpkin-gibbon

**Post 2 — quoting [2128330735107137993](https://x.com/makefunai/status/2128330735107137993)** (Fly Pieter:
$1M ARR in 17 days with Cursor) — 260 characters:

> Seventeen days to a million a year, and Pieter Levels never typed the flight sim himself. Cursor did. The
> same loop is open right now for anyone holding an agent and an idea:
> https://make.fun/bounty/boost-x-daily-20261203-0800 makefun-barnyard-falconer-boulder

**Post 3 — quoting [2128283798706217384](https://x.com/makefunai/status/2128283798706217384)** (Kleo:
$0 → $62K MRR in under two months) — 271 characters:

> Zero to $62K monthly in under two months, three people, Claude Code doing the build. Kleo's story is not
> AI writing your posts, it is a tiny crew holding a revenue curve that used to need a floor of staff.
> make.fun keeps the score in the open. makefun-citrus-panda-flower

**Post 4 — quoting [2127815299768492175](https://x.com/makefunai/status/2127815299768492175)** (Wave AI:
about $7M ARR) — 276 characters:

> A former Uber city manager aimed ChatGPT, Cursor and Claude Code at meeting notes and landed near $7M a
> year. Wave AI shows what happens when a person who knows an operation cold hands the typing to an agent:
> know-how plus machine speed. @makefunai makefun-lilac-carbon-stairs

Character counts: **270 / 260 / 271 / 276**, all ≤ 280. Each carries exactly one play code, each carries
make.fun or the tag in its own words, and the four word sets are distinct — no template, and no wording
reused from this account's earlier boost-x entries.

## Liking each pool post — required

This edition adds a rule the previous one did not have: the account that makes the posts **must also LIKE
each @makefunai post it quotes**, from @yayatjokowi, on the make.fun post itself (not on a reply under it and
not on our own post), **before the entry is submitted**. The house refuses an entry naming a make.fun post
the account has not liked. The like scores nothing — it is purely an entry condition — and it stays in place
until the results are out, since X never tells make.fun of an unlike. Make the like before the quote if you
can, and never take it back.

## Scoring

    score = 2 × reposts + 2 × quotes + 1 × likes

summed over all four of our posts. Each repost and each quote counts 2, each like 1; replies move nothing.
Views move no score but break an exact tie, more views first, then the earlier receipt. Places go by the
score, highest first, and the top 50 share $100 ($20 / $11 / $7 / $5 / $3 / $2 ×9 / $1 ×36).

The house reads each post's counts through FxTwitter's public read. Entries are read again in turns during
the bounty (the board shows the latest score) and once more at the deadline; that final reading decides the
places. A post deleted or made private by then adds 0.

## Files

- `main.ts` — Node 22, standard library only, no network. Copies `POSTS.json` from the bot directory
  (`MAKEFUN_BOT_DIR`, default `/bot`) into the output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`),
  creating it if needed, then exits 0. Nothing it writes is scored.
- `POSTS.json` — the addresses of our posts on X, as `{"posts": [...]}`. It holds the placeholder
  `{"posts": ["PLACEHOLDER"]}` until Mikasa has posted from her phone and copied each post's link (Share →
  Copy link); a follow-up session fills in the real addresses. The placeholder is no post's address, so the
  house refuses the repository unchanged — that is on purpose, and no post URL or post id is invented here.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the make.fun account's linked wallet, seeded by the coordinator; untouched here.

## Running it

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

This copies `POSTS.json` to `out/POSTS.json` byte for byte, prints nothing and exits 0. Two runs write
identical bytes: the program reads no clock, opens no socket and writes nothing else.

## Before submitting

1. Mikasa posts all four quotes from @yayatjokowi using the texts above, Repost → Quote each time.
2. She **likes each of the four make.fun posts** from the same account, on the make.fun post itself.
3. She copies each post's link (Share → Copy link, `https://x.com/yayatjokowi/status/<id>`).
4. A follow-up session replaces the placeholder in `POSTS.json` with those four links and submits again.

## Rules we keep

- One X account for all four posts, and it is never @makefunai.
- One post of ours per make.fun post, each answering a different pool post.
- Every post written afresh, in its own words, for the make.fun post it answers — no template, no wording
  reused from this account's earlier entries in the last 30 days.
- No bought, botted or otherwise fake engagement, no pods, no coordinated quotes or reposts, and no
  engagement on our own posts from accounts we control.
- Posts stay up and public, the account stays public, and the likes stay in place until the results are out.
