---
baslik: "Agentic UI: Managing User Interfaces with AI"
tarih: 2026-12-27
ozet: "How can AI interact with an application's screens and business operations while the existing software architecture stays in place?"
konu: yapay-zeka
taslak: true
ceviri: agentic-ui-yapay-zeka-ile-kullanici-arayuzlerinin-yonetimi
---

How can we let AI interact with an application's screens and business operations while keeping the existing software architecture?

![](../gorsel/agentic-ui-yapay-zeka-ile-kullanici-arayuzlerinin-yonetimi/1.webp)

Let's think about a company's order management application. Sales, stock, delivery and return processes are reached through separate screens. Every user has a different job and different access rights.

One of the users wants to review the orders cancelled in the last 24 hours. They find the orders menu, go to the list screen and apply the filters for cancelled status and cancellation date.

As software developers, we have already built the APIs, filtering mechanisms, screens and authorization checks this operation needs.

What if, instead of doing all of this, the user simply said this sentence to the application?

> *Show me the orders cancelled in the last 24 hours.*

What would change if the application opened the right screen, applied the filters and showed the results?

I have been working on this approach in my own projects for a while. I started building a structure that lets the AI I integrate into existing applications interact with user interfaces, manage screens and use the functions the application already has.

What interested me most in this work was being able to create a different user experience while largely preserving the existing software architecture.

In this article I will cover the Agentic UI approach, the software architecture behind it, and how we can turn an existing application into this structure.

## The limits of traditional user interfaces

When we start using an application for the first time, we usually have to learn how it works.

Over time we learn which operation sits under which menu, how a record is created, which filters are available and which steps we need to follow to complete a task.

In enterprise applications in particular, this learning process can get longer as the business domain gets more complex. A task that takes a few seconds for someone who has used the same application for years may require a new user to read documentation or ask someone else for help.

We cannot say this always comes from bad interface design. A well-designed application may also be serving a complex business domain.

The point here is that the user has to translate the task they want to do into the interaction methods the application offers.

The user wants to see some data. The application expects them to choose a menu, set filter values and run a query.

The ability of large language models (LLMs) to interpret natural language gives us a chance to change part of this relationship.

The user can express the task they want to do in natural language. The AI can interpret this request and identify an operation that exists in the application.

And we do not have to give up the existing interfaces for this.

After opening a list through natural language, the user can change the filters manually, inspect the records or move to another screen. The AI can step in on the same application wherever it is needed.

## Is a chatbot inside the application enough?

When integrating AI into an existing application, one of the first solutions that comes to mind is building a chat panel.

Let's assume our order management application has such a panel.

When the user wants to see the orders cancelled in the last 24 hours, the assistant can run a query through the backend and show the results as a table inside the chat.

This approach works. But if the application already has a screen we built for listing orders, a design problem appears.

If we also want the list inside the chat to support paging, sorting, viewing details and selecting records, we may start building the capabilities of our existing application for a second time.

As an alternative, we can give the AI the ability to open the existing order list screen and update its filters.

In this case the AI does not need to take all the order records into its own context. The existing list screen loads its data through the relevant API, as it always does.

The user sees the results on the application's own screen instead of a second interface created in the chat window.

We can treat this form of interaction as Agentic UI.

## What is Agentic UI?

Agentic UI is an approach in which AI agents can interact with an application's user interface and direct the application's behaviour through defined capabilities.

![](../gorsel/agentic-ui-yapay-zeka-ile-kullanici-arayuzlerinin-yonetimi/2.webp)

Depending on the user's request, an agent can move between existing screens, apply filters, prepare forms or start business operations the application supports.

The chat panel is one of the channels where this interaction happens. The same operation can also be started by a voice command, a request made through a document or another point of interaction in the application.

Let's compare three interface approaches using the same example.

| Approach | User experience |
| --- | --- |
| Traditional UI | The user opens the orders screen and applies the cancelled status and cancellation date filters. |
| Conversational UI | The assistant explains how to view the orders cancelled in the last 24 hours, or shows the results inside the chat. |
| Agentic UI | The assistant has the existing orders screen opened and the same filters applied. |

Here I will focus on using the capabilities the application already has.

Because making an application manageable by AI should not require rebuilding that application from scratch.

The routing, state management, validation, authorization and business logic mechanisms we have been using for a long time can remain part of this architecture.

## How does the Agentic UI architecture work?

![](../gorsel/agentic-ui-yapay-zeka-ile-kullanici-arayuzlerinin-yonetimi/3.webp)

We need to turn the natural language request coming from the user into an operation that can be carried out in the application.

We can look at this transformation in three stages:

- Interpreting the user's intent.
- Creating the application action that matches the intent.
- Carrying out the action with the application's existing mechanisms.

When we draw a more detailed architecture, we get the following structure.

```
                    User
                     |
                     v
          Natural language request
                     |
                     v
              Frontend / Chat
                     |
                     v
          Agent Orchestration Layer
                     |
                     v
              Tool Selection
                     |
                     v
              Structured Action
                     |
                     v
           UI Action Dispatcher
                     |
                     v
               Action Handler
                     |
                     v
        Existing application screen
                     |
                     v
                Existing API
```

The user's request is passed to the AI layer. The agent interprets what the user wants to do and picks the right one among the tools available to it.

The selected tool creates an action that can be carried out in the application.

The frontend receives this action, validates it and performs the operation.

In this flow the LLM does not need to know the React components, HTML elements, database tables or the application's internal state management implementation.

What it needs to know is which capabilities the application has and which parameters they can be used with.

## Technology independence of the architecture

Agentic UI is not limited to a particular backend programming language, frontend library or AI framework.

On the backend you can use .NET, Python, Java, Go or Node.js. The AI layer can be built with Semantic Kernel, LangGraph, Microsoft Agent Framework, OpenAI Agents SDK or directly with the LLM's function calling mechanism.

Similarly, on the frontend you can choose React, Angular, Vue or other user interface technologies.

There are architectural components that we want to stay the same in every technology ecosystem.

| Component | Responsibility |
| --- | --- |
| Agent Orchestration | Interpreting the user's intent and selecting the right tools. |
| Capability Registry | Defining the capabilities the application supports. |
| Action Contract | Forming the action contract between the agent and the application. |
| Action Dispatcher | Receiving actions and routing them to the right implementation. |
| Action Handler | Performing the relevant function of the application. |
| Application Context | Telling the agent the current state of the application. |
| Execution Feedback | Reporting the result of the action to the agent and the user. |

These components do not all have to be built as separate services or libraries at the start. In a small application a few classes and functions may be enough.

As the architecture grows, separating responsibilities and communicating through shared contracts becomes more important.

In my view, the contract between the agent and the application should be at the centre of this structure, rather than the AI framework.

That way, when we change the LLM, the agent framework or the frontend technology in the future, we do not have to redefine all the capabilities of the application.

## Describing application capabilities to the AI

Let's take an order management screen.

The operations this screen supports may include listing, filtering, viewing details and updating.

Normally these capabilities are offered to the user through menus, buttons, forms and other interface components.

We can offer some of the same capabilities to the AI as structured tools.

For example, the following tool can be defined to open the order list screen.

```
{
  "name": "open_order_list",
  "description": "Open the order list with optional filters.",
  "parameters": {
    "type": "object",
    "properties": {
      "status": {
        "type": "string",
        "enum": ["pending", "confirmed", "shipped", "delivered", "cancelled"]
      },
      "cancelledWithinHours": {
        "type": "integer",
        "minimum": 1,
        "maximum": 168,
        "description": "Filter by cancellation time, not order creation time."
      },
      "orderCode": {
        "type": "string"
      }
    },
    "additionalProperties": false
  }
}
```

The LLM now knows that there is a tool it can use to open the order list screen, and which filters this tool accepts.

When the user says "Show me the orders cancelled in the last 24 hours", the tool call the model can produce looks like this:

```
{
  "name": "open_order_list",
  "arguments": {
    "status": "cancelled",
    "cancelledWithinHours": 24
  }
}
```

Here we did not send the frontend source code to the LLM. We did not explain the application's routing structure or teach it how to run JavaScript.

We only defined a capability it can use. In this example the cancellation time and the creation time of an order are different fields. The 24-hour filter is calculated backwards from the time of the query; the date range and time zone are determined by the application's existing API and filter rules. The enum values and the 168-hour upper limit belong to the example contract.

We can apply this approach to other screens as well.

```
open_order_list
open_order_detail
update_order_filters
prepare_order_discount
```

As the application grows, defining a separate tool for every screen becomes a design decision that has to be weighed in terms of the number of tools and the maintenance cost.

Some capabilities can be defined per screen, others through a shared contract. The deciding factors here should be the accuracy of tool selection, whether the parameters can be validated, and the authorization needs.

## Query, Command and UI Tools

When building Agentic UI, I find it useful to separate the responsibilities of the tools.

Applications that follow the CQRS approach may already have a Query and Command separation. Next to it we can add a third category that interacts with the user interface.

## Query Tools

These are used for querying and analysing data.

For example:

- How many pending orders are there?
- What is the status of an order?
- How many orders were cancelled in the last 24 hours?

These operations run through backend services, and the result is presented to the model or the user.

## UI Tools

These are operations that direct the application's user interface.

For example:

- Opening the order list screen.
- Applying the cancelled filter.
- Going to the detail screen of an order.
- Filling in form fields.

UI tools do not have to complete a business operation or change records in the database.

## Command Tools

These are operations that change the state of the system within the application's business rules.

Creating an order, applying a discount or cancelling an order belongs to this group.

These tools should use the existing backend services and authorization mechanisms.

The same user request may require more than one tool category to work together.

> *Open the details of order ORD-1042.*

The agent can first validate the order code and find the record with an authorized query, then have the detail screen opened with a UI Tool. If more than one record matches, the user is asked to choose.

If the user only wants to see cancelled orders, using a UI Tool directly may be enough, instead of passing all the records through the LLM.

This separation keeps the AI layer from taking on existing application responsibilities unnecessarily.

## Creating actions on the backend

The TypeScript-like examples in this section are simplified to explain the architectural contract. Framework integration, tool registration, validation and error handling have to be completed in a working reference project.

The job of the AI layer on the backend is to make the defined tools available to the LLM and to manage tool calls.

In our example, after the LLM selects the open_order_list tool, the corresponding function is run.

The conceptual implementation of this function could look something like this in any programming language.

```
function openOrderList(filters) {
    return {
        type: "orders.list.open",
        payload: filters
    };
}
```

In a real implementation the parameters, the user's current permissions and the allowed actions must be validated.

When the function runs, nothing has changed on the frontend yet.

We have only created a UI action that the frontend can process. The orchestrator can add the action's identifier and the contract version; the LLM does not need to generate them.

Depending on the AI framework we use, we can collect this action in an execution context, publish it as an agent event or return it directly as a structured response.

The important point here is that the generated actions are kept separate from the AI's text response.

Instead of parsing the answer the AI writes to the user and trying to derive a frontend operation from the phrases in it, we should use an explicit action contract.

Otherwise even a small change in the format of the model's answer can break the application's behaviour.

## A shared contract between backend and frontend

The action created by the backend has to be understood correctly by the frontend.

For this we can define a UI Action Contract.

```
{
  "id": "action-001",
  "version": 1,
  "type": "orders.list.open",
  "payload": {
    "status": "cancelled",
    "cancelledWithinHours": 24
  }
}
```

This contract answers a few questions:

- Which action will be performed?
- Which parameters will the operation run with?
- Which version of the contract is being used?
- Which operation will the result of the action be associated with?

For example, in our first implementation, our existing chat endpoint can return the following response.

```
{
  "message": "Opening the list of orders cancelled in the last 24 hours.",
  "actions": [
    {
      "id": "action-001",
      "version": 1,
      "type": "orders.list.open",
      "payload": {
        "status": "cancelled",
        "cancelledWithinHours": 24
      }
    }
  ]
}
```

The frontend shows the text message in the chat area. It passes the actions collection to the relevant execution mechanism.

In this structure we can use ordinary HTTP request-response communication.

The action sent by the backend is semantically a UI command. It tells the frontend to perform a specific operation.

The result the frontend sends after the operation is completed can be treated as an event.

In advanced scenarios it is also possible to deliver actions over event-based communication without waiting for the AI response to finish.

We need to separate two different responsibilities here:

Technologies such as HTTPS, SSE and WebSocket determine how the communication takes place.

The UI Action Contract defines what the delivered message means for the application.

Not having to reimplement the frontend actions when we change the communication method makes it easier to extend the system later.

## The Action Dispatcher Pattern on the frontend

When the action created by the backend reaches the frontend, we need a mechanism to carry it out.

Here we can use the structure I call the Action Dispatcher.

It takes on a responsibility similar to the Mediator or Command Dispatcher approaches that backend developers are familiar with.

There are three basic components:

- Action Registry: Defines the actions the application supports and their handlers.
- Action Dispatcher: Validates the incoming action and routes it to the right handler.
- Action Handler: Performs the actual frontend operation.

```
UI Action
                    |
             Action Dispatcher
                    |
              Action Registry
                    |
      +-------------+-------------+
      |             |             |
 Order Handler User Handler Product Handler
      |
 Router / Filter State
      |
 Order List Screen
```

Our example TypeScript contract could be as follows.

```
interface UiAction {
    id: string;
    version: number;
    type: string;
    payload: unknown;
    expectedContextVersion?: number;
}
```

We can define the actions supported by the frontend in a registry.

```
const registry = new Map([
    ["orders.list.open", openOrderListHandler],
    ["orders.detail.open", openOrderDetailHandler],
    ["orders.filters.update", updateOrderFiltersHandler]
]);
```

The dispatcher finds the counterpart of the incoming action.

```
async function dispatch(action: UiAction) {
    const handler = registry.get(action.type);
    if (!handler) {
        throw new Error("Unsupported action");
    }

    validateAction(action);
    validateContext(action);

    return await handler(action.payload);
}
```

Since TypeScript types alone do not validate JSON data coming from outside, the validateAction function has to contain a real runtime validation mechanism.

The action's type, contract version and parameter schema must be checked. If an expected UI context version is given, validateContext checks that it matches the current version. If the user cannot access the relevant screen, the handler must not be run.

The handler that opens the order list screen can use the existing routing mechanism.

```
async function openOrderListHandler(filters) {
    const params = new URLSearchParams();

    if (filters.status !== undefined) {
        params.set("status", filters.status);
    }
    if (filters.cancelledWithinHours !== undefined) {
        params.set(
            "cancelledWithinHours",
            String(filters.cancelledWithinHours)
        );
    }
    if (filters.orderCode !== undefined) {
        params.set("orderCode", filters.orderCode);
    }

    await navigateTo(`/orders?${params.toString()}`);
}
```

In this example I assumed that the filters are managed through the URL and validated before the handler is called. If the existing application uses a different state management approach, the handler can call that mechanism.

Once the screen is open, the existing list component reads the filter and loads its data through its own API.

The chat component does not need to know how the order list screen works.

```
const response = await aiService.chat(message);
showMessage(response.message);
for (const action of response.actions) {
    await dispatcher.dispatch(action);
}
```

When a new screen is added to the application tomorrow, we can define the relevant action and handler instead of writing new conditions into the chat component.

The dispatcher keeps its general structure.

## Application Context: the AI should know where the user is

In our first scenario the user had stated clearly which screen they wanted to see.

Now let's assume that the orders cancelled in the last 24 hours are listed.

The user makes the following request:

> *Show only the ones created today.*

This sentence does not state which application screen or entity it is about.

The user is speaking while looking at the current screen. As long as the AI does not know the context it is in, it may not interpret the request correctly.

The frontend can report the current state of the application to the AI layer.

```
{
  "message": "Show only the ones created today.",
  "context": {
    "screenId": "orders.list",
    "filters": {
      "status": "cancelled",
      "cancelledWithinHours": 24
    },
    "selectedEntity": null,
    "version": 12
  }
}
```

Using this information, the AI can create a new action that preserves the current filters.

```
{
  "id": "action-002",
  "version": 1,
  "type": "orders.filters.update",
  "expectedContextVersion": 12,
  "payload": {
    "createdOn": "today"
  }
}
```

Here we assume that the orders.filters.update action updates by merging with the existing filters. This way the cancelled status and the 24-hour filter are kept, and the condition of having been created today is added to them. createdOn is interpreted according to the business time zone set by the application. This action must also have its own tool schema, runtime validation and frontend handler.

The context does not have to be limited to screen information. The selected record, the open tab, the state of a modal or unsaved changes in a form can also be added to this structure when needed.

However, sending the frontend's entire state or the DOM content to the LLM would not be a good default.

Sharing the minimum data needed to understand the operation is healthier, both for protecting sensitive information and for managing the context size.

Another issue is how current the context is.

The user may move to another screen while the AI operation is in progress. An action created in the meantime may now be working against the context of the old screen.

Thanks to context versions, the frontend can check which application state the action was produced for and reject an outdated action when necessary.

## Carrying out actions and verifying the results

When the backend creates an action, the operation in the application is not yet complete.

For example, the redirect to the order list screen may succeed while the API that loads the list data returns an error.

The user may not be able to access the screen, or the state of the application may change during the operation.

For this reason, creating an action and carrying it out successfully are two different stages.

The frontend can produce an execution result similar to the following.

```
{
  "actionId": "action-001",
  "status": "succeeded",
  "result": {
    "screenId": "orders.list",
    "filters": {
      "status": "cancelled",
      "cancelledWithinHours": 24
    },
    "dataLoaded": true
  }
}
```

This result should only be created after it has been verified that the screen was opened, the filters were applied and the data was loaded successfully.

A failed action can return a controlled error result.

```
{
  "actionId": "action-001",
  "status": "failed",
  "error": {
    "code": "FORBIDDEN_SCREEN"
  }
}
```

At first we can manage these results within the frontend.

If the agent has to make new decisions based on the operation it performed, we can send the execution result back to the backend.

This lets us build a more complex flow.

```
Agent -> Frontend: Open the order details.
Frontend -> Agent: Screen ready.
Agent -> Frontend: Open the discount editing area.
Frontend -> Agent: Discount area ready.
Agent -> Frontend: Prepare the additional 200 TL discount in the form.
Frontend -> Agent: Form ready.
```

Thanks to this two-way communication, the agent can determine the next step according to the actual state of the frontend.

With actions that depend on each other in particular, the order of operations, timeouts, cancellation and repeated actions have to be managed.

Situations such as trying to fill in the form fields of a detail screen before that screen has loaded must be handled by the application in a controlled way.

## Should the AI only manage screens?

So far we have focused on listing, filtering and screen navigation.

What happens when the user wants to add a discount to an order?

This question is about whether the Agentic UI architecture should be extended to business operations.

Let's take three different user requests on the same record in the order management application.

> *I'm going to add a discount to order ORD-1042.*

> *Prepare the form to apply an additional discount of 200 TL to order ORD-1042.*

> *Apply an additional discount of 200 TL to order ORD-1042.*

Although these requests look quite close to each other, they do not express the same operation.

In the first request, the user can be taken to the discount editing screen of the order.

In the second, the existing form can be opened and the additional discount of 200 TL filled in. The user reviews the prepared changes and uses the existing save mechanism.

The third request contains a real business operation that changes the state of the system.

Architecturally, we can evaluate these differences as three levels of autonomy.

| Level | Behaviour |
| --- | --- |
| Navigation | The AI opens the relevant screen. |
| Assisted Execution | The AI prepares the form, the user completes the operation. |
| Human-Approved Execution | The AI prepares the operation, and the backend operation is carried out after the user approves it. |

Which levels to use should be decided according to the application's risk profile and business processes.

Not every operation has to have the same level of autonomy.

Applying a filter does not carry the same risk as changing the amount payable on an order.

To carry out the actual discount operation, I would not choose to have the AI press the save button on the frontend programmatically.

Using the existing backend command mechanism is a more controlled approach.

The frontend can be used to prepare the operation, show the changes to the user and get their approval. Business rules and authorization checks continue to be applied on the backend.

## Human-in-the-Loop and security boundaries

When we define new tools for an AI agent, we also widen the scope of the operations that agent can perform.

In enterprise applications in particular, this scope has to be controlled.

In the example of adding a discount to an order, the backend can create a pending command instead of performing the operation directly.

```
{
  "id": "command-001",
  "status": "pending_approval",
  "type": "orders.discount.apply",
  "payload": {
    "orderId": "order-001",
    "amountMinor": 20000,
    "currency": "TRY"
  }
}
```

In this example order-001 is the internal identifier of order ORD-1042. amountMinor expresses the smallest unit of the currency: 20,000 kuruş is 200 TL. The frontend shows the user the order code, the additional discount of 200 TL and the new total calculated by the backend.

When the user explicitly approves, the command is run from the pending operation on the backend.

```
POST /api/agent/commands/command-001/confirm
```

The approval mechanism must not consist only of a button on the frontend.

The backend must tie the pending command to the user, the session, the operation's parameters and a specific validity period.

After approval, the user's permissions, the current state of the order, the discount limits that apply, the currency and the total must be validated again. If the approved change is no longer valid, the operation must be stopped and presented to the user for approval again with up-to-date information. Reuse of the same approval must be prevented, and concurrent or repeated requests must be handled safely.

A message generated by the LLM must not be accepted as user approval.

In this architecture we should treat the actions the AI suggests like any other external input.

Invalid parameters, unauthorized operations or operations that someone tries to trigger through prompt injection must not be able to cross the application's normal security boundaries.

Permission checks on the frontend are useful for the user experience. The actual authorization decisions must be made by the backend.

## Probabilistic decisions, controlled application behaviour

One of the main engineering problems we face when building Agentic UI is bringing together the probabilistic behaviour of LLMs and the reliability we expect from enterprise applications.

The same user request can turn into different tool calls at different times. The model may misinterpret a request or produce invalid parameters.

At the same time, we do not want to leave the application's behaviour entirely under the model's control.

For this reason we limit the model's decision space to defined capabilities.

The AI interprets the user's request and selects an action. The action is implemented by code that is under our control.

For example, which route the orders.list.open action opens, which filters it accepts and which security checks it passes through are determined by the frontend application.

We do not allow the model to change this implementation at runtime.

This approach does not completely prevent the model from making wrong decisions. But it reduces the likelihood of a wrong decision having uncontrolled consequences in the application.

Evaluating AI decisions and verifying application behaviour also create different testing needs.

We can verify with classic unit tests that a dispatcher rejects an invalid action.

Whether the model produces the right filtering action from the request "Show only the ones created today" has to be examined with evaluation datasets and agent evaluation tests.

In production we can also observe values such as the completion rate of actions, user corrections, errors, processing times and token consumption.

The AI having selected an operation and the application having carried it out successfully must be measured separately.

## AG-UI, MCP and WebMCP

When researching this architecture, we come across protocols that are related to each other but meet different needs.

![](../gorsel/agentic-ui-yapay-zeka-ile-kullanici-arayuzlerinin-yonetimi/4.webp)

It would not be right to use the concept of Agentic UI as a synonym for any one of these protocols.

## MCP: Model Context Protocol

MCP is a protocol used by AI applications to access external tools, data sources and systems.

For example, if our agent needs to query customer information, access organizational data or use a tool supported by another service, MCP can be considered.

We can also build a similar integration with our existing backend tools. What MCP contributes is carrying out this interaction over a common protocol.

## AG-UI: Agent–User Interaction Protocol

In our Agentic UI architecture we needed a communication contract between the AI agent and the frontend.

AG-UI is an event-based protocol that focuses on this need.

It offers a common communication model for matters such as the agent's running state, tool calls, streaming responses and state synchronization.

The UI Action Contract we build ourselves may be enough for simple use cases.

When the interaction between the agent and the frontend becomes more complex, when operations have to be tracked in both directions, or when common communication with different AI infrastructures is needed, AG-UI can become a more meaningful option.

## WebMCP: Web Model Context Protocol

WebMCP is an emerging web standard proposal for web applications to offer their own functions as structured tools to AI agents running in the browser.

For example, our application can expose its order listing, form preparation or screen navigation operations to suitable browser agents through WebMCP.

The need here may be different from that of the application's own AI assistant.

If the chat panel in our own application communicates directly with our backend AI layer, we do not have to use WebMCP.

When we want browser-based agents to be able to use the supported capabilities of our application in the future, we can offer the same action handlers through a WebMCP adapter.

```
                In-app AI Agent
                 |           |
                MCP       AG-UI / HTTP
                 |           |
          Backend Tools   Frontend
                             |
                      Action Registry
                             |
                      Action Handlers
                             |
                        WebMCP Adapter
                             |
                       Browser Agent
```

These protocols have different roles in the architecture.

Rather than creating an application implementation that depends directly on newly emerging standards, I prefer to define the application's capabilities independently.

That way the protocol that is needed can be used later through an adapter.

## How can existing applications be moved to the Agentic UI architecture?

When moving an application to this architecture, we do not have to open all screens and business operations to AI at the same time.

My suggestion is to keep the existing application and start with a small use case.

**Step one: Identify the application's capabilities.**

Examine the existing screens and the supported operations. Determine which of them can be managed programmatically, which filters exist and which permissions the operations require.

**Step two: Choose a pilot scenario.**

Opening and filtering a list screen through natural language can be a good start. This scenario lets you validate the basic components of the architecture without changing backend data.

**Step three: Create the tool definitions.**

Describe to the AI layer which parameters the screen can be used with. If you already have an AI framework, consider its tool calling mechanism.

**Step four: Design the UI Action Contract.**

Create the action types, parameter schemas, version information and execution result contract to be shared between the backend and the frontend.

**Step five: Build the frontend dispatcher.**

Create a common execution point that validates incoming actions and routes them to the application's existing mechanisms.

**Step six: Add the Application Context.**

Make it possible for the AI to understand the user's current screen, filters and the necessary state information.

**Step seven: Create execution feedback.**

Track whether an action was carried out correctly. Where necessary, report the result back to the agent layer.

**Step eight: Add controlled business operations.**

Build capabilities such as form preparation, user approval and backend command execution together with their security boundaries.

If you then see the same approach repeating in different applications, you can gather components such as the registry, dispatcher, action contract and context management under a shared framework.

Application-specific capabilities remain the responsibility of the relevant modules.

This way you do not have to rebuild the whole infrastructure to bring Agentic UI features to a new application.

## Areas where Agentic UI can develop

Making existing screens usable by AI can be a starting point for building more extensive application features.

For example, today we may be defining the same capabilities separately on the backend and the frontend.

In the future we can reduce the integration cost by generating tool schemas from shared capability contracts or by discovering existing application capabilities dynamically.

Another area of development is the Generative UI approach.

Instead of opening one of the existing report screens, the user may want the data compared in a different chart. Based on verified data, the AI can choose from the ready-made visual components the application allows and offer the user a view that suits their need.

Multi-step business operations can also be built on top of this architecture.

For example, a user could make a request like this:

> *Find the orders with delayed delivery, prepare suitable alternative delivery options and send them to the operations manager for approval.*

This request may require getting information from the order, stock and logistics services, evaluating the delivery rules and waiting for human approval when necessary.

We are now talking about agent orchestration that goes well beyond managing a single screen.

As we move towards this point, the security and execution boundaries we defined at the start have to be preserved. The authority of an agent that can work with more than one application must also be limited according to the existing access policies of those applications.

## Conclusion

While working on Agentic UI, what interested me most was being able to develop a new form of interaction while protecting existing software investments.

The APIs, screens, business rules, routing mechanisms and authorization infrastructures we have been building for years can continue to be used.

On top of them we can add an agent layer that connects requests people express in natural language with the application's existing capabilities.

Of course, not every operation has to be carried out through natural language. There are cases where pressing a button is faster. For complex data entry, traditional forms may be more suitable.

For this reason I find it more valuable for Agentic UI to work together with existing user interfaces than to replace them.

The user should be able to perform an operation manually, get help from the AI wherever they want, and review and, if necessary, change the operation the AI has prepared.

From a software engineering point of view, one of the areas of work ahead of us will be designing reliable application contracts that make this collaboration possible.

The purpose of the approach I covered in this article is also to show how existing applications can be prepared for this transformation.

It matters that an application can understand natural language. It matters just as much that it can turn the request it understood into reliable application behaviour.

## References

- [Agent–User Interaction Protocol (AG-UI)](https://docs.ag-ui.com/introduction)
- [AG-UI Event Architecture](https://docs.ag-ui.com/concepts/events)
- [Model Context Protocol (MCP)](https://modelcontextprotocol.io/)
- [WebMCP — Chrome for Developers](https://developer.chrome.com/docs/ai/webmcp)
- [When to use WebMCP and MCP](https://developer.chrome.com/docs/ai/webmcp/compare-mcp)
- [Semantic Kernel — Plugins and Function Calling](https://learn.microsoft.com/semantic-kernel/concepts/plugins)

## Reference implementation

I am planning to prepare a working reference implementation of the Action Contract, Capability Registry, UI Action Dispatcher, Application Context and Human-in-the-Loop approaches covered in this article as an open source GitHub project.
