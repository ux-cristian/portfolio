---
order: 2
title: Maquilando, a coffee plant's operation on a phone
category: Product design · Web app
description: A role-based app that lets a coffee processing plant track every batch, from intake to roasting, with as little text as possible. Currently in validation with the client.
cover: ./maquilando_cover.webp
client: Coffee processing plant
date: 2026 · in progress
status: In validation with the client
context: "A **toll coffee processing plant** receives coffee every day from growers and small brands, then **hulls, roasts, grinds and packs** it the way each client asks. Every intake carries a lot of data: the coffee's form, variety, moisture, roast level, grind and packaging, sometimes with several combinations in a single batch."
challenge: "Bring that operation into a **web app used mostly on a phone**, where each stage (intake, hulling, roasting, grinding and packing) is recorded by **a different person** and **roles rotate**: whoever roasts today may run the huller tomorrow. All of it without turning the system into a stack of forms."
role: "As **UX Designer**, I reviewed the app's experience, defined how the flow is split by role and proposed interfaces with **as little text as possible** so they can be used standing up, on the plant floor."
solution: "A **role-based, stage-by-stage app**: each batch gets an **automatic number** with the date and a sequence, moves from stage to stage, and the system does the math for the operator, such as the **estimated pounds** the client will receive based on the coffee's form and the **number of roasting batches** based on the machine's capacity."
process:
  - title: Understanding the operation
    media:
      type: image
      src: ./maquilando_1.webp
    description: "We started with what the plant receives every day and what it hands back to the client. That let us split the product into phases: the **first** records each batch's intake and generates the ticket for the client and the plant; the **second** covers hulling and roasting."
  - title: A role-based app with little text
    media:
      type: image
      src: ./maquilando_2.webp
    description: |-
      Since each stage is done by someone different, each role sees only what its task needs. To make the app clear at a glance:

      - **Pick instead of type:** varieties, roast, grind and packaging are chosen from lists, and new varieties can be added during the day.
      - **Totals always visible** while an intake is being recorded.
      - **Defaults** wherever the plant always decides the same thing, like sending surplus to grinding.
  - title: Let the system do the math
    media:
      type: image
      src: ./maquilando_3.webp
    description: |-
      Several decisions that rely on the operator today are handled by the app:

      - The **estimated processed pounds**, which subtracts hulling and roasting losses based on the coffee's form.
      - The **number of roasting batches** when the coffee exceeds the machine's capacity, split into equal parts.
      - **Traceability** for every batch: who recorded each step, plus date and time. A finished step **can't be rolled back**.
  - title: Validation with the client
    media:
      type: image
      src: ./maquilando_4.webp
    description: |-
      We're currently reviewing the proposal with the plant. Those sessions have already produced changes and open questions:

      - Make clear on the client's signature that the weight to be delivered is **an estimate**.
      - **Share the ticket** instead of printing it when the client isn't there to sign.
      - Decide what happens when **copying settings** from one coffee to another, with packaging of different weights, and when a client gets **priority**.
nextSteps:
  - "**Development** of the first version with the changes from validation."
  - "**Testing with plant users**: the intake, hulling and roasting staff using the app in their daily work."
  - "**Iterations** based on those tests, followed by inventory and billing, with one invoice per batch."
learnings:
  - When each stage is done by a different person, **designing by role** simplifies more than designing by screen.
  - "**Open questions are part of the deliverable.** Bringing them to validation keeps us from building on assumptions."
---
