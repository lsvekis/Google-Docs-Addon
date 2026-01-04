/**
 * Doc Cleanup Tools — Google Docs Workspace Add-on (UI)
 * Shows a sidebar panel with buttons that run cleanup actions on the current doc.
 */

function onHomepage(e) {
  const card = CardService.newCardBuilder()
    .setHeader(
      CardService.newCardHeader()
        .setTitle("Doc Cleanup Tools")
        .setSubtitle("Run formatting + cleanup actions on the current document")
    )
    .addSection(buildActionsSection_())
    .build();

  return [card];
}

function buildActionsSection_() {
  const section = CardService.newCardSection()
    .addWidget(
      CardService.newTextParagraph()
        .setText("Choose an action below. These run on the <b>currently open</b> Google Doc.")
    );

  // Headings & lists
  section.addWidget(button_("Reduce heading levels by one (H1→H2…)", "run_reduceHeadingLevelsByOne"));
  section.addWidget(button_("Convert bullets to dashes", "run_convertBulletsToDashes"));
  section.addWidget(button_("Flatten all list indentation (nesting → 0)", "run_flattenAllListIndentation"));

  // Spacing + typography
  section.addWidget(button_("Set Normal text to 12px", "run_setNormalTextTo12px"));
  section.addWidget(button_("Remove spacing before/after (all paragraphs)", "run_removeParagraphSpacingBeforeAfter"));
  section.addWidget(button_("Set line spacing to 1 (all paragraphs)", "run_setLineSpacingToOne"));

  // Cleanup
  section.addWidget(button_("Remove ghost lines after bullets", "run_removeGhostLinesAfterBullets"));
  section.addWidget(button_("Remove ALL empty lines", "run_removeAllEmptyLines"));
  section.addWidget(button_("Remove extra empty lines (collapse runs)", "run_removeExtraEmptyLines"));
  section.addWidget(button_("Remove leading whitespace", "run_removeLeadingWhitespaceInParagraphText"));
  section.addWidget(button_("Remove ALL indents + flatten + trim whitespace", "run_removeIndents_everything"));

  return section;
}

function button_(label, fnName) {
  return CardService.newTextButton()
    .setText(label)
    .setOnClickAction(CardService.newAction().setFunctionName(fnName));
}

function notify_(msg) {
  return CardService.newActionResponseBuilder()
    .setNotification(CardService.newNotification().setText(msg))
    .build();
}

function runSafely_(label, fn) {
  try {
    fn();
    return notify_("✅ Done: " + label);
  } catch (err) {
    return notify_("❌ Error: " + (err && err.message ? err.message : String(err)));
  }
}

/** Button wrappers */
function run_setNormalTextTo12px() { return runSafely_("Set Normal text to 12px", setNormalTextTo12px); }
function run_removeParagraphSpacingBeforeAfter() { return runSafely_("Removed spacing before/after", removeParagraphSpacingBeforeAfter); }
function run_setLineSpacingToOne() { return runSafely_("Set line spacing to 1", setLineSpacingToOne); }
function run_removeAllEmptyLines() { return runSafely_("Removed ALL empty lines", removeAllEmptyLines); }
function run_reduceHeadingLevelsByOne() { return runSafely_("Reduced heading levels by one", reduceHeadingLevelsByOne); }
function run_removeGhostLinesAfterBullets() { return runSafely_("Removed ghost lines after bullets", removeGhostLinesAfterBullets); }
function run_convertBulletsToDashes() { return runSafely_("Converted bullets to dashes", convertBulletsToDashes); }
function run_flattenAllListIndentation() { return runSafely_("Flattened list indentation", flattenAllListIndentation); }
function run_removeLeadingWhitespaceInParagraphText() { return runSafely_("Removed leading whitespace", removeLeadingWhitespaceInParagraphText); }
function run_removeIndents_everything() { return runSafely_("Removed indents everywhere", removeIndents_everything); }
function run_removeExtraEmptyLines() { return runSafely_("Removed extra empty lines", removeExtraEmptyLines); }
