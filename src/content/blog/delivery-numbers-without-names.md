---
title: Delivery numbers with no names in them
description: The numbers I find useful to see where work gets stuck, what I would ask when one of them gets worse, and four that I leave out.
publishedAt: 2027-03-09
tags: [leadership, teams, engineering]
draft: false
---

In September I wrote a one page note about delivery numbers, and part of it is a list of the ones that show where work gets stuck. The list is about the process, so there are no names in it.

I think that is what makes it useful. When pull requests wait two days for a first review, everyone in the room can talk about it and change something, and nobody has to defend themselves.

## Where the work waits

The first group is about time:

- the median time from start to merge
- how long a pull request waits for its first review
- the oldest item that is still open
- what is blocked by someone outside the team, and for how long

These are the ones I'd look at first, because waiting is easy to miss. Everybody is busy and the work is still not moving.

I saw this in a previous role, where feedback on a pull request could take days. I redesigned the review process to have two levels, and those long cycles went away.

The last one in the list, the outside blocks, is there for a different reason. The team usually can't fix those alone, so that number is for me to take to whoever can.

## How much is open at the same time

Then there is how many items were finished in the week, and how much work is in progress against the limit the team set.

I'd read these two together. If a lot is in progress and not much gets finished, the team is probably spread over too many things, and starting one more won't help. It's usually better to pick something that is almost done and finish it together.

## If we can trust what we ship

The third group is about quality: how often the pipeline passes, how many defects reached production, and how often we release.

A pipeline that starts to fail more often can mean that the tests are fragile, or that people are in a hurry. When the line starts to move, that's the moment to ask which one it is.

And there is one more that doesn't come from any tool. It's a single anonymous question about how people are feeling, asked regularly, and you only look at the trend. If everything else looks good and that one is going down, I'd want to know.

## From a number to a change

```mermaid
flowchart LR
  accTitle: What happens when one of the numbers gets worse
  N["A number<br/>gets worse"] --> Q["Ask what changed<br/>in the process"]
  Q --> T["The team picks<br/>one thing to try"]
  T --> W["Look at the trend<br/>some weeks later"]
  W --> N
```

I wouldn't react to one bad week. Somebody is on holiday, or there is one hard problem that takes everybody's time, and the line moves. What I look for is a trend, and then the question is always what changed in the way we work.

The number also never comes with the answer. If reviews are slow, maybe the pull requests are too big, or maybe they all arrive on the same day. The people doing the work normally know which one it is, so the best use I know for a number is to start that conversation.

## What I leave out

There are four that I don't think help anyone:

- Lines of code and commits, because they reward the bigger change.
- Hours, because they only tell you that someone was there.
- Story points per person, because the estimates start to grow.
- How fast tickets are closed, because the fastest way to close a ticket is to skip something.

A senior engineer who spends the week reviewing and helping others will have few commits, and that can be the most useful week anyone had. None of these four would show it.

They are also the easiest ones to get, and I think that is why they show up so often.
