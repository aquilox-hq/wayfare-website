---
title: Environments and variables
searchTitle: API environments and variables
description: Keep base URLs and keys in one place, encrypt the secret ones and protect production.
section: Everyday use
order: 1
---

An environment is a set of variables, such as `baseUrl` and `token`. Make one for each place you send to, such as Local, Staging and Production, and switch between them without changing a request.

## Make one

1. Open **Environments** in the sidebar.
2. Make an environment and add your variables, in the table or as JSON.
3. Press **Make active** to use it.

Environments are shared by all your collections.

## Use a variable

Write its name in double braces. It works in the URL, headers, body, form fields and sign-in fields:

```
{{baseUrl}}/users/{{userId}}
```

Scripts can read and set variables too, for example to [keep a token after signing in](/wiki/scripts/#keep-a-token-after-signing-in).

## Mark secrets

Click a variable's type to change it from Default to **Secret**. Its value is then hidden on screen, encrypted on disk and left out of exports.

**Other values are stored as plain text,** so mark every token, password and key. A Secret value can only be decrypted with the key on your computer: see [Your files](/wiki/your-files/#secrets).

## Protect production

Turn on **Protect this environment**. While it is in use, the Send button is red and names it. Your own requests are not blocked, but [AI agents](/wiki/agent-safety/) are refused.
