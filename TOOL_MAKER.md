# Our Tool Creator Setup

The project is a collection of free client-side calculators and converters.
Your goal is to create a tool.
Use Context Caching and other technique to saving cost of Gemini API

There are several phases you need to complete:

### Step 1:

Go to `app/components/`. Here you will see all the categories of tools.

### Step 2:

Pick construction category and check tools
1. Ellipse Calculator
2. Hexagon Calculator
3. Octagon Calculator
4. Parallelogram Calculator
5. Pentagon Calculator
6. Rectangle Calculator
7. Rhombus Calculator
8. Sphere Calculator
9. Square Calculator
10. Trapezoid Calculator
11. Triangle Calculator
12. Volume Calculator
13. Ready Mix Concrete Calculator
14. Flooring Calculator
15. Hardwood Flooring Calculator
16. Laminate Flooring Calculator
17. Marble Tile Calculator
18. Mosaic Tile Calculator
19. Porcelain Tile Calculator
20. Stone Tile Calculator
21. Vinyl Flooring Calculator
22. Metal Roofing Calculator
23. Roof Pitch Calculator
24. Roofing Calculator
25. Shingle Calculator
26. Slate Roofing Calculator
27. Tile Roofing Calculator
28. Foundation Calculator
29. Joist Calculator
30. Load Calculator
31. Retaining Wall Calculator
32. Steel Beam Calculator
33. Truss Calculator
34. Wall Calculator
35. Electrical Load Calculator
36. Electrical Wire Calculator
37. Outlet Calculator
38. Panel Board Calculator
39. Voltage Drop Calculator
40. Drainage Calculator
41. Pipe Calculator
42. Plumbing Fixture Calculator
43. Septic Tank Calculator
44. Water Heater Calculator
45. Water Supply Calculator
46. Duct Calculator
47. Heating Calculator
48. HVAC Load Calculator
49. Ventilation Calculator
50. Driveway Calculator
51. Fence Calculator
52. Garden Calculator
53. Patio Calculator
54. Paving Calculator
55. Pool Calculator
56. Sprinkler Calculator
57. Walkway Calculator
58. Labor Cost Calculator
59. Material Cost Calculator
60. Project Cost Calculator
61. Square Footage Calculator
62. Gradient Calculator
63. Insulation Calculator
64. Paint Calculator
65. Siding Calculator
66. Stair Calculator
67. Window Calculator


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

Repeat this until all 67 listed tools is completed in Step 2

### Step 17: 

Provide list of all tool you have created and close. Don't perform any other action