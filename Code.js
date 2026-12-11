function createGoogleFormQuiz() {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Sheet10"); // Change sheet name if needed
    var data = sheet.getDataRange().getValues();
    
    var form = FormApp.create("Primus Tutors: Grammar Test"); // Create a new Google Form
    form.setIsQuiz(true); // Enable quiz mode
    form.setEmailCollectionType(FormApp.EmailCollectionType.VERIFIED);
    form.setLimitOneResponsePerUser(true);
    form.setShuffleQuestions(true);
    //form.setAllowResponseReceipts(FormApp.AllowResponseReceipts.ALWAYS); // Always send a copy of the response

    for (var i = 1; i < data.length; i++) { // Skip header row
        var question = data[i][0]; // Column A: Question
        var type = data[i][1]; // Column B: Question Type
        
        
        
        
     
        
         // Ensure options are valid strings and filter out empty ones
        var options = [data[i][2], data[i][3], data[i][4], data[i][5]]
            // Convert all options to strings, trim whitespace, and filter out empty ones
            .map(opt => (opt !== undefined && opt !== null ? String(opt).trim() : ""))
            .filter(opt => opt !== "");
        
        
        if (options.length === 0) {
            Logger.log("Skipping question due to empty options: " + question);
            continue; // Skip this question if no valid options
        }
        
        var correctAnswer = data[i][6] ? String(data[i][6]).trim() : ""; // Column G: Correct Answer
        var points = data[i][7] || 1; // Column H: Points (default 1 if empty)







// Ensure unique options (remove duplicates)
        var uniqueOptions = [...new Set(options.map(opt => opt.trim()))];

        var item;
        switch (type.toUpperCase()) {
            case "MULTIPLE_CHOICE":
                item = form.addMultipleChoiceItem().setTitle(question);
                var choices = uniqueOptions.map(option => item.createChoice(option, option === correctAnswer));
                item.setChoices(choices);
                item.setPoints(points); // Default points
                break;

            case "CHECKBOX":
                item = form.addCheckboxItem().setTitle(question);
                var correctAnswers = correctAnswer ? correctAnswer.split(",").map(a => a.trim()) : [];
                var choices = uniqueOptions.map(option => item.createChoice(option, correctAnswers.includes(option)));
                item.setChoices(choices);
                item.setPoints(points).setRequired(true); // Default points
                break;

            case "DROPDOWN":
                item = form.addListItem().setTitle(question);
                var choices = uniqueOptions.map(option => item.createChoice(option, option === correctAnswer));
                item.setChoices(choices);
                item.setPoints(points).setRequired(true); // Default points
                break;
            case "TEXT":
                item = form.addTextItem().setTitle(question);
                item.setPoints(points).setRequired(true);
                break;


            default:
                Logger.log("Unsupported question type: " + type);
        }
    }

    Logger.log("Quiz created: " + form.getPublishedUrl()); // Get form link in logs
}
