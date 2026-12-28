---
baslik: "Logging in a Modern Project: Why and How?"
tarih: 2024-08-21
ozet: "In modern software projects, logging plays an important part in many critical processes, such as monitoring systems, debugging and tracking performance."
konu: bulut
ceviri: modern-projede-loglama-neden-ve-nasil-yapilir
taslak: true
---

In modern software projects, logging plays an important part in many critical processes, such as monitoring systems, debugging and tracking performance. But logging is not limited to catching errors or watching performance. In this article we will cover why logging matters, how it should be done, and some important points that are not talked about much. We will try to make all this easier to follow with examples from daily life.

![](../gorsel/modern-projede-loglama-neden-ve-nasil-yapilir/1.webp)

## Why does logging matter?

### 1. Debugging and troubleshooting

Debugging and troubleshooting is one of the most critical stages of software development. When an error occurs, finding and fixing it quickly and effectively is necessary for the project to finish on time and successfully. This is where logs step in, almost like a detective. Logs record in detail every step the application runs, which operations were performed, which data was processed and what went wrong along the way. This makes it much easier to find the source of the error and solve the problem.

**1.1. Where, when and why did the error occur?**

When an application fails, knowing when and where the error occurred is usually an important step towards the solution. Because logs record every moment the application is running, they let us pinpoint the time and the operation at which the error happened. For example, when a user fills in and submits a form on a website and gets an error, the logs let you tell whether it occurred while the form was being submitted or while the data was being processed. This gets you to the source of the problem faster.

**1.2. The cause of the error: The clues hidden in the details**

When debugging, it is not enough to know where and when the error occurred; you also need to understand why. This is where the details inside the logs come in. Logs show on which line of the application, with which data and under which condition the error occurred. It is like a mechanic examining the different parts of an engine to understand which one is faulty and why it failed. For example, if you are getting a database connection error, the logs can show you whether it occurred while reaching the database or during a query in the database. You can also see from the logs which data or which user's operation the error is tied to.

**1.3. Preventing the error from happening again**

During debugging, logs help you not only fix the current error but also prevent similar ones in the future. When an error occurs, the logs also give clues about other situations in which it could happen again. For example, if a user gets an error at a certain step and other users might get it at the same step, the logs let you notice this in advance and take the necessary measures. This makes the software more stable and reliable.

![](../gorsel/modern-projede-loglama-neden-ve-nasil-yapilir/2.webp)

### 2. Performance monitoring

Performance monitoring is critical for understanding how fast and how efficiently an application runs. Especially in large and complex systems, it is a vital process for improving the user experience and using system resources as efficiently as possible. Logs are the most valuable source of data for monitoring the application's performance and detecting possible problems. So how does this work, and what do we gain from it? Let's look at it in a little more detail.

**2.1. Tracking how long operations take**

Every operation in an application takes a certain amount of time. These times directly affect the speed and efficiency of the service offered to the user. By recording how long each operation took, logs let you understand which operations ran longer than expected and why the delays occurred. For example, on an e-commerce site, adding a product to the basket is normally completed within seconds, but sometimes it can take a few seconds longer. Logs can reveal at which step this delay occurred and what caused it. Perhaps a database query is taking longer than expected, or the server has run into a performance problem.

**2.2. Tracking resource usage**

Logs show which resources the application uses and how much of them. These resources include system components such as the processor (CPU), memory (RAM), disk input/output (I/O) and network traffic. Tracking resource usage helps you determine where the system is struggling and which operations consume too much of these resources. If, for example, the CPU usage of an application running on a server is constantly high, this lets you understand which operations are causing it. We can compare this to finding out why an electrical appliance that runs all the time at home uses so much energy. You can find the reason, take the necessary measures and save energy. In the same way, you can use logs to use resources efficiently in software.

**2.3. Identifying potential performance bottlenecks**

In performance monitoring, logs are indispensable for detecting potential bottlenecks. A bottleneck is when a particular component or operation slows down the performance of the whole system. Logs let you determine which operations or components have a negative effect on the system's overall performance. For example, you may notice that users of a web application constantly experience delays while pages load. Logs can reveal whether this delay comes from database queries, server response times or the network connection. This way you can find the weakest link in the system and make improvements.

**2.4. A feedback loop for performance optimisation**

After performance problems have been detected, logs provide feedback for the improvements to be made. Once the improvements are in place, new logs are created, and these let you assess whether the changes really made a difference. For example, after optimising a system you can look at the logs again to understand the effect on performance. If the logs show that operation times have become shorter or that resource usage has dropped, you know that your optimisations worked. This creates a continuous loop of improvement and makes the system more efficient over time.

![](../gorsel/modern-projede-loglama-neden-ve-nasil-yapilir/3.webp)

### 3. Security and compliance

Security and compliance are becoming more important every day, especially in the digital world. In an environment where cyber threats keep increasing, keeping a system secure and in line with legal requirements should be one of the top priorities of businesses and users. Logging is one of the cornerstones of this process, and besides providing security it plays a critical role in staying compliant with regulations. Let's look at the importance of logging in this area in more detail.

**3.1. Detecting unauthorised access**

Today, cyber attacks have become more complex than ever, and many systems are constantly exposed to unauthorised access attempts. Logs let you detect attacks of this kind at an early stage. For example, failed login attempts on a system are recorded in the logs. If failed attempts keep coming from a particular IP address, this may be suspicious. It is like your home security cameras recording someone trying to force your door over and over in the middle of the night. Thanks to the cameras you can notice this and take the necessary measures. In the same way, logs help you notice cyber threats early and bring your defence mechanisms into play.

**3.2. Tracking suspicious behaviour**

Not only unauthorised access attempts but also suspicious behaviour in the system can be tracked through logs. For example, if a user tries to reach data they should not normally access, or performs an operation that is out of the ordinary, this is recorded in the logs and catches the attention of the security team. It is like a shop owner noticing that one of the employees is doing something unusual at the till and looking into it. Thanks to logs, abnormal behaviour of this kind can be detected and the necessary steps taken.

![](../gorsel/modern-projede-loglama-neden-ve-nasil-yapilir/4.webp)

### 4. User behaviour analysis

User behaviour analysis is a vital process for making a system more successful and understanding users' needs better. Logs are among the basic tools that let you carry out this analysis. They act as a guide to how users interact with the system, which features they use, on which pages they spend time and where they have difficulty. This information helps you improve the user experience and develop new features. Let's look at this process in more detail.

**4.1. Tracking user interactions**

Every user follows a certain path while using a system. Logs draw the map of that path. For example, on an e-commerce site you can track through logs which products users looked at, which categories they browsed, which products they added to the basket and which ones they bought in the end. It is similar to watching which aisles the customers in your shop walk through and which products they are interested in. This kind of information helps you determine which features users use more and at which steps they leave the system.

**4.2. Identifying user preferences and behaviour patterns**

Logs let you identify users' recurring behaviour and preferences within the system. For example, you may find that users are more active at certain hours, or that they access the system with certain devices. This information lets you understand when and how your users prefer to interact. On a media site, for example, the logs may show you that users are more interested in video content at weekends. We can compare this to a shop owner observing at which hours customers prefer to visit the shop. Based on these observations you can optimise the user experience and adapt your services to these behaviour patterns.

**4.3. Developing new features**

Analysing user behaviour gives you valuable clues about which new features to develop. Logs can show which features users use often and which of their needs are not being met. This information helps you understand what users expect from the system and develop new features that answer those expectations. For example, if users constantly use a certain filtering feature in a system, you can develop and extend that feature or add similar new ones. This can be compared to a shop owner identifying the product categories customers are most interested in and adding new products to them.

**4.4. Offering personalised experiences**

Logs let you offer personalised experiences based on users' preferences and past behaviour. Information such as the operations users perform in the system and their preferred language, device and time zone can be used to give them a better, personalised experience. For example, on an e-commerce site you can suggest products similar to the ones users bought before. This is similar to a shop owner placing products that may interest customers in the window. Personalised experiences of this kind strengthen users' attachment to the system and make them more satisfied.

![](../gorsel/modern-projede-loglama-neden-ve-nasil-yapilir/5.webp)

## How is logging done?

Logging is a vital task for a software system to run in a healthy and secure way. But doing it right takes good planning and a strategy. Just as we take care when writing down important notes in daily life, it is very important to follow certain rules and methods when logging. Now let's look, in a more human and friendly tone, at a few important points on how to set a logging strategy and manage the process in the best way.

### 1. Setting a logging strategy

The first step in logging is to create a strategy. It is like planning what you will say and which topics you will focus on when preparing for an important meeting. Without a strategy, it becomes hard to know which information is important, what should be logged and how the logs will be used.

**1.1. Log levels: Which information will be logged?**

Log levels are like a guide that determines what kind of information will be recorded. They set how detailed the logs will be and which information will be recorded in which situations. Here are the commonly used log levels:

- **DEBUG:** This level records every step of the application in detail. It is useful for developers, especially while debugging. Think of it as writing down every step while solving a problem; you know where to look and you do not miss even the smallest detail.
- **INFO:** This level records general information about the normal running of the application. For example, a user logging in to the system or an operation completing successfully is logged at this level. It is like noting the important events of the day in your diary; nothing big, but worth keeping track of.
- **WARN:** This level points out potential problems or situations that need attention. When something is about to go wrong, you get a warning at this level. It is like the smoke detector at home giving a faint signal; not exactly a fire, but it may be something to look into.
- **ERROR:** This level records errors and problems that stop the application from working normally. When something goes wrong and an operation fails, logs are created at this level. It is like having to report to your boss when you make a big mistake at work; it is important and cannot be ignored.
- **FATAL:** This records serious errors that cause the application to crash completely. By now it is too late and the system can no longer run. It is like a car's engine stopping altogether; you cannot carry on, and urgent action is needed.

![](../gorsel/modern-projede-loglama-neden-ve-nasil-yapilir/6.webp)

**1.2. Log format: Keeping logs readable and understandable**

The log format determines how logs will be structured. Using a consistent format that can be analysed makes it easier to understand and use these logs later. One of the most widely used formats is JSON. JSON makes logs structured and readable, so you save time when analysing them. You can think of this as keeping your diary tidy and legible. Messy, unintelligible notes make it hard to understand later what you did or what you need to do. A tidy diary, on the other hand, lets you see everything clearly when you look back.

In short, setting a logging strategy and managing the process correctly is indispensable for improving the security and performance of your software. We should take the same care with logging as we do when recording important events and information in our daily lives. That way we both notice possible problems in advance and can solve them quickly when needed.

```json
{
  "timestamp": "2024-06-19T12:34:56Z",
  "level": "ERROR",
  "message": "Database connection failed",
  "context": {
    "userID": "12345",
    "transactionID": "abcde"
  }
}
```

### 2. Collecting logs

Collecting logs is a critical process for monitoring and managing a system in a healthy way. Whether you have a single application or a system made up of dozens of services, collecting the logs in one place makes your work easier. As the system becomes distributed, one more need is added: linking the logs of different services to each other. Now let's go through both topics in a friendlier and clearer way.

**2.1. Centralised logging: Everything in one place**

Centralised logging is a structure in which all logs are collected in one place. This method makes logs easier to manage, especially in large and complex systems. Logs from different sources are brought together in a central system and analysed there. Tools such as the ELK Stack (Elasticsearch, Logstash, Kibana) and Splunk are some of the most widely used solutions for centralised logging.

You can think of this as keeping all your household bills in a single folder. You may have bills for different services such as electricity, water, gas and internet. If each is kept somewhere else, it can be hard to keep track of which bill is due when. But if you collect all your bills in a single folder, you can see them together and manage them easily. Centralised logging works exactly like this: by collecting all logs in one place, you get a comprehensive view of the overall state of the system.

**2.2. Logging in distributed systems: Combining data from different places**

In a microservice architecture, each service runs independently and produces its own logs. These logs need to be collected in a central place, but that alone is not enough. Because a user's request passes through several services, you also need to know which log lines belong to the same request. The way to do this is to give each request an identifier (a trace ID) and write it to the logs of every service. OpenTelemetry lets you collect trace, metric and log data from the services with a common standard. Jaeger is not a logging tool but a distributed tracing tool: it shows which services a request passed through and how much time it spent in each.

You can compare this to the records of a chain of shops. Each shop records its own sales separately, and at the end of the day all the records are combined in a single accounting file. But if a customer's order was taken in one shop and delivered from another, you need a common order number to match the two records. In distributed systems, the trace ID is that order number: the logs produced by different services are collected in a central place, and the ones that belong to the same request are brought together by this number.

**2.3 What do you need, and when?**

If you have a single application, centralised logging is usually enough. Even if the application runs on more than one server, you can search all the logs on a single screen.

In microservice-based systems, where several services call each other, you need to add trace IDs and distributed tracing on top of centralised logging. Centralised logging shows you what happened in a service, while distributed tracing shows you where along the way the request slowed down or failed.

![](../gorsel/modern-projede-loglama-neden-ve-nasil-yapilir/7.webp)

### 3. Analysing logs

Analysing logs is a critical stage for understanding how systems work, detecting problems and making improvements. These analyses fall into two main categories: real-time analysis and historical analysis. The two types answer different needs, and both are necessary for the system to run in a healthy way. Now let's look at these two approaches more clearly, with examples from daily life.

**3.1. Real-time analysis: Reacting instantly**

Real-time log analysis is used to learn about the current state of the system and to act quickly. This type of analysis is ideal for understanding what is happening in the system at that moment and detecting events that need immediate action. For example, when a security breach occurs, it has to be detected instantly and the necessary measures taken fast. Real-time analysis can pick up events of this kind and send a notification right away.

You can compare this to the smoke detector in your home. If a fire breaks out, the smoke detector senses the smoke immediately and sounds the alarm. That way you can deal with the fire quickly or leave the house. Real-time log analysis works in the same way: when a problem occurs in your system, it notices it instantly and warns you. So you can solve the problem before it grows and keep the system from being damaged.

**3.2. Historical analysis: Looking back and planning ahead**

Historical log analysis is used to identify long-term performance trends and recurring problems by examining logs collected in the past. This type of analysis is extremely valuable for understanding what happened in the system before and for gathering the data needed for future improvements. For example, if a system keeps giving the same error during a certain period, this is an opportunity to find the root cause and remove it. Long-term performance trends also give important clues about which areas of the system need to be improved.

We can compare this to yearly health check-ups. At your check-up, your doctor assesses your general health by going through your past reports. For example, if it turns out that your cholesterol has been high for a few years, a plan can be made to improve it. Historical log analysis works in a similar way: past logs offer important information about the overall state of the system, and this information forms the basis for improvements to it.

**3.3 Using real-time and historical analysis together**

The best results usually come from using real-time and historical analysis together. Real-time analysis catches the events that need immediate action, while historical analysis is used to understand the causes of those events and develop long-term solutions. When these two types of analysis come together, you can both monitor your system as it runs and make the plans needed for future improvements.

For example, on an e-commerce site, real-time analysis detects errors and performance problems in the system as they happen, while historical analysis lets you understand how often and why these problems occur. So you can both act fast and take steps that will prevent the same problems in the future.

![](../gorsel/modern-projede-loglama-neden-ve-nasil-yapilir/8.webp)

## Lesser-known logging topics

Logging is an integral part of modern software projects, but it is usually thought of as a process that covers only basic errors or performance monitoring. Yet it can be used across a much wider range to make systems more secure, efficient and compliant. Here are four topics in logging that are less well known but just as important:

### 1. Log efficiency and storage: Managing data wisely

Logs can reach large data volumes over time, and this can become a serious storage problem. Storing and archiving logs efficiently not only lowers storage costs but also makes the logs easier to analyse. Compressing log files is one of the most common ways to save storage space. Archiving old logs after a certain period and then deleting them securely is also important for data security and space management.

We can compare this to keeping your old photos in digital form. Digital photos can take up a lot of space over time. By compressing your old photos or moving them to a cloud-based archive, you can save space and still reach your photos whenever you want. In the same way, setting a strategy for how long you will keep logs will make your data management more efficient.

### 2. Privacy and anonymity: Protecting sensitive data

Logs can contain sensitive information about users, so the security of this data is critical. Anonymising or masking user information in logs both protects user privacy and makes it easier for you to comply with regulations. This has become mandatory especially in projects subject to data protection laws such as the GDPR.

We can compare this to hiding the names of the participants in a survey and analysing only their answers. Hiding the participants' identities both protects their privacy and clearly presents the data you need to focus on in your analysis. In logs too, it is possible to hide users' identities and collect and analyse only the data you need.

### 3. Automatic event detection: Catching problems early with smart systems

Machine learning and artificial intelligence can be used to detect anomalies in logs automatically. This is an effective way to detect potential problems and security breaches at an early stage. Automatic event detection means that logs are monitored continuously and an alert is given the moment something abnormal is detected.

We can compare this to security cameras that detect unknown faces and raise the alarm. Normally the cameras only watch, but when a threat is detected they sound the alarm immediately and warn you. In the same way, logs can warn you when something unusual is detected in the system and allow you to step in early.

### 4. Log quality and consistency: Keeping data correct and reliable

The quality of the logs is a critical factor in the success of a logging strategy. Inconsistent or incomplete logs can make debugging and analysis harder. That is why certain standards for logging need to be set and reviewed continuously. When logs are consistent and complete, you can understand better how the system works and solve problems faster.

We can compare this to following a certain format when keeping a diary. If you take notes in a different format every day, you may find it hard to understand what you meant when you go back and read them. But if you follow a certain format, everything is tidy and understandable. In logs too, consistency makes future analyses more accurate and meaningful.

## Conclusion: Improve your logging strategy

In modern software projects, logging is vital not only for debugging or performance monitoring but also for many critical processes such as security, compliance and user behaviour analysis. Lesser-known topics such as log efficiency and storage, privacy and anonymity, automatic event detection and log quality are important points to take into account for your logging strategy to succeed.

By creating an effective logging strategy, you can make your systems more secure, faster and more user-friendly. Keep these topics in mind, aim to get the most out of your logs, and get the best results in your projects.
