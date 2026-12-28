---
baslik: "DAPR Architecture Review 2: PubSub & Queue Management"
tarih: 2025-06-30
ozet: "As microservice architectures become widespread, the systems we need for communication between services are evolving too."
konu: mimari
ceviri: dapr-mimari-incelemeleri-2-pubsub-kuyruk-yonetimi
---

![](../gorsel/dapr-mimari-incelemeleri-2-pubsub-kuyruk-yonetimi/1.webp)

As microservice architectures become widespread, the systems we need for communication between services are evolving too. Event-driven architectures play a big role at this point. And this is exactly where DAPR (Distributed Application Runtime) is a lifesaver with its pub/sub component.

In this article, with DAPR, we will cover in detail:

- The basics of the Pub/Sub structure,
- How you will integrate with popular messaging systems such as RabbitMQ, Kafka and Azure Service Bus,
- How you will carry out end-to-end messaging with .NET 9.0 examples.

## 🎯 What is the Pub/Sub architecture?

In this architectural model, commonly known as "publish/subscribe" (pub/sub for short), there is no direct connection between the components of the system. One service (the publisher) publishes a message related to a certain topic; if other services (subscribers) are interested in this topic, they receive the message. The beauty here is that the publisher and the subscriber are not aware of each other, and this makes the system more flexible and maintainable.

But the real point of curiosity here is this: where does Dapr come into it?

Dapr takes the pub/sub logic and abstracts the messaging infrastructure (RabbitMQ, Kafka, Azure Service Bus and so on) for you. So when working with Dapr you neither have to set up a RabbitMQ client nor deal with Kafka's complex configuration. All you need to do is publish a message or subscribe to a topic; Dapr handles the rest.

So what does "handles the rest" mean? Let's talk a little more technically:

- **Publishing a message (Publish):** When you want to leave a message on the queue, your application sends a message to the sidecar with an HTTP call. For example: `POST /v1.0/publish/messagebus/mytopic`
- **What does the sidecar do?** It receives this call and passes it to the configured pubsub component. In the background, this component transfers the message to a RabbitMQ queue, a Kafka topic or an Azure Service Bus queue.
- **Receiving a message (Subscribe):** Subscribing services again subscribe to certain topics through their own sidecars. Dapr directs the incoming message to the appropriate HTTP endpoint (e.g. `/mytopic`).

Dapr does not "pull" messages here. That is, it does not constantly query and check "is there a new message?". Instead, when it receives a message from the message broker, it POSTs it to the endpoint of the relevant service. So in a way it actively "pushes".

The nice side of this model is this:

- **Retry**: If the message cannot be processed, it is sent again according to the policy you define.
- **At-least-once delivery**: The message arrives at least once; this is guaranteed.
- **Durable subscription** (if the broker supports it): Messages are not lost.
- Advanced features such as **Partitioning** and **Consumer Group** come with the capabilities of the relevant component (like Kafka).

Dapr acts as a "proxy" for you here. The sidecars both receive and send the message; your application code never touches the messaging system.

So in the microservice world you don't deal with troubles like "why did this RabbitMQ connection drop", "the SSL certificate has expired" or "the Kafka client crashed". Everything is managed centrally through components.

To sum up: in pub/sub systems, Dapr behaves like a loyal intermediary that listens to and manages the message queue for you and delivers the message to your endpoints.

## ⚙️ Installing Dapr

You can start Dapr on your local machine with the `dapr init` command. But in real-world scenarios, running Dapr on Kubernetes is preferred. This way you can run a separate sidecar for each pod and have central management and observability.

### 🔧 Installing Dapr on Kubernetes with Helm

You can install Dapr in a more controlled way through Helm charts. Below you will find the detailed installation process step by step.

### 1. Add the Helm repository:

```csharp
helm repo add dapr https://dapr.github.io/helm-charts/
helm repo update
```

### 2. Create the `dapr-system` namespace:

```csharp
kubectl create namespace dapr-system
```

### 3. Install Dapr with Helm:

```csharp
helm upgrade --install dapr dapr/dapr --version=1.15 --namespace dapr-system --create-namespace --set global.tag=1.15.5-mariner --wait
```

If you add the `--set global.ha.enabled=true` parameter to this command, the Dapr components are installed with high availability (HA). It is recommended for prod environments.

### 4. Check the status of the pods:

```csharp
kubectl get pods -n dapr-system
```

All the `dapr-*` pods should be `Running`.

### 5. Sidecar integration in application pods

Dapr does not add a sidecar to every application pod by itself. You specify which applications will use Dapr with the annotations you add to the deployment definition. A sample deployment:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: myapp
spec:
  replicas: 1
  selector:
    matchLabels:
      app: myapp
  template:
    metadata:
      labels:
        app: myapp
      annotations:
        dapr.io/enabled: "true"
        dapr.io/app-id: "myapp"
        dapr.io/app-port: "5000"
    spec:
      containers:
      - name: myapp
        image: myregistry/myapp:latest
        ports:
        - containerPort: 5000
```

Thanks to these annotations, the Dapr sidecar is injected automatically and your application becomes ready to talk to components such as pub/sub and state management.

## 🧩 Setting up a Pub/Sub component with a RabbitMQ example

To do a pub/sub integration with Dapr, you need to define a **component**, independent of your application. This component determines which messaging system Dapr will connect to and which configuration it will work with.

In a Kubernetes environment, Dapr components are usually placed in a folder as YAML files. For example: `components/rabbitmq-pubsub.yaml`

### Example: RabbitMQ component definition

```yaml
apiVersion: dapr.io/v1alpha1
kind: Component
metadata:
  name: {your_pubsub_component_name}
  namespace: {your_application_namespace}
spec:
  type: pubsub.rabbitmq
  version: v1
  metadata:
    - name: connectionString
      value: "amqp://{rabbit_user}:{rabbit_password}@rabbitmq.{your_rabbitmq_namespace}.svc.cluster.local:5672"
    - name: durable
      value: "true"
    - name: deletedWhenUnused
      value: "false"
    - name: autoAck
      value: "false"
```

## Points to watch out for:

- `metadata.name`: The name of your Pub/Sub configuration. Your application publishes messages using this name. So you can simply make this name *pubsub*.
- `connectionString`: The RabbitMQ service is accessed with its internal Kubernetes DNS name.
- `namespace`: This component can only be used by Dapr applications under the specified namespace.
- Parameters such as `durable` and `autoAck` directly affect the RabbitMQ settings.

> *To introduce the* `components` *folder to Dapr, you should start your application as below:*

```shell
dapr run --app-id myapp --app-port 5000 --resources-path ./components -- dotnet run
```

To introduce this component in a Kubernetes environment:

```shell
kubectl apply -f components/rabbitmq-pubsub.yaml
```

> *This file is detected by the Dapr operator under the* `dapr-system` *namespace and starts being used.*

Once this component is loaded, your applications can send messages or subscribe using the name `pubsub`.

## 🚀 Sending messages through Dapr with .NET

Thanks to Dapr, you can send messages over HTTP alone, without installing any messaging library. Below we show step by step how to send a message to a certain topic with .NET 9.

### Example scenario:

- Pub/Sub component name: `pubsub`
- Topic to send to: `orders`

### Required NuGet packages:

```csharp
dotnet add package Dapr.Client
```

### Example code:

```csharp
using Dapr.Client;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class OrderController(DaprClient daprClient) : ControllerBase
{
    [HttpPost("send")]
    public async Task<IActionResult> SendOrder()
    {
        var order = new
        {
            OrderId = Guid.NewGuid(),
            ProductName = "Laptop",
            Quantity = 1,
            Price = 1999.99
        };

        await daprClient.PublishEventAsync("pubsub", "orders", order);

        return Ok("Order message sent successfully.");
    }
}
```

## Explanations:

- `PublishEventAsync`: Sends a message to the specified pubsub component and topic.
- `pubsub`: The pub/sub component name you defined earlier.
- `orders`: The topic you want the receiving services to listen to.
- `order`: The data passed to the Dapr sidecar in JSON format.

With this structure your application sends messages without knowing about any queue connection; Dapr delivers the message with the appropriate system (RabbitMQ, Kafka and so on).

### How does the process move along?

What actually happens when you send a message from your .NET application? Let's go through this process step by step from an architectural point of view:

## 1. The application publishes the message

- The call `PublishEventAsync("pubsub", "orders", data)` is made in your code.
- This is an HTTP call to your Dapr sidecar.
- The sidecar receives the incoming message and directs it to the pubsub component.

## 2. The Dapr sidecar writes the message to the queue

- The message is passed to the `RabbitMQ` service you defined in the pubsub component configuration.
- Inside RabbitMQ, the message is left on the topic or queue named `orders`.

## 3. Dapr listens for subscribers

- Every subscriber service runs together with its own Dapr sidecar.
- The subscriber service has given Dapr this information: "I am subscribed to the `orders` topic through the `pubsub` component."

## 4. The message is pushed to the subscriber service

- The message that lands on the queue is received by Dapr.
- It is sent with a `POST` to the specified HTTP endpoint of the subscriber service (e.g. `/orders`).

## 🧩 The .NET consumer (subscriber) service

Making a service subscribe to a message queue with Dapr is incredibly easy. Under normal conditions, with systems like RabbitMQ or Kafka you have to deal with many details such as special client libraries, connection settings, listener threads, reconnection scenarios and exception handling.

With Dapr, however, the process works like this:

- You simply define an HTTP endpoint inside a controller.
- You add a `[Topic]` attribute to this endpoint.
- The Dapr sidecar automatically makes this service a subscriber.
- When a message arrives on the queue, Dapr sends an HTTP POST request to this endpoint.

So the only thing you need to do is define an endpoint that listens to the `orders` topic (queue). You neither set up a queue connection nor write consumption logic. Dapr brings the message for you and POSTs it directly to you.

### Example: `OrderProcessorController.cs`

```csharp
using Microsoft.AspNetCore.Mvc;
using Dapr;

[ApiController]
public class OrderProcessorController : ControllerBase
{
    [Topic("pubsub", "orders")]
    [HttpPost("/orders")]
    public IActionResult ProcessOrder([FromBody] OrderMessage order)
    {
        Console.WriteLine($"New order received: {order.OrderId} - {order.ProductName}");
        // Process the order, save it to the database, etc.
        return Ok();
    }
}

public record OrderMessage(Guid OrderId, string ProductName, int Quantity, double Price);
```

## What does Dapr give us?

At this point many people may ask this question: "How does Dapr send the message to my endpoint?" Knowing how this process works architecturally is critical, especially for those using Dapr for the first time.

Dapr has a **sidecar** component that runs next to every service. This sidecar is used both to send and to receive messages. When the consumer (subscribing) service runs, it serves its list of subscriptions at the `/dapr/subscribe` address thanks to the `MapSubscribeHandler()` method. At startup the sidecar calls this address and reads the information "I am subscribed to these topics" from there.

The following steps take place in the background:

1. When your application starts, all the `[Topic]` attributes are scanned through the `MapSubscribeHandler()` function.
2. The sidecar asks for this subscription information by calling the `/dapr/subscribe` address.
3. The sidecar takes this information and registers with the pubsub component.
4. When a new message arrives from the queue, the sidecar passes it with an HTTP POST to the endpoint you specified.

So this is not a polling (constant querying) system. The sidecar constantly listens for messages from the queue and directs them to the subscriber service's endpoint the moment they arrive. For everything to be synchronized, this two-layer mechanism works in the background:

- **Sidecar ↔ Pub/Sub component**: Constant connection, message flow
- **Sidecar ↔ Application**: Message delivery with an HTTP POST call

Thanks to this architecture:

- Your application only deals with processing the incoming POST request.
- Troubles such as listening to the queue, dropped connections and reconnecting are Dapr's responsibility.

As a result, by writing just one attribute, all of this infrastructure is set up for you. This makes Dapr quite powerful and developer friendly for production environments.

- Connection management comes automatically, and retry rules are configured without touching the code.
- Even if the service restarts, Dapr takes the message from the queue and directs it again.
- You don't have to deal with the queue interface or the messaging system's client.

## So where do I see the incoming data?

- Dapr directs the message to the HTTP endpoint you defined. In the example above, this is the `/orders` endpoint.
- This works like a REST API call. You can test it using Postman or another request sender.
- You can also follow the incoming data live by logging in your application or setting a breakpoint.

## Is there really no setup needed?

Only the two middleware below are mandatory for Dapr's subscription system to work:

```csharp
builder.Services.AddControllers().AddDapr();

var app = builder.Build();

app.UseCloudEvents();
app.MapSubscribeHandler();
app.MapControllers();
```

With these settings, the `[Topic]` attribute is read by Dapr and the sidecar is told "that this service is subscribed to this topic". So Dapr manages both the subscriber registration and the routing itself.

This way, in the .NET world, you have created a production-grade message consumer system with almost zero configuration.

Now let's create the side that receives the message in this system, that is, the consumer. Below we show step by step how to configure a subscriber service with .NET.

### Message flow diagram

```csharp
[Publisher (.NET)]
    |
    |  PublishEventAsync
    ↓
[Dapr Sidecar]
    |
    |  over AMQP or HTTP
    ↓
[RabbitMQ Queue]
    |
    |  Push
    ↓
[Dapr Sidecar (Consumer)]
    |
    |  HTTP POST
    ↓
[Consumer Controller - /orders]
```

Shall we go a little deeper?

## 🔁 Retry, timeout and dead-letter configuration: what happens if a message cannot be processed?

What if your messages cannot be processed? For example, your consumer service crashed for a moment, the data structure was different from what was expected, or the database was temporarily out of service. This is where the retry and error scenario management Dapr offers steps in.

### The retry mechanism

Dapr tries to deliver your messages with an **at-least-once** guarantee. If your application returns 2xx, the message counts as processed. If it returns 404, the error is logged and the message is **dropped**; with other responses the message is marked to be retried.

### Retry duration and count

The RabbitMQ component has no detailed retry strategy of its own. You determine how many times and at what intervals it will be retried with a `Resiliency` definition:

```yaml
apiVersion: dapr.io/v1alpha1
kind: Resiliency
metadata:
  name: myresiliency
spec:
  policies:
    retries:
      pubsubRetry:
        policy: exponential
        maxInterval: 15s
        maxRetries: 5
  targets:
    components:
      pubsub:
        inbound:
          retry: pubsubRetry
```

With this example:

- The rule is applied to messages coming from the `pubsub` component.
- The waiting time between attempts gradually increases, up to 15 seconds at most.
- It is retried at most 5 times.

### Dead-letter Queue (DLQ)

What happens to the message if the attempts above fail? This is where the **dead-letter queue** comes in. If you specify a dead-letter topic in your subscription, Dapr moves the messages that cannot be processed there. This feature works with all pub/sub components. If you have not defined a retry policy, a failed message goes to the DLQ without waiting.

An example that sends the messages the `orders` subscription cannot process to the `poisonMessages` topic:

```csharp
[Topic("pubsub", "orders", "poisonMessages", false)]
[HttpPost("/orders")]
```

This way, messages that cannot be processed in critical systems are not lost. By writing an endpoint that subscribes to the `poisonMessages` topic, you can process them later, manually or automatically.

> *🎯 Real-life scenario: if a message contains a wrong user ID, these messages that land in the DLQ can be checked and taken back.*

## 🔍 Filtering with message metadata: get the right message to the right service

In Dapr, messages do not have to be directed by topic alone. If the incoming messages contain distinguishing information, such as `type`, `country` or `role`, you can use it to direct messages to different endpoints. This feature is a great convenience, especially in systems where you manage different scenarios on the same topic.

Imagine that some of the messages arriving on an `orders` topic belong to VIP customers, and some are orders from Türkiye. Normally all of these messages would land on a single endpoint, and you would try to work out what to process and how with if-else blocks inside the application. With Dapr, separating these messages is now as easy as writing a definition of a few lines.

What you need to do is write a `Subscription` definition that describes how you subscribe to the topic. In the `routes` section of this definition you specify which message will be directed to which route according to which field. For example, messages with `event.type == 'vip'` are directed to the `/orders/vip` endpoint, while those with `event.data.country == 'TR'` arrive at `/orders/tr`. Messages that match no rule go to the route you specified as `default`.

Thanks to this structure, you can distribute messages that are published from a single topic but have different contents to the relevant microservice, or to the relevant HTTP endpoint inside a microservice. This way you both simplify your code and manage the message routing logic centrally.

> *In the real world this structure is very useful in scenarios such as campaign-specific orders, operations belonging to a certain country, or processing by special user segments.*

Don't forget that your message structure has to be in the `CloudEvent` format. This filtering works by looking directly at the content of the message. `event.type` and `event.source` are fields of the CloudEvent envelope, while the fields of the data you send are reached through `event.data`.

### Example usage (Subscription definition):

```yaml
apiVersion: dapr.io/v2alpha1
kind: Subscription
metadata:
  name: orders-subscription
spec:
  pubsubname: pubsub
  topic: orders
  routes:
    rules:
      - match: event.type == "vip"
        path: /orders/vip
      - match: event.data.country == "TR"
        path: /orders/tr
    default: /orders
scopes:
  - myapp
```

Thanks to this structure, different types of messages arriving on a single topic are directed to different HTTP endpoints. If you use the `[Topic]` attribute on the .NET side, you don't need a separate file; you can write the rule directly in the attribute: `[Topic("pubsub", "orders", "event.type == \"vip\"", 1)]`

> *🧠 Tip: this filtering is valid when the* `CloudEvent` *message format is used. In JSON you can write rules based on fields such as* `event.type`*,* `event.source` *and* `event.data.country`*.*

## 📈 Telemetry & monitoring: where did the messages get stuck, where did they arrive?

One of the things most needed in modern microservice architectures is being able to see inside the system, that is, observability. Especially in event-driven structures, it is critical to get answers to questions like "Did the message really arrive?", "Was the consumer able to process it?" and "How many messages failed?". Luckily, Dapr does not leave us alone here.

### Monitoring with Application Insights (Azure)

If you are running your application on Azure or using App Insights, you can integrate it with Dapr and collect important telemetry data.

- If you add the `dapr.io/enable-api-logging: "true"` annotation to your application's pod, Dapr starts logging the API calls your application makes to the sidecar.
- The tracing data Dapr collects is sent to App Insights through the OpenTelemetry Collector.
- On the App Insights side these are usually separated as `requests` and `dependencies`:
- **requests**: Requests coming to your application (for example the sidecar POSTing the message)
- **dependencies**: Calls your application makes to external systems (for example accessing another service or data source through Dapr)
- In your .NET application you can log incoming messages using `ILogger` and include your own logging structure in this telemetry:

```css
_logger.LogInformation("Order received: {@order}", order);
```

This way, through App Insights, you can follow with visual charts which message Dapr delivered to which service and when, whether that service processed it, how long it took and whether an error occurred.

### Prometheus + Grafana

- If you are working in a self-hosted environment or have set up your own monitoring system with the Prometheus + Grafana pair, Dapr is still with you.
- Every Dapr sidecar offers Prometheus-compatible metric data through the `http://localhost:<port>/metrics` endpoint (the default port is 9090).
- These metrics include:
- `dapr_component_pubsub_ingress_count`
- `dapr_component_pubsub_ingress_latencies`
- `dapr_http_server_request_count` and similar data.
- Prometheus scrapes this endpoint, and Grafana reads this data and turns it into dashboards. So you get visual answers on a single screen to questions like:
- How many messages were processed in the last hour?
- Which service had the most errors?
- What is the average message processing time?

> *🧱 Note: the metrics endpoint of the sidecars is on by default. If you want to turn it off for an application, you can use the* `dapr.io/enable-metrics: "false"` *annotation.*

## ⚙️ Advanced scenarios: QoS, bulk processing and more

In some scenarios the message volume grows, you want the processing cost per message to drop, or the message processing strategy changes. Dapr is strong here too.

### Bulk Subscribe

Dapr can give messages to your application in bulk rather than one by one. Your application in turn returns the result of each message separately. This improves performance.

```csharp
[Topic("pubsub", "orders")]
[BulkSubscribe("orders", 100, 1000)]
[HttpPost("/bulk-orders")]
public ActionResult<BulkSubscribeAppResponse> BulkProcess(
    [FromBody] BulkSubscribeMessage<BulkMessageModel<OrderMessage>> bulkMessage)
{
    var results = new List<BulkSubscribeAppResponseEntry>();
    foreach (var entry in bulkMessage.Entries)
    {
        var order = entry.Event.Data;
        // process the order
        results.Add(new BulkSubscribeAppResponseEntry(entry.EntryId, BulkSubscribeAppResponseStatus.SUCCESS));
    }
    return new BulkSubscribeAppResponse(results);
}
```

> *🔧 Attention: bulk transfer between the sidecar and the application works with all components. Reading messages from the broker in bulk as well is supported in the Kafka, Azure Service Bus and Azure Event Hubs components.*

### QoS (Quality of Service): the delivery guarantee

Dapr gives an at-least-once guarantee in all pub/sub components. This has two consequences:

- The message arrives at least once, but the same message can also arrive more than once.
- Your consumer service should not cause problems when it receives the same message a second time (it should be idempotent).

> *For example, if the incoming* `OrderId` *has been processed before, skipping the message and returning 200 is enough in most scenarios.*

## 🎬 Conclusion: simplicity in place of complexity

In the microservice world, messaging systems often look small at first, but as the scale grows they turn into one of the hardest things to manage. Queue connections, retries, monitoring, logging, routing... things can get out of hand.

This is exactly the point where Dapr steps in, takes the complexity on itself and leaves behind the only thing the developer should focus on: **business logic**.

Making a service a subscriber with a single attribute, switching to a different broker with a few lines of YAML, or following the health of hundreds of messages from the metrics endpoint: all of this becomes part of daily life thanks to Dapr. It simplifies the code, makes operations easier and increases the visibility of the system.

If you are just starting out with Dapr, the structures we described in this article will put you on solid ground. More importantly, it means you are now ready to build robust, traceable and maintainable systems in event-driven architectures.

> *Between microservices, not only messages but also trust should be carried. Dapr brings both.*

📚 If this article was useful to you, I recommend you also take a look at these two articles in the same series:

- 🧭 [What Is DAPR? Its Role in Moving from Monolith to Microservices](../what-is-dapr-from-monolith-to-microservices/)
- 🧱 [DAPR Architecture Review 1: The Sidecar](../dapr-architecture-review-1-the-sidecar/)

Throughout the series we started from the basics of Dapr and went deeper, into its architecture and now its Pub/Sub structure. In the next step, if you like, we can move on together to topics such as state management, the actor model or service invocation.
