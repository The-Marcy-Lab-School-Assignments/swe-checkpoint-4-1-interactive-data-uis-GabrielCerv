# Short Response Questions

Answer each of these questions completely but concisely. Use the proper technical terminology. You may refer to the [Marcy Lab School Docs](https://marcylabschool.gitbook.io/marcy-lab-school-docs) or Google but do NOT copy and paste definitions or explanations verbatim. 

You can earn up to 6 points for each response (3 points for writing quality, 3 points for technical content). 

Before submitting your responses, use a spell checker / AI to ensure that you have no grammar or spelling mistakes.

## Question 1: Asynchronous Code

Functions like `fetch()` are "asynchronous". Explain what that means and why it is so important to be able to execute code asynchronously?

**Your Answer:**
Asynchronous code is run after synchronous code is immediately run and is used to be like a follow up/background function. The function `fetch()` runs but does not stop the sequence of synchronous code from running, it just continues until its turn comes up, and code is read from top to bottom in synchronous order.

## Question 2: GET vs. POST

What is the difference between a `GET` request and a `POST` request? Provide examples in real world applications where each might be used under the hood?

**Your Answer:**
The difference between `GET` request and a `POST` request, is that `GET` request is used when you want to gather data, via a database/server that you do not have access to or have any information about but attempting to receive. For `GET` nothing is changed during rather things are read.  A `POST` request is when you have access to a dataset and you are attempting to send that data over to another server. `POST`on the other hand alters/changes or even creates things.

## Question 3: What is Vite and Why Use It?

What is Vite? What problem does it solve? And are there alternatives?

**Your Answer:**

Vite is a building tool server that allows for an altered functionality than other web development servers, alike the dev server which you can change things locally on a development server that has instant alterations. There are alternatives like Webpack, Parcel, and ESbuild which Vite actually utilizes in part of its system for certain tasks. 