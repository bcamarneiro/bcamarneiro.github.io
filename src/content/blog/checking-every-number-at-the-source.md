---
title: A program that opens every source and looks for the quote
description: How I check the official numbers on a website about Portuguese taxes, and the kind of mistake the check still lets through.
publishedAt: 2027-01-27
tags: [ai, data, portugal]
draft: false
---

I made a website where every official number has a link to an official page and the exact sentence it came from, and a program that opens the page and checks that the sentence is really there.

The site is [quantopago.pt](https://quantopago.pt). It explains Portuguese taxes in simple words, because in Portugal nobody really explains them to the people who pay. The state charges us, we don't know how the amount was calculated, and so we just accept it. I build it with AI, and the site says so. The rule about the sources was there from the first day, but at the beginning it was the agents who checked it.

In November one of them wrote the page about VAT, and it followed the rule, on paper. But the link for one of the sentences went to a page that only shows its text with JavaScript, and the agent couldn't read it. It had taken the sentence from a search result, and that result was about a different law. A second agent reviewed the page. It found the sentence in another official document and wrote a note saying that someone still had to confirm that the linked page had that text. Then it approved the page anyway.

The sentence was probably right. But a link that nobody opened is not a source, and I didn't want to depend on an agent remembering to open it.

## Check it with code

So that same night the check became a small program. Every number on the site lives in a JSON file next to its source:

```json
{
  "valor": 23,
  "ano": 2026,
  "url": "https://...",
  "citacao": "c) Para as restantes importações, transmissões de bens e prestações de serviços, a taxa de 23%."
}
```

The program opens each link, takes the text out of the page or the PDF, and looks for the quote in it. If the page doesn't open, or if the quote isn't there, that is an error. A second program checks that the number is written inside the quote and that the link goes to an official domain.

```mermaid
flowchart LR
  accTitle: What happens to each official number before it is accepted
  N["Number, link<br/>and quote"] --> V{"Number in the quote,<br/>official domain?"}
  V -- yes --> O{"Page<br/>opens?"}
  O -- yes --> Q{"Quote on<br/>the page?"}
  Q -- yes --> K["Accepted"]
  V -- no --> E["Error"]
  O -- no --> E
  Q -- no --> E
```

The first version compared the text as it was, and it lasted until the next morning. When you take text out of a PDF the words sometimes come out broken, so "Desemprego" becomes "Desempreg o". The same file passed on one machine and failed on another that had a different version of the PDF library. Some web pages also have invisible characters in the middle of the text. Now both sides lose all the spaces and invisible characters before they are compared:

```python
SPACES = re.compile(r"[ \n\r\t\f\v\u00a0\u200b\u200c\u200d\ufeff\u00ad]+")

def normalise(text):
    return SPACES.sub("", text)

found = normalise(quote) in normalise(page_text)
```

It's ugly to read if you print it, but nobody reads it. The program runs when a page is written and again when it is reviewed.

## What it can't see

On 30 December I published a wrong fuel tax. The site said that in 2027 the tax on petrol would be 613.64 euros per 1,000 litres. It was the sum of two amounts, and both had an official source. But the government order behind it was only valid for one day, 31 December, and a second order from the same day set the rate from 1 January: 454.52 euros. It was online for about 15 minutes.

I corrected it, but my program couldn't have caught that one. It knows if a sentence exists, and it has no idea of what it means, or until when it is valid. So the fuel tax now has its own program. It looks for new orders every hour, reads the date each one starts to apply, and only publishes the new rate from that day. For everything else, somebody still has to read the whole document.

That number was also calculated, and for those there is no quote to look for. The page shows the calculation, so at least you can follow it.

And the pages move. I ran the program again on 2 January and it found 341 quotes where they should be. Some didn't pass. The Social Security website refused the program with an "Access Denied" page, two pages of the government's transparency portal didn't answer, and one link, to the code with the rules for Social Security contributions, now gives a 404. That last one is the kind of thing I wanted the program for, because a broken source looks the same as a good one until somebody opens it.
