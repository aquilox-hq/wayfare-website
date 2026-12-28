---
title: Import and export
searchTitle: Import from Postman, OpenAPI, Bruno and cURL
description: Bring collections from Postman, OpenAPI, Bruno or cURL, and take yours elsewhere.
section: Get started
order: 3
---

## Import

Open the search with ⌘K or Ctrl K and choose **Import collection**. Pick the format, then drop the file on the dialog.

| Format | What to give |
|---|---|
| Wayfare | A `.json` file exported from Wayfare, with its environments |
| Postman collection | A `.json` file, version 2.0 or 2.1 |
| Postman environment | A `.json` file. Postman keeps environments apart from collections, so import each one |
| OpenAPI 3 | A JSON or YAML file. You get a request for each path, and an environment for the server and sign-in values |
| Bruno | A `.yml` file, exported with Share → Single File (YAML). Scripts are left out |

For a single request, paste its cURL command into the URL bar.

### Coming from Postman

Most `pm.*` scripts run as they are. These things do not come along:

- scripts that use `pm.sendRequest` or `require()`
- scripts of folders and collections
- collection variables
- GraphQL bodies

Wayfare lists what it could not import. [Scripts from Postman](/wiki/scripts/#scripts-from-postman) has the details.

## Export

| Format | What is in it |
|---|---|
| Wayfare | The collection and every environment, with all values except the Secret ones |
| Postman collection | Version 2.1, without environments. Scripts that use `wa.*` do not run in Postman |

A Wayfare export holds your environments' plain values, so keep the file private.

To share one request, right-click its tab and choose **Copy as cURL**. Check the command for tokens before you send it to anyone.
