# **App Name**: Student Info Hub

## Core Features:

- Student Data Entry: Allow users to enter student information, including name, ID, contact details, and relevant academic data. Input fields should correspond to columns in the table.
- Table Generation and Display: Generate an interactive table from the student data, with sortable columns for easy data management. Enable the ability to search by 'name'.
- Data Storage and Retrieval: Store student information securely. Allow retrieval of individual student records, and filtering to find multiple matching students using Firestore.
- Data Validation: Add input validation to avoid common data entry errors.
- User role & permission management: Allow only admin user to create, modify or delete entries, for data integrity and protection.

## Style Guidelines:

- Primary color: Light grey-blue (#A7C4BC), provides a professional but friendly impression. In HSL, this hue is similar to classic UI blues, but it is substantially desaturated to feel calming. This also improves readability by allowing other elements to contrast strongly with it.
- Background color: Almost white (#F4F6F4), consistent with other professional websites and apps, keeps interface brightness high, preventing user fatigue. HSL values are close to those of the primary color, which ties them together visually.
- Accent color: Warm orange (#D98E42), draws user attention to the important actions. Chosen because orange sits roughly 30 degrees from blue on the color wheel.
- Body and headline font: 'Inter' (sans-serif), which is suitable for displaying tabular data because its neutral modern style helps avoid distraction. Also it looks good in short or long texts.
- Use simple, clear icons to represent actions like editing or deleting student records.
- Layout is clean and tabular for efficient data display, using white space and visual dividers to avoid clutter.
- Use subtle transitions to highlight selected rows or columns to keep the UI feeling responsive and interactive.