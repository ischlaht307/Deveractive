
# ai stuff

**`Firecrawl`**

```javascript

import Firecrawl from '@mendable/firecrawl-js';

const firecrawl = new Firecrawl({ apiKey: "fc-a551772c380c42ecae4d0fde47ab70bc" });

const schema = {
  type: 'object',
  properties: {
    functions: { type: 'string' } || null,
    parameters: { type: 'string' } || null,
    return: { type: 'string' } || null,
    descriptions: { type: 'string' },
    examples: { type: 'string' } || null,
  },
  required: ['functions', 'descriptions', 'parameters', 'return', 'examples']
};

const res = await firecrawl.extract({
  urls: ['https://droidscript.github.io/Docs/docs/latest/Docs.htm','https://droidscript.github.io'],
  prompt: 'Extract the title of the page.',
  schema,
  scrapeOptions: { formats: [{
    type: 'json',
    prompt: 'Extract',
    schema }] },
  output: 'json'
});

console.log(res.status || res.success, res.data)
```

---
