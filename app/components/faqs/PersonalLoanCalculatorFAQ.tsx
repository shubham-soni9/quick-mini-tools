import React from "react";
import type { FAQItem } from "./types";
import { FAQContainer } from "./shared-components";

const PERSONAL_LOAN_CALCULATOR_FAQ_DATA: FAQItem[] = [
  {
    id: 1,
    question: "What is a Personal Loan Calculator?",
    content: {
      type: "text",
      text: "A Personal Loan Calculator is a financial tool that helps you estimate the monthly EMI (Equated Monthly Installment), total interest payable, and complete repayment schedule for a personal loan. It uses the principal amount, interest rate, and loan tenure to calculate these values."
    }
  },
  {
    id: 2,
    question: "How is EMI calculated for personal loans?",
    content: {
      type: "text",
      text: "EMI is calculated using the formula: EMI = P × r × (1 + r)^n / ((1 + r)^n - 1), where P is the principal amount, r is the monthly interest rate (annual rate ÷ 12 ÷ 100), and n is the total number of months. This formula ensures that each EMI payment includes both principal and interest components."
    }
  },
  {
    id: 3,
    question: "What is the difference between simple and compound interest in loans?",
    content: {
      type: "text",
      text: "Personal loans use compound interest, not simple interest. In compound interest, interest is calculated on the remaining principal balance after each payment, which means the interest portion decreases over time while the principal portion increases. This is why early payments have higher interest components."
    }
  },
  {
    id: 4,
    question: "What is an amortization schedule?",
    content: {
      type: "text",
      text: "An amortization schedule is a complete table showing the breakdown of each EMI payment into principal and interest components, along with the remaining loan balance after each payment. It helps you understand how your loan balance decreases over time and how much interest you pay in total.",
      list: [
        "Shows month-by-month payment breakdown",
        "Displays principal and interest portions",
        "Tracks remaining loan balance",
        "Helps in financial planning"
      ]
    }
  },
  {
    id: 5,
    question: "What is the effective interest rate?",
    content: {
      type: "text",
      text: "The effective interest rate includes all costs associated with the loan, such as processing fees, and gives you the true cost of borrowing. It's higher than the nominal interest rate because it accounts for additional charges. This helps you compare loans from different lenders more accurately."
    }
  },
  {
    id: 6,
    question: "How do processing fees affect my loan?",
    content: {
      type: "text",
      text: "Processing fees are one-time charges levied by lenders for processing your loan application. They can be either a fixed amount or a percentage of the loan amount. These fees increase the total cost of your loan and affect the effective interest rate, so it's important to factor them into your calculations.",
      list: [
        "One-time charge at loan disbursal",
        "Can be fixed amount or percentage",
        "Increases total loan cost",
        "Affects effective interest rate"
      ]
    }
  },
  {
    id: 7,
    question: "What factors affect personal loan eligibility?",
    content: {
      type: "text",
      text: "Several factors determine your personal loan eligibility:",
      list: [
        "Credit score (typically 750+ preferred)",
        "Monthly income and employment stability",
        "Existing debt obligations",
        "Age (usually 21-65 years)",
        "Employment type (salaried vs self-employed)",
        "Residence stability and documentation"
      ]
    }
  },
  {
    id: 8,
    question: "How can I reduce my personal loan EMI?",
    content: {
      type: "text",
      text: "You can reduce your EMI by:",
      list: [
        "Opting for a longer loan tenure",
        "Negotiating for a lower interest rate",
        "Making a larger down payment (if applicable)",
        "Improving your credit score before applying",
        "Comparing offers from multiple lenders",
        "Considering secured loan options if available"
      ]
    }
  },
  {
    id: 9,
    question: "What are the advantages and disadvantages of personal loans?",
    content: {
      type: "text",
      text: "Advantages:",
      list: [
        "No collateral required",
        "Quick disbursal (1-7 days)",
        "Flexible end-use",
        "Fixed interest rates",
        "No restrictions on usage"
      ]
    }
  },
  {
    id: 10,
    question: "How do I use this calculator effectively?",
    content: {
      type: "text",
      text: "To use this calculator effectively:",
      list: [
        "Enter accurate loan amount and interest rate",
        "Choose appropriate tenure (years or months)",
        "Include processing fees for accurate calculations",
        "Review the amortization schedule",
        "Compare different scenarios using sample data",
        "Download or copy results for future reference"
      ]
    }
  }
];

const PersonalLoanCalculatorFAQ = () => (
  <FAQContainer title="Personal Loan Calculator FAQ" faqData={PERSONAL_LOAN_CALCULATOR_FAQ_DATA} />
);

export default PersonalLoanCalculatorFAQ; 