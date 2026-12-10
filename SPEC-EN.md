# Spec

Build a website on the latest current version of Next.js that fetches its data from https://jsonplaceholder.typicode.com/

The following jsonplaceholder endpoints must be used:
- posts
- posts/{ id }
- posts/{ id }/comments

The site must contain 3 pages:

Home page:
/
Shows a list of 12 posts with short content snippets, and has a Show More button that loads the next 12 posts.

Post page:
/post-{ id }
Shows the full text of the post.
Has a button that leads to the comments page.

Comments page:
/post-{ id }-comments
Shows the list of comments for the post and has a form for submitting a comment.
After the form is submitted, the new comment must appear on the page.
JSON Placeholder supports POST requests to /posts/{ id }/comments

Any ready-made component library may be used.

⚠️ The non-standard routing for Next.js is an important criterion for the assignment.

Creativity and demonstrating knowledge beyond what is needed for formal completion of the task are welcome.

Requirements:
- Use the App Router
- Use TypeScript
- Prepare a Dockerfile for building and running the project in it

Expected result:
- A Git repository or a zip archive containing all project files
