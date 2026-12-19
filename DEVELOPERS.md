# Traindoorian developer API

Free static downloads; no API key. Base URL: https://cachenetworks.github.io/TrainDoor/

| File | Format |
|---|---|
| dictionary.json | Categorized dictionary with version and alphabet |
| dictionary.min.json | Flat English-to-T/D JSON object |
| dictionary.csv | UTF-8 CSV: english, code, category |
| dictionary.txt | UTF-8 tab-separated English and T/D |
| dictionary.sqlite | SQLite table dictionary(english, code, category), indexed in both directions |
| manifest.json | Entry count, version, byte sizes and SHA-256 checksums |
| translator.mjs | Bidirectional JavaScript library |

All five data formats also have .gz downloads. T means Train, D means Door. Use / between entries. The live endpoints can change; pin a release for reproducibility.

## JavaScript

```js
import {createTranslator} from 'https://cachenetworks.github.io/TrainDoor/translator.mjs';
const data = await fetch('https://cachenetworks.github.io/TrainDoor/dictionary.json').then(r=>r.json());
const translator = createTranslator(data);
console.log(translator.encode('hello world'));
```

## Python

```python
import sqlite3
with sqlite3.connect('dictionary.sqlite') as db:
    print(db.execute('SELECT code FROM dictionary WHERE english = ?', ('hello',)).fetchone())
```

Download the SQLite file first. See SOURCES.md for attribution and source-specific license obligations, including CC BY-SA 4.0 for Wiktionary-derived data. Imported spellings, phrases and inflections are not individually reviewed. The mapping is not encryption.
