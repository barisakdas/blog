---
baslik: "An Orchestration Tale: Little Red Riding Kubernetes (Part I)"
tarih: 2024-07-16
ozet: "Once upon a time, in the world of software development, there was a land where giant applications ran and servers managed independently of each other reigned."
konu: bulut
ceviri: bir-orkestrasyon-masali-kirmizi-baslikli-kubernetes-part-i
taslak: true
---

Once upon a time, in the world of software development, there was a land where giant applications ran and servers managed independently of each other reigned. This land was full of developers' nightmares and system administrators' never-ending shifts. Just then, in the middle of all this hardship, a hero named Kubernetes was born. Here is a tale of the epic origins of Kubernetes and how it changed the modern software world…

## Chapter 1: The hardships of the old world

![](../gorsel/bir-orkestrasyon-masali-kirmizi-baslikli-kubernetes-part-i/1.webp)

### 1.1 Monolithic applications and fixed infrastructures

In this fairy-tale land, applications were usually built as monoliths. These giant piles of software held a great many different functions joined in a single code base. Think of an e-commerce site: many functions such as product management, order processing, user accounts and payment systems were gathered in one giant application. Monolithic applications of this kind made development and maintenance quite difficult.

Monolithic structures put a heavy burden on developers. Even a small change in one part of the application could affect the whole system and call for extensive testing. Any error could bring the whole system down, and that could cause big problems for users. Development was slow and cumbersome, because every new feature or fix had to be made in one large code base.

### 1.2 High hardware costs

Running these giant applications took powerful and expensive hardware. Every new application or update usually required new servers and equipment. For the kingdoms, this meant great costs. What's more, managing and maintaining this hardware called for an expertise of its own. Matters such as running data centres, energy consumption and physical security were a heavy operational burden for the kingdoms.

### 1.3 Manual deployment and upgrade processes

Applications were usually deployed and upgraded by hand. This was time-consuming and open to human error. Releasing a new version of an application could take days, even weeks. When a problem came up, rolling back was hard and laborious. Manual processes made errors more likely and required developers to work on the system constantly.

For example, when a financial services kingdom wanted to release a new banking application, its system administrators had to work for days preparing servers, installing software and setting up configurations. Along the way, any small mistake could lead to big problems and leave customers unhappy.

### 1.4 Scalability problems

Another big problem with monolithic applications was scalability. When traffic rose or demand exploded, the performance of the whole application suffered. Scaling the application usually meant adding new hardware, and that was costly and slow. Having to scale the entire application also lowered efficiency. For example, when only a payment service module needed more resources, having to scale the whole application wasted resources.

### 1.5 Dependencies and integration difficulties

There were tight dependencies between the different components of applications. These dependencies made development and maintenance even harder. A change in one component could affect the others and lead to integration problems. This caused serious trouble, especially in large and complex systems.

There was an insurance kingdom, with a system that had to integrate different functions such as policy management, claims processing and customer management. A change made in this system could affect all the other components and lead to serious integration problems.

## Chapter 2: The birth of Kubernetes

In this land there was a great and glorious technology kingdom named Google. This kingdom had giant data centres to serve its users all over the world. But managing these data centres was as hard as taming a giant dragon. Fortunately, a group of engineers from among Google's sages developed an orchestration system they called Borg. Borg succeeded in managing Google's infrastructure and running its applications more efficiently. But this powerful tool could be used only within Google's borders.

![](../gorsel/bir-orkestrasyon-masali-kirmizi-baslikli-kubernetes-part-i/2.webp)

### 2.1 Google's secret weapon: Borg

Google achieved great success with Borg. Borg was a special orchestration system that Google had developed to manage its giant infrastructure. It made it possible to deploy, manage and scale applications efficiently. Thanks to this, Google's engineers could run their applications quickly and reliably and scale their systems with ease. But Borg was a closed system, designed only for Google's internal needs.

Borg's power let Google serve its applications quickly and reliably all over the world. For example, when you watched a video on YouTube, Borg was working in the background to get that video to you as fast as possible. But this power needed to be opened up to the outside world.

### 2.2 Twitter's choice: Mesos

Meanwhile Twitter, another great technology kingdom, was struggling with hardships of its own. Twitter had to deliver instant messages to millions of users around the world. It found the tool it was looking for in Mesos, which the sages of the University of California, Berkeley had started as a research project. Mesos was a flexible and powerful tool that made large-scale applications easier to manage. Twitter began using Mesos in 2010 and developed a tool of its own, named Aurora, to run its services on top of it.

Unlike Borg, Mesos was open to the outside world. It was an open source Apache project, and other kingdoms made use of it too. Airbnb, for example, ran Hadoop and Spark on Mesos for its large-scale data processing. Google's sages, for their part, had years of experience with Borg, and that experience was still behind the walls of the kingdom.

### 2.3 Google's new vision: Kubernetes

Google's sages decided to start a new project to bring the power of Borg to a wider audience. The name of this new project would be "Kubernetes", which means the guide of sailors. Kubernetes was designed with the experience they had gained from Borg, but to be more flexible and user-friendly. Its main aim was to make applications and services more portable and scalable. And most importantly, Kubernetes would be open source, so developers all over the world could contribute to the project.

## Chapter 3: What was different and new about Kubernetes

![](../gorsel/bir-orkestrasyon-masali-kirmizi-baslikli-kubernetes-part-i/3.webp)

### 3.1 Winds of change: The basic differences of Kubernetes

As the years went by, there were developers in the software world living within the limits of the old orchestration systems. But one day a new hero was born: Kubernetes. This hero brought innovations that would revolutionise the software world, and changed developers' lives at the root.

### 3.2 Open source and community support

One of the greatest spells of Kubernetes was that it was open source. By giving this powerful tool to the world, Google let it grow with the contributions of thousands of developers. This made Kubernetes popular quickly and opened the doors to innovation. With the support of the community, Kubernetes became more powerful and flexible with every passing day.

### 3.3 Portability: The same power everywhere

Kubernetes was not tied to any cloud provider. It could run smoothly on different platforms such as Google Cloud, AWS and Azure. This gave developers great freedom. For example, when a game development kingdom wanted to run its servers both in its own data centre and on various cloud providers, it could make these moves easily thanks to the power of Kubernetes. So the game servers always performed at their best and offered players an uninterrupted experience.

### 3.4 Flexibility and microservice architecture

Kubernetes made it easy to manage applications based on a microservice architecture. This made applications more modular and manageable. When a health technology kingdom built its hospital management system with a microservice architecture, it could update and manage each module independently. This way the system was always up to date and reliable.

### 3.5 Automatic scaling and self-healing

Kubernetes could scale automatically when the load increased. This kept applications performing well and improved the user experience. Kubernetes also had self-healing abilities. When a component failed, Kubernetes restarted it automatically and kept the system running. For example, an e-commerce site launching a big discount campaign could handle the growing traffic smoothly thanks to Kubernetes.

### 3.6 Containerisation: The magic capsules of applications

By using container technology, Kubernetes made applications more portable and isolated. Containers kept applications and their dependencies together, so they could run the same way in every environment. When a financial services kingdom developed a new payment system, it could package the system in containers and run it the same way everywhere. This brought consistency between the development, test and production environments and kept errors to a minimum.

### 3.7 Continuous integration and delivery (CI/CD)

Kubernetes made CI/CD processes more efficient. New versions of applications could be released quickly and rolled back easily. This sped up development and allowed errors to be detected and fixed faster. A media kingdom wanted to keep updating its news application to bring its users the latest content. Thanks to Kubernetes, its developers could test new features quickly and release them without errors.

### 3.8 Resource efficiency: Smart resource management

Kubernetes made it possible to use resources more efficiently. Applications could take the resources they needed dynamically and release them again. This helped reduce costs and improve performance. For example, an advertising technology kingdom that ran big data analyses used Kubernetes to adjust the resources its analysis jobs needed dynamically, and so lowered its costs and improved its performance.

And so Kubernetes became a legend in the software world. With the magical features it offered developers, it revolutionised modern software development and set the winds of change blowing.

## Chapter 4: The rise of Kubernetes

![](../gorsel/bir-orkestrasyon-masali-kirmizi-baslikli-kubernetes-part-i/4.webp)

### 4.1 Great success in small steps

Kubernetes began to achieve great success in small steps. In the autumn of 2013, a small team of Google engineers who knew Borg set to work on an open source orchestration system. On 6 June 2014 the first code of Kubernetes was pushed to GitHub, and a few days later the project was announced to the world. While Google went on running its own work on Borg, Kubernetes grew up in full view of everyone from the start. Version 1.0, the first stable release, came out on 21 July 2015. With these steps, the magical journey of Kubernetes really began.

### 4.2 Community support and rapid development

The announcement of Kubernetes as open source caused great excitement in all the kingdoms. Developers with magic hands began to discover the flexibility and portability it offered. In a short time Kubernetes was adopted and supported by a wide community of sages. By adding new features to Kubernetes and fixing its bugs, this community made the project develop quickly.

The community's contributions helped Kubernetes mature fast and gain new abilities. For example, its scalability features were developed further with the community's contributions. Its self-healing abilities made applications more reliable and resilient. As a result Kubernetes was adopted not only by the technology giants but also by small and medium-sized businesses.

### 4.3 Adoption by the great kingdoms

Kubernetes was soon adopted by the great kingdoms as well. For example, technology kingdoms such as IBM, Red Hat and Microsoft began to integrate Kubernetes into their own platforms. Thanks to the flexibility and portability of Kubernetes, these kingdoms could offer their customers better services.

IBM offered its customers a more powerful and flexible container management solution by using Kubernetes in the platform named Red Hat OpenShift. With Azure Kubernetes Service (AKS), Microsoft offered cloud-based Kubernetes services and let its customers manage their applications more easily and quickly. The support of these great kingdoms made Kubernetes even more popular and helped it spread around the world.

### 4.4 The widening areas of use

The rise of Kubernetes also widened the areas in which it was used. It was now used not only for web applications but also in data processing, machine learning, IoT and many other fields. Its flexible structure let it offer solutions for different fields and different needs.

For example, a financial services kingdom could run its big data analyses and machine learning models more efficiently with Kubernetes. This let the kingdom offer its customers faster and more accurate services. In the same way, a health technology kingdom could manage patient data securely and use its analytics tools more effectively thanks to Kubernetes.

### 4.5 Becoming a standard in the technology world

Kubernetes soon became a standard in the technology world. Many kingdoms developing a new application now chose Kubernetes. The reason was the flexibility, scalability and portability it provided. Kubernetes let developers deploy their applications more quickly and reliably.

Along with this, the ecosystem around Kubernetes grew quickly too. Famous wizards such as Helm, Istio and Prometheus integrated with Kubernetes and began to offer more powerful and comprehensive solutions. These wizards made the work of Kubernetes users even easier and increased its adoption.

### 4.6 Real-world examples

The success of Kubernetes was proven by many real-world examples. Airbnb, for example, could offer its users around the world a fast and reliable service by using Kubernetes. Thanks to Kubernetes, Airbnb's infrastructure could adapt easily to large swings in traffic, and the user experience improved.

Similarly, Spotify made its music streaming services more efficient by using Kubernetes. Thanks to Kubernetes, Spotify's engineers could test new features quickly and offer their users an uninterrupted music experience.

### 4.7 Looking to the future

The rise of Kubernetes was the herald of a great revolution in the software world. By offering developers and kingdoms more flexible, portable and scalable solutions, Kubernetes changed modern application development and deployment at the root. The innovations it brought began a new age in the software world and paved the way for even greater successes in the future.

## To be continued

![](../gorsel/bir-orkestrasyon-masali-kirmizi-baslikli-kubernetes-part-i/5.webp)

For the rest of the story, please continue with the second article.

## Other posts in the series

- [An Orchestration Tale: Little Red Riding Kubernetes (Part II, in Turkish)](../../../yazi/bir-orkestrasyon-masali-kirmizi-baslikli-kubernetes-part-ii/)
