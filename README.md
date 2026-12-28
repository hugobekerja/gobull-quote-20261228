# Quote the GoBull.ai Waitlist Post — entry

Entry for the [Quote the GoBull.ai Waitlist Post, Win on Engagement](https://make.fun/bounty/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe) bounty on make.fun.

## The post

A picture about GoBull.ai's waitlist event — a gold charging bull with rising green
candles, "GOBULL.AI / JOIN THE WAITLIST" — made with an image tool in the recorded build
session (`gobull-promo.png`), posted on X from the public account `@galihgtgg` as a quote
of the sponsor's waitlist post
<https://x.com/i/web/status/2133902438063390896>, with the picture uploaded to the post
itself.

Post text (approved):

> Bantengnya belum lari — ini saatnya ikut sebelum dia nge-charge. 🐂 Join waitlist GoBull.ai di gobull.ai @GoBull_AI makefun-meteor-caramel-bistro

The text carries the sponsor's mention `@GoBull_AI`, one of the account's make.fun play
codes (`makefun-meteor-caramel-bistro`), and a pointer to gobull.ai. `POST.json` names the
post's address; places go by the post's likes + reposts + quotes, the top 15 sharing $50.
Organic reach only: no bought or botted engagement.

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` from this repository to
`/output/POST.json`, where the gate reads it. That is all the program has to do. Run it
locally with:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`.
