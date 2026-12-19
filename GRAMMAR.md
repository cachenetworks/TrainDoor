# TrainDoor language specification — v0.2

## Sounds and boundaries

Only **Train** (/treɪn/) and **Door** (/dɔː/ in non-rhotic accents, /dɔɹ/ in rhotic accents) are spoken. Any accent is welcome. Each entry in the dictionary is a sequence of these tokens. A short pause occurs between tokens. A longer pause separates lexical entries; a still longer pause separates sentences. As an initial guideline, use roughly 100 ms, 500 ms, and 1000 ms pauses respectively, adapting to your speaking speed. The difference must be audible. The codes are not prefix-free: Train is hello, but Train Train is yes, not two hellos without a word pause.

Written forms use full words or T/D shorthand. A slash separates entries; two slashes separate sentences. Punctuation and pitch indicate intent: rising pitch for questions, falling pitch for statements, louder delivery for emphasis. Lengthening vowels is expressive but never changes a dictionary code.

## Syntax

The initial grammar is analytic: put subject before verb before object. Use separate vocabulary entries instead of suffixes. Use explicit pronouns, and omit articles unless needed for clarity. Modifiers generally precede nouns (e.g. big house) and follow verbs if they describe how an action happens. Use time words before the subject or use the existing auxiliary entries (will, did) before the verb. Use not before a verb to negate it. Use question words at the beginning of a question and a rising tone; yes/no questions may keep normal word order. Use and between joined ideas. Plural can be indicated by a numeral or many before a noun, not by repetition. Possessive forms precede the possessed object.

These rules are conventions for new utterances, not a parser that checks every possible sentence. The translator uses longest matching English dictionary phrases, then looks up individual words. It prioritizes known idioms (e.g. I love you) over grammatical decomposition. It retains order and is intended as a learning aid.

## Examples

- **i want food**: Train Train Train / Door Train Door Train Train Door Door / Train Door Door Train
- **we go home**: Train Train Train Train / Door Door Train Door Train Door Train / Door Train Door Door
- **you are happy**: Door Door Door / Train Door Door Door Door Train Door / Train Train Door Door
- **i will work tomorrow**: Train Train Train / Door Train Train Door Train Train Door / Train Train Door Door Train / Train Door Train Train Train Train Train Train Door Train
- **i not know**: Train Train Train / Train Door Door Door Train Door Train / Door Train Door Train Door Door Door
- **where is the bathroom**: Door Train Door Train Door Door Train Door Train Train
- **two big dog**: Train Door Train Train Train Door Door Door Door Train / Train Door Train Door Train Door Door Door Train Door / Door Door Door Door Train Door Train Train Train
- **thank you**: Train Door Door
- **i love you**: Train Train Door

## Numbers

The dictionary contains zero through nineteen, multiples of ten through ninety, hundred, thousand, million and billion, plus ordinal words. Compose larger quantities with those entries as in English (e.g. one hundred twenty three). Use the numeral before the noun. For written numeric input, spell out the number in English before encoding.

## Meaning and ambiguity

Different English spellings have separate entries, but multiple senses of the same spelling share one entry. Context distinguishes those senses. The v0.2 lexicon includes 25,000 English spellings and phrases, with codes up to 14 spoken tokens. Inflected English forms can have their own entries; they are separate lexical glosses rather than a productive TrainDoor inflection system. The lexicon is a constructed system rather than a complete natural language. Unknown concepts can be described with existing entries or proposed for expansion. Do not silently invent new dictionary assignments.
