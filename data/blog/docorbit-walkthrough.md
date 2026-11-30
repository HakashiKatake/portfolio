## What the recording shows

The demo starts with a small project that has DocOrbit installed. The task is to find the documentation for setting up GitHub OAuth. The recording shows the coding assistant querying the local index and finding GitHub REST documentation, including the API version header.

The OAuth-flow page itself did not appear in those search results. Near the end of the clip, the assistant checks which GitHub pages were actually indexed. That is a useful distinction when evaluating a documentation tool. A relevant search result may still lack the page needed to complete the task.

## How the tool is organized

DocOrbit resolves dependency versions and retrieves documentation for the task. The local index uses SQLite full-text search. Separate contract checks can flag mismatched endpoints or parameters. The public repository includes integration tests and the package publishing workflow.
