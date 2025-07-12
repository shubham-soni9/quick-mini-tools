# Our Tool Creator Setup

The project is a collection of free client-side calculators and converters.
Your goal is to create a tool.
Use Context Caching and other technique to saving cost of Gemini API

There are several phases you need to complete:

### Step 1:

Go to `app/components/`. Here you will see all the categories of tools.

### Step 2:

Pick biology category and check below tools
1. Basal Area Calculator
2. Tree Leaves Calculator
3. Tree Age Calculator
4. Tree Diameter Calculator
5. Tree Height Calculator


### Step 3:

Pick any tool. Each tool will contain 3 files. If it does not contain all 3 files, ignore it and move to the next tool folder.

### Step 4:

Each tool contains 3 files:

* a. About file (file name ends with `About.tsx`, ignore casing)
* b. FAQ file (file name ends with `faq.ts` or `faq.s`, ignore casing)
* c. Tool file (the third file, which is neither About nor FAQ, is the tool file)

### Step 5:

You need to modify each file **only if certain conditions are fulfilled**.
**Do not create new files** under any circumstances. You must **only modify** existing files.

---

### Step 6: Tool File

Start with the tool file.

### Step 7:

Check if the tool file has less than 100 lines of code.

* If **yes**, it means the tool is not implemented. Proceed to Step 8.
* If **no**, the tool is already implemented. Skip Step 8 and go to Step 9.

### Step 8:

Modify the tool file to create a fully working tool based on the tool name and category.
You can figure out what to implement using the tool name and category.

For the design, refer to `LogReductionCalculator.tsx`.
Follow the same design pattern. Make sure to:

* Keep up to 2 decimal places
* Use `recharts`
* Use DaisyUI
* Use DaisyUI cards
* Set max width and make it fully responsive and mobile-friendly.
* User colored graph with beautiful ui, not black
* Include: input fields, "About This Tool", "Calculate" button, and graphs
  Design should follow the same structure but be specific to the tool’s requirements.

---

### Step 9: About File

Now start with the About file.

### Step 10:

Check if the About file has less than 100 lines of code.

* If **yes**, the About section is not implemented. Proceed to Step 11.
* If **no**, skip Step 11 and go to Step 12.

### Step 11:

Modify the About file.
Refer to `PersonalLoanCalculatorAbout.tsx` for the structure and design pattern.
Use a similar pattern and create a detailed About section for the tool.

* Content should be at least **1500 words**
* Follow the best SEO practices
* Make the content highly relevant and helpful for the specific tool
* Target keywords related to the tool topic to improve SEO

---

### Step 12: FAQ File

Now proceed to the FAQ file.

### Step 13:

Check if the FAQ array contains fewer than 10 questions.

* If **yes**, it means FAQs are not implemented. Proceed to Step 14.
* If **no**, skip Step 14 and go to Step 15.

### Step 14:

Remove all existing FAQs.
Create **exactly 50 FAQs** that provide helpful content and cover common user questions related to the tool’s topic.
For example, a Personal Loan Calculator should have questions about:

* Personal loans
* Loan types
* Interest rates
* Repayment options
* Common user queries from Google searches

---

### Step 15:

Verify all 3 files. Then report which tool you have completed.

### Step 16:

Repeat this 30 times from Step 1 to complete atleast 5 tools

### Step 17: 

Provide list of all tool you have created and close. Don't perform any other action