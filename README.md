# Welcome to Lendloop

![Hero Section](public/hero.png)

LendLoop is a neighborhood tool-lending board that helps people share
tools within their communities. Members can list tools they are willing
to lend, discover tools shared by neighbors, request to borrow them for
a date range, and manage the lending process.

The application uses **Next.js**, **Clerk**, and **Convex**, with
**n8n** handling notification and overdue-reminder workflows.

## Technology stack

|Technology|Responsibility|
|---|---|
|Next.js App Router|Application UI and routing|
|TypeScript|Type safety across the application|
|Clerk|User authentication and identity|
|Convex|Database, queries, mutations, and backend authorization|


## Features
### Public experience


-   Browse a read-only list of available tools.
-   See each tool's name and category without exposing owner
    information.
-   Sign in through Clerk to access lending and borrowing features.

### Signed-in experience

-   Create tool listings with a name, category, condition, and
    description.
-   Edit or delete your own listings.
-   Browse tools and filter by category and availability.
-   Request to borrow a tool for a selected date range.
-   View your listings, outgoing requests, and incoming requests.
-   Approve or decline requests for your listings.
-   Mark an active loan as returned.
