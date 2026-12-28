---
title: Send your first request
searchTitle: Send your first API request
description: Send a request, read the response, save it and add a test.
section: Get started
order: 2
---

## Send it

1. Open a new tab with ⌘T on a Mac, or Ctrl T elsewhere.
2. Choose a method and type a URL.
3. Press **Send**, or Enter in the URL bar.

If you have a cURL command, paste it into the URL bar instead. It opens as a request, with its headers and body.

## Read the response

You see the status, the time and the size, with a timing breakdown: DNS, TCP, TLS and the wait for the first byte. The body, headers, cookies and test results are next to it.

- **Find text in the body:** press ⌘F or Ctrl F with the focus in the body.
- **Filter JSON:** use JSONPath, such as `$..id`.
- **See what was really sent:** open the console with ⌘⌥C or Ctrl Alt C. It lists each request as it went over the wire, redirects included.

## Save it

Press ⌘S or Ctrl S. A saved request belongs to a collection, and can be in a folder there. Each is a YAML file of its own: see [Your files](/wiki/your-files/).

A folder or a collection can set the sign-in, and its requests inherit it. For a folder, right-click it and choose **Auth…**.

## Test it

Open the request's **Scripts** tab, choose **After response**, and write what you expect:

```js
wa.test('status is 200', () => {
  wa.expect(wa.response.status).to.equal(200);
});
```

[Write scripts](/wiki/scripts/) teaches the rest by example.

## Next

Put your base URL and keys in an [environment](/wiki/environments/), then [run the whole collection](/wiki/collection-runner/).
