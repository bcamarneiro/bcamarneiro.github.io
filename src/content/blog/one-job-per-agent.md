---
title: One job per agent, enforced in code
description: Each of my agents can only do one kind of task, and the code refuses anything else, whatever the prompt says.
publishedAt: 2026-12-12
tags: [ai, agents, hermes]
updatedAt: 2027-01-02
draft: false
---

I run a small set of agents on a home server, and each one is only allowed to do one kind of task. That limit is in the code that runs them, so when an agent tries something that belongs to another one, the code refuses it, whatever the prompt says.

They run on Hermes Agent, an open-source runtime, on version 0.21.4. Each agent has its own profile folder, with an identity written as prose in a `SOUL.md` file, a memory that survives the end of a conversation and its own list of tools, and there is a board where agents pass work to each other. When I set it up in October I used the identity and the board and turned the rest off on purpose: the skills an agent writes for itself, the memory curator, the messaging gateway and the scheduler. Since then I have turned the gateway and the scheduler back on for some jobs.

I wrote down one rule for the design, which is that identity and limits go in code and meaning goes to the model. An agent can be talked into ignoring a sentence in its prompt, so I don't want a sentence to be the only thing stopping it.

Email is where I saw the difference. I had a regular expression guessing what an email wanted and it got it right 38% of the time, while the model got 11 out of 12. So now the model reads the email and decides where it goes, and the code decides what the agent can do about it. Only one agent may write tasks, for example, and if the one that drafts replies tried to create a task, the code would refuse. The drafting agent can write a draft, but it never sends it.

```mermaid
xychart-beta
    accTitle: Guessing what an email wants: share of correct answers
    x-axis ["Regular expression", "Model"]
    y-axis "Correct (%)" 0 --> 100
    bar [38, 92]
```

Agents never call each other directly. When one needs another, it opens a card on the board and the dispatcher starts the agent that owns it. This costs some speed, but I get a record of who did what, and one agent can't pull another into its own reasoning. On the busiest day in October the board recorded 1413 runs, and I could only see where the work went because of that record.

Some steps don't need a model at all. In the mail pipeline, a triage job reads the incoming messages and says who each one is for, and then a second job with no model collects the answers, counts which agents are missing and opens one card per email. An agent only looks at the email after that, when there is something to judge.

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

There are two things I still have to watch. The model provider has a daily limit tied to the key and it needs a balance, so when the balance runs out the provider answers with an error and the pipeline stops opening cards. I have fallbacks for the models, and the last one is a local model.

The other one is the copy of the repository that the agents read on the server. It is a snapshot and it only moves when someone pushes, and when I checked in October it was 189 commits behind the one on my own computer. An agent working from an old snapshot would fail quietly, so I want to see how old the copy is before I trust a result that came from it.
