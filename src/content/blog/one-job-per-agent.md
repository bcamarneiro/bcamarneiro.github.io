---
title: One job per agent, enforced in code
description: Why each of my agents does one kind of task, and why that limit lives in code instead of in the prompt.
publishedAt: 2026-12-12
tags: [ai, agents, hermes]
updatedAt: 2026-12-12
draft: false
---

I run a small set of agents on a home server. Each one has its own profile folder, with its own identity file, its own memory and its own list of tools. The rule I care about most is not in any prompt. It is in code: each agent can do one kind of thing, and the code refuses the rest.

The base is Hermes Agent, an open-source runtime for agents, on version 0.21.4. Hermes gives each agent an identity written as prose in a `SOUL.md` file, a memory that survives the end of a conversation, and a board where agents pass work to each other. When I set it up in October, I used the identity and the board and turned the rest off on purpose: the skills an agent writes for itself, the memory curator, the messaging gateway and Hermes' own scheduler. Since then I have turned the gateway and the scheduler back on for some jobs.

The reason is a rule I wrote down for the design: identity and limits go in code, and meaning goes to the model. A prompt is not a permission. If an agent can be talked into doing something, the limit was never a limit.

The clearest case is classification. In my notes I recorded that a regular expression guessing what an email wanted got it right 38% of the time, while the model got 11 out of 12. So the model reads the email and decides where it goes. The code decides what the agent is allowed to do with that opinion. Only one agent may write tasks, and if the drafting agent tried, the code would refuse. The drafting agent writes a draft and never sends it.

```mermaid
xychart-beta
    accTitle: Guessing what an email wants: share of correct answers
    x-axis ["Regular expression", "Model"]
    y-axis "Correct (%)" 0 --> 100
    bar [38, 92]
```

Agents never call each other directly. When one needs another, it opens a card on the board, and the dispatcher starts the agent that owns it. This costs some speed, but it keeps a record of who did what, and it stops one agent from pulling another into its own reasoning. The board is the only channel between them. On the busiest day in October the board recorded 1413 runs, and the record is what let me see where the work went.

Not every step needs a model. The mail pipeline is a good example. A triage job reads the incoming messages and says who each one is for. A second job, with no model at all, collects the answers, counts which agents are missing and opens one card per email. Only then does an agent look at the email. The agent only enters where there is judgement to make.

```mermaid
flowchart LR
    accTitle: The mail pipeline. Only the last step is an agent, and code decides what it may do.
    M([Incoming email]) --> T["Triage job<br/>model says who it is for"]
    T --> C["Collector<br/>no model, one card per email"]
    C --> B[(Board)]
    B --> D["Dispatcher<br/>starts the agent that owns the card"]
    D --> A["Agent<br/>one kind of task"]
    A --> G{"Allowed<br/>in code?"}
    G -- yes --> W([Does the task])
    G -- no --> R([Refused])
```

The design has a cost. The model provider runs on a daily limit tied to the key, and it needs a balance. When the balance runs out, the provider answers with an error and the pipeline that opens cards stops opening them. The chain of models has fallbacks, the last of them a local model.

There is also a maintenance cost. The copy of the repository the agents read on the server is a snapshot. In the October check it was 189 commits behind the one on my own computer, and it only moves when someone pushes. An agent working from an old snapshot would fail quietly, and that is the thing I want to see before I trust any result from it.

What I take from this is simple. Write down what each agent may do, and put that list in the code that runs the agent, not in its instructions. Let the model handle only the parts that need judgement, and let the agents talk through a board you can read later.
