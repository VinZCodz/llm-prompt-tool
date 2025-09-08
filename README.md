# llm-prompt-tool

Basic LLM invocation with system prompt and tooling.

-------
### System Prompt:

1. Zero-shot prompt.
2. Few-Shot prompt, using xml tags.
3. CoT: Chain of Thought prompt.
----------------
**Structured O/P:**
1. JSON Schema: separately defined and validated thru zod.
```
response_format: {
    type: "json_schema",
    json_schema: {
        ...
```
2. JSON Object: format is defined in prompt.
```
response_format: { type: "json_object" }
```
3. Only in Prompt: simple inline prompt json key value
```
{ sentiment : Negative }
```
--------

### Tool Calling:

Perform actions beyond simple text generation and also augment with knowledge post cutoff.

Idea:
1. Use tools to perform real time actions, CRUD ops on DB, to make API calls. 
2. Thus reducing all business apps to be just tools for LLM, or rather more focused SLM (small language model) to consume and perform CRUD.

**Groq's Compound systems:**

Built in tool integration for taking action and intelligently uses external tools, such as web search and code execution + base of powerful models.

<TODO: Add FastMCP and @tool from Langchain>


