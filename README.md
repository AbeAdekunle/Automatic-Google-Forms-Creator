# Automatic-Google-Forms-Creator
This App Script code creates a new Google Forms, automatically set questions (in this case, multiple-choice questions) from Google Sheets and also sets the correct option and the points.

# Google Forms Quiz Generator – Google Apps Script

A Google Apps Script automation that generates a Google Forms quiz directly from questions stored in Google Sheets. It supports multiple question formats, configurable scoring, automatic answer-key assignment, and quiz settings, significantly reducing the manual effort involved in creating online assessments.

## 1. Project Overview

Creating online quizzes manually in Google Forms can be time-consuming, particularly when dealing with large question banks.

This project automates the process by reading questions and their corresponding answers from a Google Sheets spreadsheet and using the Google Forms service to generate a fully configured quiz.

The script processes each spreadsheet row, identifies the question type, validates the available options, assigns correct answers, and applies the specified point values.

The generated form is automatically configured as a quiz with verified email collection, one response per user, and shuffled questions.

## 2. Key Features

- **Automated Form Generation:** Creates a new Google Form using questions stored in Google Sheets.
- **Multiple Question Types:** Supports multiple-choice, checkbox, dropdown, and short-text questions.
- **Automatic Answer-Key Assignment:** Identifies and marks correct answers using the spreadsheet's answer column.
- **Flexible Scoring:** Assigns custom point values to questions, with a default of one point.
- **Data Validation:** Removes empty answer options and skips questions without valid options.
- **Duplicate Option Removal:** Eliminates duplicate answer choices before adding them to the form.
- **Quiz Configuration:** Automatically enables quiz mode and configures response settings.
- **Response Restrictions:** Collects verified email addresses and limits respondents to one response per user.
- **Question Randomisation:** Shuffles the order of questions in the generated form.
- **Execution Logging:** Records skipped questions, unsupported question types, and the generated form's published URL.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| Google Apps Script | Automation and application logic |
| JavaScript | Data processing and control flow |
| Google Sheets | Question bank and assessment data source |
| Google Forms Service | Dynamic quiz creation and configuration |

## 4. Spreadsheet Structure

The script reads assessment data from a worksheet named `Sheet10` in the active Google Spreadsheet.

Each row represents one question, while the first row contains column headers.

### Required column arrangement

| Column | Field | Description |
|---|---|---|
| A | Question | The question displayed to respondents |
| B | Question Type | The type of question to generate |
| C | Option A | First answer option |
| D | Option B | Second answer option |
| E | Option C | Third answer option |
| F | Option D | Fourth answer option |
| G | Correct Answer | The correct answer or answers |
| H | Points | Score assigned to the question |

### Example spreadsheet data

| Question | Question Type | Option A | Option B | Option C | Option D | Correct Answer | Points |
|---|---|---|---|---|---|---|---|
| Which word is a noun? | MULTIPLE_CHOICE | Quickly | Happiness | Run | Beautiful | Happiness | 2 |
| Select all the conjunctions. | CHECKBOX | And | Beautiful | But | Quickly | And, But | 3 |
| Choose the correct article. | DROPDOWN | A | An | The | Some | An | 1 |
| What is the plural of child? | TEXT | | | | | | 2 |

**Important:** The script expects the question type to be specified using one of the supported values. Question types are case-insensitive because the script converts them to uppercase before processing.

## 5. Supported Question Types

### Multiple Choice – `MULTIPLE_CHOICE`

Creates a multiple-choice question where respondents can select one answer.

- Uses the correct answer in Column G to identify the correct option.
- Assigns the specified point value.
- Removes duplicate options.

### Checkbox – `CHECKBOX`

Creates a question where respondents can select multiple answers.

- Supports multiple correct answers.
- Correct answers must be separated by commas in Column G.
- Marks each matching option as correct.
- Makes the question compulsory.

Example:

`And, But`

### Dropdown – `DROPDOWN`

Creates a dropdown question where respondents select one answer from a list.

- Uses the answer in Column G as the correct answer.
- Assigns the specified point value.
- Makes the question compulsory.

### Short Text – `TEXT`

Creates a short-answer text question.

- Requires respondents to enter an answer.
- Assigns the specified point value.
- Makes the question compulsory.

**Note:** Although the script assigns points to text questions, it does not configure an expected answer or automatic answer validation. These questions may therefore require manual grading or additional answer-key logic.

## 6. How the Script Works

The application follows a straightforward processing workflow:

1. **Access the spreadsheet:** Opens the active Google Spreadsheet and retrieves the worksheet named `Sheet10`.
2. **Retrieve question data:** Reads all populated cells into a JavaScript array.
3. **Create the Google Form:** Generates a new form titled `Primus Tutors: Grammar Test`.
4. **Configure quiz settings:** Enables quiz mode, verified email collection, one response per user, and question shuffling.
5. **Process questions:** Iterates through the spreadsheet rows, starting from the second row to skip the headers.
6. **Validate answer options:** Converts options to strings, trims whitespace, removes empty entries, and eliminates duplicates.
7. **Identify correct answers:** Reads the correct answer from Column G and compares it with the available options.
8. **Generate questions:** Creates the appropriate Google Forms item based on the specified question type.
9. **Assign scores:** Applies the point value in Column H or defaults to one point.
10. **Publish the result:** Retrieves the generated form's published URL and writes it to the execution logs.

## 7. Installation and Setup

### Prerequisites

- A Google account.
- Access to Google Sheets.
- Access to Google Apps Script.
- A Google Spreadsheet containing the question bank.

### Step 1: Prepare the spreadsheet

1. Create a Google Spreadsheet.
2. Rename the worksheet to `Sheet10`, or modify the worksheet name in the script.
3. Arrange the columns according to the spreadsheet structure documented above.
4. Enter your questions, options, correct answers, and point values.

### Step 2: Open Google Apps Script

1. Open the Google Spreadsheet.
2. Navigate to **Extensions → Apps Script**.
3. Create a new script file.
4. Paste the supplied JavaScript function into the editor.

### Step 3: Save and execute

1. Save the project.
2. Select `createGoogleFormQuiz` from the function dropdown.
3. Click **Run**.
4. Authorise the requested Google permissions when prompted.

The script requires permission to access the spreadsheet and create and configure Google Forms.

### Step 4: Retrieve the generated form

After execution:

1. Open the Apps Script execution logs.
2. Locate the message beginning with `Quiz created:`.
3. Copy the published Google Forms URL.

The generated form is ready for review and distribution.

## 8. Quiz Configuration

The script automatically applies the following settings:

| Setting | Configuration |
|---|---|
| Form title | Primus Tutors: Grammar Test |
| Quiz mode | Enabled |
| Email collection | Verified email addresses |
| Response limit | One response per user |
| Question order | Shuffled |
| Response receipts | Not explicitly enabled |

The script also contains an optional, commented-out setting for always sending respondents a copy of their responses.

## 9. Data Validation and Error Handling

Several safeguards are implemented to improve the reliability of form generation.

### Empty answer options

The script removes empty options after converting values to strings and trimming whitespace.

Questions with no valid answer options are skipped and recorded in the execution logs.

### Duplicate answer options

Duplicate options are removed using JavaScript's `Set` object.

This prevents identical choices from appearing multiple times in a question.

### Default point values

If the points column is empty or contains a falsy value, the script assigns one point.

### Unsupported question types

If a question type does not match any supported case, the script records an unsupported-question-type message in the execution logs.

### Missing or invalid data

The script performs basic option validation but does not comprehensively validate every spreadsheet field. For example, it does not verify that every multiple-choice question has a correct answer matching one of its options.

## 10. Project Limitations and Considerations

The current implementation has some limitations:

- **Fixed worksheet name:** The script expects a worksheet named `Sheet10` unless modified.
- **Fixed form title:** Every execution creates a form titled `Primus Tutors: Grammar Test`.
- **New form on every execution:** Running the function again creates another form rather than updating an existing one.
- **Limited answer options:** The spreadsheet structure supports a maximum of four answer options per question.
- **Text-question grading:** Short-text questions do not have an automatically configured expected answer.
- **Basic data validation:** Missing questions, invalid point values, and mismatched correct answers are not comprehensively checked.
- **No duplicate-form prevention:** The script does not check whether a quiz has already been generated.
- **No automatic spreadsheet feedback:** The generated form URL is written to the execution logs rather than saved back into the spreadsheet.

## 11. Potential Improvements

The project can be extended with additional functionality, including:

- Configurable form titles and descriptions.
- Support for more than four answer options.
- Automatic answer validation for short-text questions.
- Improved spreadsheet validation and error reporting.
- Saving generated form URLs back into Google Sheets.
- A custom spreadsheet menu for generating quizzes without opening Apps Script.
- Support for images, sections, and question explanations.
- Configurable quiz settings, including response receipts and question randomisation.
- Prevention of accidental duplicate form generation.

## 12. Security and Permissions

The script uses Google's built-in Apps Script services rather than external APIs or third-party libraries.

When executed, Google requests the necessary permissions to access the spreadsheet and create and configure Google Forms.

No external server or separately maintained database is required.

## 13. Project Information

**Project Name:** Google Forms Quiz Generator

**Language:** JavaScript (Google Apps Script)

**Platform:** Google Workspace

**Primary Purpose:** Automating the generation of online quizzes from spreadsheet-based question banks.

**Developed for:** Primus Tutors
