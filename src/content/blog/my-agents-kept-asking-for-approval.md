---
title: My AI agents save an undo and stop asking for approval
description: I replaced most of the approvals in my AI agents with a log of how to undo each action. This is how it works and what the numbers look like two months later.
publishedAt: 2027-02-09
tags: [ai, agents, automation]
draft: false
---

I have a group of AI agents that read my personal email and look after my to-do list. In the eight weeks after I changed how they work, they did about 1,400 things without asking me first, and each one was saved with a way to undo it.

Before that they asked me about almost everything. I had built them to take work away from me, but at the end of October I was still making most of the decisions by hand, so I looked at one week of what they had done. There were 492 jobs, and only about a quarter of them touched anything in my life. The rest was the system looking after itself: reviews, audits, agents preparing work for other agents.

The other thing we found was that almost every protection I had added ended in the same place, which was me. An agent that wanted to close an old task wrote a proposal and waited. Proposals came in groups of ten, and some of those groups never got an answer, because to approve ten changes I have to read ten changes. One agent had also turned emails into more than 100 new tasks for me.

## Undo instead of approve

The new rule is about what can be reversed. If an action can be undone, the agent does it, writes down how to undo it, and leaves a comment on the task saying what it did and why. It only asks me first when money goes out, when it's something legal, or when an email goes to someone else, because those don't have an undo.

```mermaid
flowchart LR
  accTitle: How an agent decides between acting and asking
  A["Agent wants<br/>to do something"] --> R{"Can it be<br/>undone?"}
  R -- yes --> S["Save the<br/>previous state"]
  S --> D["Do it and<br/>leave a comment"]
  R -- "money, legal,<br/>email to others" --> M["Ask me"]
```

For this to work the undo has to be saved by the code, at the moment it writes. For a to-do list it's easy. If you close a task, the undo is to reopen it. If you change a date or a priority, you keep the old one. If you merge two tasks, you keep the old description. Deleting is the one that needs more care, because you have to save the whole task before, to be able to create it again. All of that goes to a file with one line per action, and one command takes the id of a line and reverses it.

There was a second rule, about new tasks. An agent can only give me one if it needs me in person, like signing something or making a phone call. This is also in the code, so a task without one of those reasons is refused. And I switched off some of the agents, the ones that had nothing to show for that week.

## Two months later

I count a few things every week, and one of them is how many tasks the agents create for me.

```mermaid
xychart-beta
    accTitle: Tasks created by agents per week, from the week of the change to the week of Christmas
    x-axis ["26 Oct", "2 Nov", "9 Nov", "16 Nov", "23 Nov", "30 Nov", "7 Dec", "14 Dec", "21 Dec"]
    y-axis "Tasks created" 0 --> 60
    bar [51, 18, 43, 9, 19, 36, 19, 13, 6]
```

It goes down, but it's not a clean line, and in the week after Christmas it was already back at 44 on 2 January, before the week was over. The count includes tasks that I asked an agent to create, and it doesn't separate them, so I can't tell you how much of that is the old problem coming back.

I don't read the 1,400 actions one by one, and that was the point. What I can see is how often I reopen or change a task after an agent touched it. In December that was between 9 and 19 times a week. Before late November I wasn't measuring it properly, so I don't know if that is better or worse than it was.

The rules also get better with use. In November I got a task to go to an event, because an agent had read an invitation and "being there" was one of the accepted reasons. Now a task like that also has to point to something in my calendar, or to a sentence where I said I was going.
