---
title: Moving CI jobs from every push to on demand
description: How we cut about 40% of the weekly CI usage of a large e-commerce repository, and what I had to be careful with when measuring it.
publishedAt: 2027-01-05
tags: [ci, testing, engineering]
draft: false
---

This autumn I led the work to bring down the CI usage of a large e-commerce repository, where I'm the tech lead of the payments team. Weekly usage dropped by about 40%, and the wait for a pull request check is about half of what it was, for the same cost per check.

Before that, almost every push started the full set of jobs. A branch somebody was still working on used the same runners as a change that was ready to merge, and the heavy jobs ran every time, even if nobody was going to look at the result.

```mermaid
xychart-beta
    accTitle: Weekly CI usage and wait for a pull request check after the changes, where 100 is the starting point
    x-axis ["Before", "Weekly CI usage", "Wait for a PR check"]
    y-axis "Starting point = 100" 0 --> 100
    bar [100, 60, 50]
```

## What changed

The main change was moving the heavy jobs out of the push. They still exist and they still run the same way, but now someone has to ask for them. A push gets the light checks.

If you want to try the same thing, I'd go through the jobs one by one and ask who reads the result of each one on a normal push. If a job is heavy and the answer is "nobody, until the PR is ready", it can probably wait until someone asks for it.

Then there were three smaller changes. The steps share a cache, so they don't all start from zero. The unit tests are split across workers. And the pipeline fails fast, so when something is broken it stops there and doesn't spend the rest of its minutes on a build that is already red.

```mermaid
flowchart LR
  accTitle: What a push starts now, and what waits until someone asks
  P["Push"] --> L["Light checks<br/>shared cache"]
  P --> U["Unit tests<br/>split across workers"]
  L --> F{"Something<br/>broken?"}
  U --> F
  F -- yes --> S["Stop there"]
  F -- no --> G["Green check"]
  R["Someone asks"] --> H["Heavy jobs"]
```

The two kinds of change do different things. Running fewer jobs is what brings the usage down. Splitting the tests mostly changes how long you wait, because the same work is done by more workers at the same time. I'd keep those two numbers apart from the beginning, because it's easy to make the checks faster and think you also made them cheaper.

## Measuring it

I compared each week with the last week before the first change, and I only counted a change after it was merged. That sounds obvious, but there is always a branch with a nice improvement that isn't merged yet, and it's tempting to count it.

The line also went back up in the middle. One week the usage jumped again, because the end-to-end tests had started to run for real and there were more pull requests than usual. It came down again later, but if I had only looked at the first good week I wouldn't have known that it could go back up.

Some of the weekly values were estimates, so I only say "about 40%".

## When nobody asks for the job

A job that only runs when someone asks has a problem: if nobody asks, nothing goes red. You get a pull request that looks fine because the job that would complain never started.

I saw a version of this in December in a small repository of my own. The workflow starts with this:

```yaml
on:
  pull_request:
    paths:
      - 'chapters/**'
      - 'scripts/**'
      - 'site/**'
      - 'tests/**'
```

The real list has a few more entries, but almost nothing from `docs/`, and I opened a pull request that only changed one file in there. After a few minutes there were still no checks on the page. Nothing was broken. The filter was doing what it was told to do, but from the outside I couldn't tell the difference between "everything passed" and "nothing ran". The tests had to be run by hand on that branch before the merge.

For one file in `docs/` that's fine. In a repository with a lot of people I think it's worth having a reminder of which jobs didn't run, maybe a line in the pull request itself. That's what I would add next.
