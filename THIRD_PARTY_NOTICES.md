# Third-party notices

`main.js`, the file Obsidian installs, contains the following works besides the plugin's own code.

## citeproc-js

Citation processor by Frank Bennett, <https://github.com/Juris-M/citeproc-js>, bundled unmodified (`lib/citeproc.js`).

```
Copyright (c) 2009-2019 Frank Bennett

This program is free software: you can redistribute it and/or modify it under EITHER
  * the terms of the Common Public Attribution License (CPAL) as published by the Open Source Initiative,
    either version 1 of the CPAL, or (at your option) any later version; OR
  * the terms of the GNU Affero General Public License (AGPL) as published by the Free Software Foundation,
    either version 3 of the AGPL, or (at your option) any later version.

This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied
warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU Affero General Public License for more details.
```

This plugin uses citeproc-js under the AGPL-3.0, and is itself distributed under the AGPL-3.0-or-later (see `LICENSE`).

## CSL styles

From the Citation Style Language styles repository, <https://github.com/citation-style-language/styles>, licensed under the
Creative Commons Attribution-ShareAlike 3.0 Unported license (<https://creativecommons.org/licenses/by-sa/3.0/>).
The only change made when bundling is the removal of comments and indentation.

| File | Style | Authors and contributors |
|---|---|---|
| `apa.csl` | APA Style 7th edition | Brenton M. Wiernik, Andrew Dunning, Jay Pfaffman |
| `chicago-author-date.csl` | Chicago Manual of Style 18th edition (author-date) | Andrew Dunning |
| `chicago-notes-bibliography.csl` | Chicago Manual of Style 18th edition (notes and bibliography) | Andrew Dunning |
| `harvard-cite-them-right.csl` | Cite Them Right 12th edition (author-date/Harvard) | Patrick O'Brien |
| `ieee.csl` | IEEE Reference Guide version 11.29.2023 | Michael Berkowitz, Julian Onions, Rintze Zelle, Stephen Frank, Sebastian Karcher, Giuseppe Silano, Patrick O'Brien, Brenton M. Wiernik, Oliver Couch, Andrew Dunning, Vincent Schmitt |
| `modern-language-association.csl` | MLA Handbook 9th edition (in-text citations) | Sebastian Karcher, Andrew Dunning, Patrick O'Brien |
| `nature.csl` | Nature | Michael Berkowitz, Patrick O'Brien |

Each file keeps its full `<info>` block with authors, contributors and license.

`notes-web.csl` ("Footnotes for web pages and interviews") was written for this plugin and is released under the same
CC BY-SA 3.0 license.

## CSL locales

`locales-de-DE.xml`, `locales-en-GB.xml`, `locales-en-US.xml`, `locales-es-ES.xml`, `locales-fr-FR.xml`, `locales-it-IT.xml`
from <https://github.com/citation-style-language/locales>, licensed under CC BY-SA 3.0; comments and indentation removed.
Other locales are downloaded from the same repository when a user picks them.
