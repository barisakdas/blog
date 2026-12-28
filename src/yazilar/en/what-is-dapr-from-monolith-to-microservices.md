---
baslik: "What Is DAPR? Its Role in Moving from Monolith to Microservices"
tarih: 2025-06-06
ozet: "Moving from the huge, single-piece systems we call a “monolith” to smaller, independent structures like “microservices” is not only an architectural change."
konu: mimari
ceviri: dapr-nedir-monolithten-microservicee-gecisteki-rolu
---

In the software world, moving from the huge, single-piece systems we call a "monolith" to smaller but independent structures like "microservices" is not only an architectural change. It changes the way work gets done; it is a brand new order that gives teams more freedom. Of course, this new order brings some troubles with it. Communication between services, data consistency, logging, timeout settings... the picture changes quickly. Luckily, we have a rescuer who steps in at this point: **DAPR (Distributed Application Runtime)**.

DAPR is a helper that shoulders many of the infrastructure burdens we run into when developing microservice applications. The nice part is that it does this without making things too complicated and without tiring the developer. It does not write the code for you, of course, but it saves you from drowning in details. The pitch is clear, the ball is yours.

![](../gorsel/dapr-nedir-monolithten-microservicee-gecisteki-rolu/1.webp)

## What do we run into when moving from monolith to microservices?

At first everything starts out very nicely. You say "let's split this big application and make each part a separate service". But when it comes to practice, things get tangled. Questions start coming one after another: how the services will find each other, communication protocols, secure connections, what happens if a service goes down.

For example, let's say a user places an order. This operation is actually a chain: order service, stock service, payment service, shipping service... Each of these services is independent, but at the same time they have to talk to each other. What if one of them crashes? Or what if there is a delay on the network? For situations like these you need to set up things such as retry mechanisms, timeout management and event-based messaging. On top of that, doing this separately in every service turns into real torment.

## Communication between microservices

This is exactly where DAPR comes on stage. You can think of it as something that runs next to you and helps you in the background. It is an intermediary that talks to you over HTTP or gRPC, while it has the deep conversations with the other services itself.

If you ask what DAPR does:

- It helps services find each other. It has its own service discovery system.
- It makes event-based communication easier with its Pub/Sub system. It lets services be aware of one another.
- It takes on the state management work, integrates with systems like Redis and simplifies state management for you.
- It does not tire you with matters such as retry, timeout and circuit breaker; all of them are configurable and independent of the code.
- It runs the telemetry and logging work automatically, you just observe.

And the nice thing is this: it is language independent. Write in .NET, Python or Go, as you like. DAPR stands at an equal distance from all of them. This makes it easier to manage diversity within a team.

## How does the flow between services get easier?

Let's think of a scenario like this: the user enters the site, puts a few products in the basket and comes to the payment screen. The moment they place the order, operations are triggered one after another in the system:

1. The order service steps in and processes the data.
2. A stock check is made to see whether the product really exists.
3. The payment operation is started and the payment is taken.
4. The shipping service is informed and the product sets off.

If a problem comes up at any step along the way, the whole process can be disrupted. This is where DAPR makes the difference. Thanks to the retry mechanism, operations can be tried again when there are temporary problems. With the circuit breaker system, services that keep failing can be isolated. With the pub/sub architecture, messages are kept in a queue and processed automatically when the service becomes available.

More importantly, the developer does not have to code each of these processes one by one. Because DAPR makes most of this infrastructure configurable from the outside.

## Not an ordinary library, but the common language of the microservice world

One of the most tiring sides of microservice development is that everyone draws their own path. One team builds its own service discovery, another integrates its own logging system, yet another sets up a different pub/sub infrastructure. After a while this makes the project unmanageable.

DAPR creates a common language here. Say one service needs to call another. Knowing the app id of the target service is enough. DAPR takes care of the route in between, the security and the retries for you. As for state management, DAPR talks to systems like Redis or Azure Cosmos DB on your behalf. All you need to do is define these systems.

So yes, DAPR is a tool. But we can also think of it as a building block that keeps order in the microservice world.

## Keeping everything in sight

When something goes wrong in a modern system, you want to look back. Questions like "When was this service called?", "Which service returned an error?" and "How is the performance?" are always on your mind. To find answers to them you usually need detailed logging systems.

DAPR automates this process. It traces every call, collects tracing information and integrates easily with systems such as Prometheus, Grafana and Application Insights. Now all you do is watch. It becomes possible to observe without writing anything extra in the code. You spend less effort on seeing the service traffic end to end and on tracing events.

## The way to simplify the microservice mess

Microservices really are a powerful architectural approach. But as they say, every power has its price, and the same goes here. They are complex to manage, laborious to maintain and hard to standardize. DAPR is a tool, both simple and powerful, developed to remove this complexity. If you want to focus on your work instead of wrestling with infrastructure code, and if you want to make it easier for different teams to use the same system, DAPR is just right for you.

In the next article we will take DAPR and go down into the depths of its architecture. We will try to explain the Sidecar architecture in particular, and how DAPR uses it, in the finest detail. And we will see together how this is done. Stay tuned!
