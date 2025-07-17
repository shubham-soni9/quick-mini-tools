# Our Tool Creator Setup

The project is a collection of free client-side calculators and converters.
Your goal is to create a simple excel sheet which contain all the tools status
Use Context Caching and other technique to saving cost of Gemini API

There are several phases you need to complete:

### Step 1:

Go to `app/components/`. Here you will see all the categories of tools.

### Step 2:

Pick category one by one. Pick tool in alphabetically. 

### Step 3:

Each tool contains 3 files:

* a. About file (file name ends with `About.tsx`, ignore casing)
* b. FAQ file (file name ends with `faq.ts` or `faq.s`, ignore casing)
* c. Tool file (the third file, which is neither About nor FAQ, is the tool file)

### Step 6: Tool File

Check Each File
1. If file contains less than 100 line of code, then it is not implemented. mark as No, else Yes.



### Step 7: Excel Sheet
1. Updated this into a excel sheet. we should have a excel sheet at the root of project, which will contain list of all tool name and status of each file for each tool name. So, 4 column. first column name of tool, tool status, about status, faqs status

### Step 8: Repeat
1. Again repeat for next tool untill all tool is not checked 