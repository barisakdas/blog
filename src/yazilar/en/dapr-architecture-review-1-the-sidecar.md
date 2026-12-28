---
baslik: "DAPR Architecture Review 1: The Sidecar"
tarih: 2025-06-09
ozet: "One of the first realities everyone stepping into microservice architecture meets is how, and in what form, the services will communicate with each other."
konu: mimari
ceviri: dapr-mimari-incelemeleri-1-sidecar-yapisi
---

![](../gorsel/dapr-mimari-incelemeleri-1-sidecar-yapisi/1.webp)

One of the first realities everyone stepping into microservice architecture meets is how, and in what form, the services will communicate with each other. In this article, before arriving at the "sidecar" architecture that lies at the heart of DAPR, we will go step by step through how classic microservice communication works, what happens at the HTTP and TLS level, and then how the sidecar architecture transforms this process.

Our aim is to understand, down to the finest detail, not only what is done but *why* it is done this way and *how* it works.

## Two classic microservices communicating over HTTPS on Kubernetes

Imagine we have two independent microservices in a Kubernetes environment: **ServiceA** and **ServiceB**. They are developed in the same cluster, but by two separate teams with different responsibilities. From time to time ServiceA has to get data from ServiceB. This is a classic situation; for example, an order service turns to the user service for user information.

Thanks to the Kubernetes DNS service, ServiceA can reach ServiceB at the address `https://serviceb.default.svc.cluster.local/api/data`. But although this call looks like a simple GET request, much more happens in the background. Because when communicating over HTTPS, the TLS protocol steps in.

First, a TCP connection is established. Once this connection is up, the TLS handshake starts with the "ClientHello" message. This message contains information such as the encryption algorithms ServiceA supports, the protocol versions and a random number. Then ServiceB responds with the "ServerHello" message and presents its own certificate. At this point ServiceA verifies the identity of ServiceB. If the certificate is valid, the key exchange begins. Symmetric encryption is set up over the session key and encrypted data transfer starts.

Even though this process takes only milliseconds, it creates a serious performance load, especially in high-traffic environments. On top of that come operational burdens such as certificate management, security updates and keeping track of expiry dates.

What's more, the HTTP protocol has layers of its own. You need to put authorization information in the headers. You have to write middleware for error handling, add retry logic and do logging. So even a simple exchange of data asks for a serious infrastructure effort in the background.

## Direct communication over HTTP within the same cluster

It is quite common for services in the same namespace to communicate directly over HTTP. This communication without TLS seems to simplify things at first glance. Performance really does improve, because there is no TLS handshake, data is transferred without encryption and less work is done on the network. You also don't deal with certificates, development moves fast and debugging gets easier.

But this comfort comes at a price. Since data is carried as plain text, someone who gets in between can access it. Authentication and security layers are out of play. Because it does not comply with the zero-trust principle, it is not really recommended for production environments. So in return for every second you gain, you have accepted certain risks.

## Let's meet the sidecar architecture

### What is a sidecar?

Kubernetes allows multiple containers to run inside a pod, sharing the same network and file system space. This makes it possible to place helper containers, which take on various support tasks, next to the application containers. These helper containers are called "sidecars".

The sidecar container manages the infrastructure processes that move around the main application container, without interfering with it directly. These include collecting logs, updating configuration, communicating with external services, proxy routing, renewing TLS certificates, security checks and even data synchronization.

For example, a sidecar placed next to a microservice application can take the HTTP traffic leaving the application and direct it to a central log server. Or, in another example, while the application talks only to localhost, the sidecar can manage the connection with the outside world. This structure keeps the application simple and also makes it possible to control all the infrastructure solutions from the outside.

The sidecar architecture is one of the basic building blocks, particularly in service mesh architectures (Istio, for example) and in distributed application runtimes like DAPR. By separating infrastructure code from application code, this model lets developers focus on business logic. In short, the sidecar behaves like a helper that runs next to your application, shoulder to shoulder with it.

### How is the DAPR sidecar created?

When DAPR is installed on a Kubernetes environment with a Helm chart or YAML manifests, a number of special components come up in the system. One of these is the mutating admission webhook named `dapr-sidecar-injector`. It integrates with the Kubernetes API server and listens to every incoming pod creation request.

![](../gorsel/dapr-mimari-incelemeleri-1-sidecar-yapisi/2.webp)

If a pod definition contains the `dapr.io/enabled: "true"` annotation, this webhook steps in automatically. Just before the pod is scheduled, a DAPR sidecar container definition is injected into the manifest. This happens entirely automatically; neither the application developer nor the DevOps engineer needs to make a YAML edit beyond this annotation. As a result, every pod carrying the annotation comes up with its own application container together with a DAPR container that will serve it.

This DAPR sidecar container listens on certain ports (for example 3500 for HTTP, 50001 for gRPC) and runs next to the application all the time. Since they are in the same pod, the application and the sidecar container can communicate with each other over `localhost`. So a low-latency and secure interaction takes place without going out to the outside world.

More importantly, this structure is more than a means of communication; it also serves as a carrier that integrates all of DAPR's features, such as telemetry, state management and pub/sub, into the application. On your behalf, the sidecar does service discovery, queues messages, writes to the state store and sends data to monitoring tools. All of this happens in the background without the application even knowing.

### How is communication between sidecars established?

![](../gorsel/dapr-mimari-incelemeleri-1-sidecar-yapisi/3.webp)

In the DAPR architecture, services do not communicate with each other directly but through the sidecar containers next to each of them. This makes it unnecessary to set up direct network traffic between applications, and it ensures that communication takes place within a controllable, secure and standard structure.

The application sends a request to its own sidecar over `localhost`. This request can be HTTP or gRPC; the choice is left entirely to the developer. As an example, the ServiceA application can make an HTTP request like the one below:

```bash
POST http://localhost:3500/v1.0/invoke/serviceb/method/api/data
```

This request is received by the DAPR sidecar next to ServiceA. To learn where the target service named `serviceb` is, the sidecar uses DAPR's **name resolution** component. This component changes with the environment the application runs in: on Kubernetes it turns to the cluster's DNS service, and on your own machine it uses mDNS. On Kubernetes you don't need any extra configuration for this.

Once the address is resolved, ServiceA's sidecar makes a secure call to ServiceB's sidecar over gRPC. The sidecar at the target receives the request and forwards it to the ServiceB application. The response follows the same path in reverse and reaches the ServiceA application.

Thanks to this structure, your application code reaches the other service by application name alone, without knowing a DNS address or an IP. When pods are restarted or new replicas arrive through autoscaling, Kubernetes updates the DNS records and the sidecars learn the current addresses from there.

The fact that communication is done over gRPC also increases the efficiency of this process. gRPC both connects faster and creates less network load. Since DAPR automatically encrypts this connection with TLS internally, it provides high-quality communication in terms of both security and performance, without tiring the application.

DAPR's control plane also contains a **placement service**. This component plays no part in a call from ServiceA to ServiceB. It works for DAPR's actor model: it keeps the tables that show which actor type is on which pods and makes sure that actor calls go to the right pod.

### Where does the security and performance advantage come from?

![](../gorsel/dapr-mimari-incelemeleri-1-sidecar-yapisi/4.webp)

The DAPR sidecar architecture does not only add functionality; it also offers serious advantages at the most critical points of microservice communication: security and performance. To understand the source of these advantages better, let's look more closely at the protocols used, the data transmission paths and the general behaviour of the system.

First, in terms of performance: communication between sidecars takes place over the gRPC protocol by default. gRPC is an HTTP/2-based protocol that uses a binary data format, has low latency and keeps bandwidth to a minimum. Much lighter than JSON-based data transfer over HTTP, gRPC noticeably reduces the network load in systems with heavy traffic. Particularly in environments where thousands of calls are made between microservices, this difference brings a big gain.

On the security side, DAPR encrypts every call that takes place between sidecars with TLS. For this encryption the developer does not need to generate certificates manually, keep track of their expiry or renew them. DAPR runs this process automatically through a **Certificate Authority (CA)** working inside it and a component named **Sentry**. So every time a sidecar starts, it is assigned a temporary TLS certificate, and communication takes place only between parties verified with these certificates.

This structure complies exactly with the zero-trust principle. Even services running in the same cluster are not considered secure if they are not talking through DAPR. Every connection is verified over the TLS handshake. You can also limit which service may call which with access control rules; if you define no rules, all calls are allowed.

Besides this, thanks to the abstraction the sidecar architecture brings, the application code stays completely isolated from these security layers. Instead of dealing with complex details like TLS, certificate management and CA chains, the developer focuses only on business logic.

As a result, with DAPR you gain both performance and security. With less load through gRPC and full protection through TLS, all of it provided by a centralized structure, this architecture gives modern microservice infrastructures the balance they need.

### What happens if a pod dies?

![](../gorsel/dapr-mimari-incelemeleri-1-sidecar-yapisi/5.webp)

By the nature of Kubernetes, pods are not fixed entities; they are frequently recreated because of load on a node, updates, errors or restarts. While this can lead to big problems in classic architectures in terms of service discovery and connection management, the DAPR architecture manages the process smoothly.

In DAPR, finding the current address of the target service is the job of the **name resolution** component, and on Kubernetes this component uses the cluster's DNS service. If a pod dies, its sidecar disappears along with it. Kubernetes removes this pod's address from the records, so new calls are not directed to it.

When a new pod starts, the DAPR sidecar is injected automatically. When the pod is ready, its address is added to the DNS records. In this way the other sidecars in the system learn the new location of the target service and direct the following calls to the new pod.

This structure removes the application code's dependency on static IP or DNS addresses. Thanks to this architecture, DAPR also works in full harmony with dynamic Kubernetes features such as autoscaling. A service dying and its new replicas starting are managed without interruption for the other parts of the system.

In short, thanks to the DAPR sidecar structure the system behaves almost like an organism that repairs itself: old connections are closed and new ones are set up instantly, all in the background, without the developer even needing to notice.

To be continued... In the next part: the architectural details of DAPR components such as **pub/sub**, **state management** and **bindings**, the management of component files, and the control planes on Kubernetes will be covered in detail.
