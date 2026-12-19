# TrainDoor

> Train Train Door. ❤️

**A spoken constructed language made entirely from two words: Train and Door.**

TrainDoor (also called Traindoorian) is an experimental, community-built language that encodes ideas with different sequences of `Train` and `Door`. It is a separate project from the Train programming language.

## Start speaking

| English | TrainDoor |
| --- | --- |
| hello | Train |
| goodbye | Door |
| yes | Train Train |
| no | Door Door |
| how are you | Train Door |
| i'm good | Door Train |
| i love you | Train Train Door |
| i hate you | Door Door Train |
| thank you | Train Door Door |
| you're welcome | Door Train Train |
| what the hell | Train Door Train |
| shut up | Door Train Door |
| i | Train Train Train |
| you | Door Door Door |
| we | Train Train Train Train |
| they | Door Door Door Door |
| friend | Train Train Door Train |
| enemy | Door Door Train Door |
| food | Train Door Door Train |
| water | Door Train Train Door |
| home | Door Train Door Door |
| car | Train Door Train Train |
| train | Train Train Train Door |
| door | Door Door Door Train |
| happy | Train Train Door Door |
| sad | Door Door Train Train |
| angry | Door Train Door Train |
| funny | Train Door Train Door |
| sleep | Door Door Door Door Train |
| work | Train Train Door Door Train |
| money | Train Door Train Train Door |
| help | Door Train Train Train Door |

Say each token at a steady pace. Pause noticeably between vocabulary entries. In writing, use `/` for a word break and `//` for a sentence break. For instance:

- **I love you:** Train Train Door
- **I want food:** Train Train Train / Door Train Door Train Train Door Door / Train Door Door Train
- **Hello! How are you?** Train // Train Door?

## Version 0.4 (Extended Lexicon)

- 25,000 permanent base entries plus the combined DWYL and SCOWL/Aspell vocabulary generated at build time.
- One unique T/D sequence per entry.
- Word and phrase lookup in both directions.
- Written and spoken conventions.
- Local web translator with optional speech synthesis.

## Try the translator

Clone the repository, then serve it locally:

```sh
git clone https://github.com/cachenetworks/TrainDoor.git
cd TrainDoor
node expand-dictionary.mjs
python3 -m http.server 8000
```

Open http://localhost:8000/ . Or enable GitHub Pages for the main branch, root directory.

For the command-line translator (Node.js 18+):

```sh
node cli.mjs encode "I want food"
node cli.mjs decode "TTT / TDDT"
node --test
```

Translations are dictionary-based glosses, not automatic grammatical or contextual translation. They preserve the source word order unless a known phrase is matched. Unknown words are explicitly marked and cannot be spoken as TrainDoor. A regenerated message may not reproduce the source punctuation, capitalization, or exact formatting.

## Dictionary expansion

Version 0.2 preserves every one of the 1,787 original assignments and adds 23,213 new entries, including inflections, everyday phrases, Australian English and extended vocabulary. New codes use increasingly long T/D sequences, with a maximum of 14 tokens. The expanded English headwords draw on Alan Beale's public-domain 12dicts lists; see [source acknowledgements](SOURCES.md). Codes are original to TrainDoor. Entries are dictionary glosses rather than verified semantic definitions.

## Explore

- [Grammar and speech](GRAMMAR.md)
- [Dictionary data](dictionary.json) — canonical, append-only vocabulary
- [Contributing](CONTRIBUTING.md)
- [Roadmap](ROADMAP.md)

TrainDoor is a human language experiment, not encryption. Its long sequences are intentionally absurd, and pauses are necessary to distinguish them.


## Full vocabulary build

Run `node expand-dictionary.mjs` to generate the expanded dictionary locally. GitHub Pages runs this generator and validates translations before deploying. Imported entries include Unicode spellings, inflections and multiword expressions; source lists include rare words and unreviewed variants. No claim of exhaustive English coverage is made. The exact count is printed by the generator.

## Developer downloads

See [developer documentation](DEVELOPERS.md) for public JSON, CSV, TXT, SQLite, compressed downloads and the manifest. Versioned snapshots are published in [GitHub Releases](https://github.com/cachenetworks/TrainDoor/releases).
