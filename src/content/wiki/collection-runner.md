---
title: Run a collection
searchTitle: Run and test an API collection
description: Send a folder or a whole collection in order, and see which tests failed.
section: Everyday use
order: 3
---

A run sends the requests of a folder or a collection one after another and runs their tests. A variable that one request sets is there for the next, so a sign-in at the top can give its token to the others.

## Start a run

1. Right-click a folder and choose **Run Folder**. For the whole collection, open the search with ⌘K or Ctrl K and choose **Run collection**.
2. Choose the requests, and drag them into the order you want.
3. Check the settings, then press **Start run**.

| Setting | What it does |
|---|---|
| Environment | Where the variables come from |
| Iterations | How many times to go through the requests |
| Delay (ms) | How long to wait between requests |
| Stop on first failure | Does not send the requests after a failure |
| Keep variable values | Saves what scripts set, after the run |
| Keep responses | Keeps bodies and headers to look at afterwards |

One run sends at most 5,000 requests.

## Read the results

A live log shows each request as it is sent. When the run ends, the results page lists what passed and what failed, with the reason.

A request without tests passes whatever the server answers, even a 404 or a 500. Give each one [a test](/wiki/scripts/#your-first-test).

## Look back

**Test history** keeps your last 50 runs. A run that you stopped counts as neither passed nor failed. You can export a run as JSON or JUnit XML.

## Run it in a pipeline

`wayfare-cli` does the same without the app. See the [command line guide](/wiki/cli/).
