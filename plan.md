# Plan: Automated PDF Download for Invoices and Quotes

Implement professional PDF generation and download functionality for quotes and invoices to facilitate client communication.

## 1. Environment Setup
- Install dependencies: `jspdf` and `jspdf-autotable`.

## 2. Implement PDF Utility
- **File**: `src/lib/pdf-utils.ts`
- **Action**: Create a utility function `generateDocumentPDF` that:
  - Takes a `Document` object and associated `Job` data.
  - Styles the PDF with a professional header (Company Name, Registration).
  - Includes Client details (Name, Email, Address).
  - Includes Job reference (Job ID).
  - Generates a table of line items using `jspdf-autotable`.
  - Formats all amounts in South African Rands (R).
  - Adds Notes and Terms sections.
  - Adds a footer.

## 3. Update UI
- **File**: `src/pages/QuotesInvoices.tsx`
- **Action**:
  - Import `generateDocumentPDF` and `toast`.
  - Implement a `handleDownloadPDF` function that finds the correct job for a document and calls the utility.
  - Attach this function to the "Download" button in the "All Documents" table.
  - (Optional but good) Add a "Download PDF" button in the "Create Document" success flow or as an action after creation.

## 4. Final Validation
- Test PDF generation for both Quotes and Invoices.
- Verify currency formatting (R) and layout accuracy.
- Run `validate_build` to ensure no type or build errors.
