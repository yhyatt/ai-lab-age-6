<p align="center">
  <img src="assets/start.png" width="760" alt="מסך הפתיחה: הרובוט שלומד מאיתנו / The start screen of the activity">
</p>

<h1 align="center">הרובוט שלומד מאיתנו · The robot that learns from us</h1>

<p align="center">
  <a href="https://github.com/yhyatt/ai-lab-age-6/actions/workflows/test.yml"><img src="https://github.com/yhyatt/ai-lab-age-6/actions/workflows/test.yml/badge.svg" alt="Tests"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/code-MIT-blue" alt="Code: MIT"></a>
  <a href="LICENSE-content"><img src="https://img.shields.io/badge/content-CC%20BY%204.0-lightgrey" alt="Content: CC BY 4.0"></a>
</p>

<p align="center" dir="rtl">שיעור של 50 דקות (44 דקות פעילות ו-6 דקות רזרבה) על בינה מלאכותית לילדים בני 6: הכיתה מלמדת רובוט, ו-Claude מצייר סרט מהסיפור של הכיתה.</p>
<p align="center" dir="ltr">A 50-minute lesson (44 minutes of activities and 6 to spare) about AI for six-year-olds: the class teaches a robot, and Claude draws a film from the class's own story.</p>

https://github.com/user-attachments/assets/52728d0e-2ec0-4939-9a7e-0c8a34db3a3b

<p align="center" dir="rtl"><sub>הסרטון של בִּינִי, "מה זה בינה מלאכותית?" (שתי דקות וחצי)</sub></p>
<p align="center" dir="ltr"><sub>Bini's video, "What is AI?" (2.5 minutes)</sub></p>

<table>
  <tr>
    <td><img src="assets/who-learns.png" alt="מי לומד? / Who learns?"></td>
    <td><img src="assets/teach.png" alt="מלמדים את הרובוט / Teaching the robot"></td>
    <td><img src="assets/our-story.png" alt="הסיפור שלנו / Our story"></td>
  </tr>
  <tr>
    <td align="center">מי לומד? · Who learns?</td>
    <td align="center">מלמדים את הרובוט: שמש ונחש · Teach the robot: sun and snake</td>
    <td align="center">הסיפור שלנו: סרט שמצייר Claude · Our story: a film Claude draws</td>
  </tr>
</table>

<p align="center"><a href="#עברית">עברית</a> · <a href="#english">English</a></p>

## עברית

### התחלה מהירה למנחה

**1. עותק משלכם עם Claude חי.** צריך את Claude Code (לשונית Code באפליקציית Claude למחשב, או בשורת הפקודה), מחובר לחשבון claude.ai שלכם, עם אפשרות לפרסם artifacts של claude.ai. מדביקים לו את הבקשה הזו:

> תשכפל את https://github.com/yhyatt/ai-lab-age-6 ותפרסם ממנו artifact ב-claude.ai, כקבצים נפרדים ולא כדף אחד, רק מהקבצים האלה: `index.html`, `voice/clips/*.mp3`, `video/bini-what-is-ai-720p.mp4`, `video/poster.jpg`, `story/demo.json`. תן לו את היכולות `sample` ו-`tts`, ותן לי את הקישור.

Claude עובד בחשבון שלכם. לא צריך שום מפתח. אל תכללו את `.env` או קבצים אחרים מהתיקייה.

**2. להפעיל בכיתה.**
1. במחשב של הכיתה, Chrome מחובר לאותו חשבון Claude. פותחים את הקישור, עוברים למסך מלא ומדליקים רמקול.
2. לוחצים "למבוגר: בדיקת חיבור וקול", מאשרים "Use Claude", ולוחצים שוב. צריך להופיע: "✅ Claude מחובר ורואה ציורים. ✅ הקול המוקלט עובד."
3. מעבירים את הפעילות לפי המדריך (`facilitator-guide-age-6.pdf`). רצוי לעבור עליו פעם אחת לפני השיעור.

**3. בלי Claude.** ב-GitHub לוחצים Code ואז Download ZIP, פותחים את הקובץ ופותחים את `index.html` ב-Chrome. הכול עובד עם גיבויים: בתחנת הסיפור רואים סרט לדוגמה (הוא נטען מ-`story/demo.json`, ולכן נפתח משרת ולא מקובץ בלבד, ואם הוא לא נטען התחנה אומרת זאת). משחק "Claude מנחש" צריך חיבור.

### מה זה
שיעור של 50 דקות על בינה מלאכותית לילדים בני 6, לכל הכיתה מול מקרן: 44 דקות פעילות, לפי הטבלה, ו-6 דקות רזרבה. הילדים לא צריכים לקרוא או להקליד. המבוגר לוחץ ומקריא. הרעיון: מחשב יכול ללמוד מדוגמאות, אנחנו אלה שמלמדים אותו, והוא יכול לטעות, אז בודקים.

| דקות | תחנה |
|---|---|
| 0 עד 5 | הרובוט האנושי (בלי מסך) |
| 5 עד 11 | מי לומד? שישה כרטיסים, קמים או יושבים |
| 11 עד 13 | סרטון על בינה מלאכותית, עם הרובוט ביני |
| 13 עד 23 | מלמדים את הרובוט לזהות שמש ונחש (מציירים, או גוררים דוגמאות מוכנות) |
| 23 עד 25 | משחק התנועה (בלי מסך) |
| 25 עד 29 | המילה הבאה: איך ChatGPT כותב, מנחשים מילה ושאלה מכשילה |
| 29 עד 38 | הסיפור שלנו: הילדים מספרים סיפור, Claude מצייר ממנו סרט (בינתיים משחקים "Claude מנחש"), ורואים את הסרט |
| 38 עד 44 | שלושה כללים ומדליות |

נשאר זמן? "Claude מנחש" (צריך חיבור ל-Claude: הוא מנחש חיה או מאכל סודיים, ומכיר כמעט הכול כי למד מהמון טקסטים). הוראות מלאות למנחה: `guide.html` או `facilitator-guide-age-6.pdf`.

### מה יש כאן
- `index.html`: הדף של השיעור, קובץ אחד.
- `guide.html` ו-`facilitator-guide-age-6.pdf`: המדריך למנחה.
- `voice/`: המשפטים הקבועים של הרובוט, מוקלטים (`lines.js`, `clips/`, `clips.json`, `record.py`).
- `video/`: הסרטון של ביני וסקריפטים ליצירתו.
- `story/`: `demo.json`, סרט הדוגמה של תחנת הסיפור (ציורים מונפשים בקובץ אחד).
- `assets/`: צילומי המסך שמופיעים בראש הדף הזה.
- `tests/`: בדיקות דפדפן.

### בכיתה: פרטיות ורישיון
הסיפור שהמבוגר כותב ומה שהוא מקליד נשלחים ל-Claude כשהוא מחובר, והוא מצייר מהם סרט. לא כותבים שמות של ילדים. הציורים של Claude עוברים סינון: רק צורות ותנועה נכנסים לדף, בלי קוד ובלי קישורים החוצה. אם משתפים או מפרסמים מחדש את הדף, משאירים את הודעות הרישיון: מקשרים ל-`LICENSE` ול-`LICENSE-content`.

### ליצור את הקול
הקול הוא רק להכנה. כדי להפעיל את השיעור לא צריך מפתח.

1. דרושים: Python 3.11 ומעלה, ffmpeg עם libmp3lame, curl, ו-Node 18 ומעלה (לקריאת `lines.js`).
2. מקבלים מפתח Gemini API מ-Google AI Studio.
3. שמים אותו במשתנה סביבה `GEMINI_API_KEY`, או בקובץ `.env` בשורש הפרויקט (מעתיקים את `.env.example`). הקובץ `.env` לא נכנס ל-git. המפתח לא מודפס ולא נכתב לשום קובץ.
4. משנים משפט: מעדכנים את השורה ב-`voice/lines.js` **וגם** את אותו טקסט ב-`index.html`. הם חייבים להיות זהים תו אחר תו.
5. מריצים: `python3 -I voice/record.py`
6. הסקריפט מקליט רק משפטים חדשים (שם הקובץ הוא גיבוב של הטקסט), ומעדכן את `voice/clips.json` ואת השורה `const CLIPS={...};` ב-`index.html`. `--force` מקליט הכול מחדש. `--only N` מקליט משפט אחד (N הוא המיקום, מ-0, ברשימה ש-`node voice/lines.js` מדפיס). תמיד נכללים במפות רק משפטים שיש להם קובץ.
7. מריצים את הבדיקות (`npm test`) כדי לוודא שלאף משפט קבוע אין חסרה הקלטה.

מודל: `gemini-3.1-flash-tts-preview`, קול Puck. נבחר כי דורג ראשון בעברית בזירת ה-TTS של ivrit.ai: https://ivrit-ai-tts-arena-hebrew.hf.space/leaderboard

משפטים ש-Claude או הכיתה ממציאים לא מוקלטים. המבוגר מקריא אותם.

### ליצור מחדש את הסרטון
- `python3 -I video/narrate.py`: הקראה לכל סצנה (`video/scenes.json`), באותו קול. קיים כבר? מדלגים. `--force` יוצר מחדש.
- `python3 -I video/pictures.py`: תמונות (גם כאן `--force` יוצר מחדש), במודל `gemini-3-pro-image`, עם דמות ביני כהפניה (`video/pics/bini.jpg`).
- `python3 -I video/assemble.py`: מחבר הכול עם ffmpeg ל-`video/bini-what-is-ai.mp4`. הסרטון ב-Full HD הזה לא נשמר במאגר (ב-`.gitignore`), רק עותק ה-720p.
- עותק 720p שהדף משתמש בו: `ffmpeg -i video/bini-what-is-ai.mp4 -vf scale=1280:720:out_range=tv,format=yuv420p -c:v libx264 -profile:v high -crf 24 -c:a copy -movflags +faststart video/bini-what-is-ai-720p.mp4`. הפורמט yuv420p גורם לו לעבוד בכל מכשיר, גם ב-Safari ובאייפד.
- אחרי הקלטה מחדש בודקים שוב את זמני החלפת התמונות ב-`assemble.py`.

### לבנות מחדש את ה-PDF
Chrome ללא ממשק, ב-macOS: `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --no-pdf-header-footer --print-to-pdf=facilitator-guide-age-6.pdf guide.html`. ב-Linux או Windows משתמשים בקובץ ההפעלה של Chrome אצלכם.

### בדיקות
`npm install` ואז `npm test`. צריך Node 20 ומעלה ו-Google Chrome מותקן. הבדיקות נכשלות על שגיאות בדף, על משפט קבוע בלי הקלטה או בלי קובץ, על תחנת סרטון שלא הושגה, על סרט שלא נבנה מהסיפור ש-Claude צייר (בבדיקות Claude מדומה), על ציור של Claude שמכיל קוד, קישור חיצוני או תמונה אחרי הסינון, ועל גיבוי שלא נגמר בקול של המחשב.

### GitHub
- **Tests**: רץ על כל pull request ועל כל דחיפה ל-`main`. מריץ `npm ci` ו-`npm test`, ובודק שכל קובץ Python מתקמפל. צילומי המסך מועלים כ-artifact (7 ימים) רק כשריצה נכשלת ויש צילומי מסך.
- **Record voice**: מקליט את משפטי הרובוט עם Gemini ומוסיף את ההקלטות כ-artifact של הריצה. הוא רץ רק ביד, אף פעם לא על pull request, ומסרב לרוץ על `main`.

להוסיף את המפתח: ב-GitHub, Settings, Secrets and variables, Actions, New repository secret, בשם `GEMINI_API_KEY`. או `gh secret set GEMINI_API_KEY` ולהדביק את המפתח כשהוא מבקש. לא כותבים את המפתח בשורת פקודה ולא מכניסים אותו ל-git (הקובץ `.env` לא נכנס ל-git).

להריץ את Record voice על הענף שלכם: לשונית Actions, Record voice, Run workflow, ובוחרים את הענף. או `gh workflow run record-voice.yml --ref <branch> -f force=false`. אפשר גם `-f only=N` למשפט אחד. התהליך לא כותב לענף. בסוף הריצה מורידים מדף הריצה את ה-artifact `voice-clips` (נשמר 7 ימים), מעתיקים את הקבצים שלו (`voice/clips/`, `voice/clips.json`, `index.html`) לאותם נתיבים בענף שלכם, עושים commit ו-push. ואז Tests רץ על ה-pull request כרגיל.

מריצים את Record voice רק על ענף שהקוד שלו נבדק: שלב ההקלטה מריץ את הקוד של הענף הזה עם המפתח. כמו בהרצה מקומית, משפט שכבר יש לו הקלטה לא מוקלט שוב, גם עם `only`, אלא אם מוסיפים `force`.

תהליך שמופעל ביד חייב להיות כבר בענף ברירת המחדל כדי שאפשר יהיה להריץ אותו, אז Record voice זמין רק אחרי שהשינוי הזה ימוזג.

### רישיונות
יוצרים: Yonatan Hyatt ו-Oren Levin.

קוד: MIT (`LICENSE`). תוכן (מדריך, תמונות, קול, סרטון): CC BY 4.0 (`LICENSE-content`). הקול המוקלט של הרובוט, הקריינות והאיורים בסרטון (`video/pics/`) נוצרו במודלים של Google Gemini. את הסרטון חיבר ffmpeg מהקריינות ומהאיורים. הרישיון חל רק על מה שיצרנו: האימוג'י של Apple בצילומי המסך (`assets/`) ובמדריך ה-PDF, והגופנים שמוטמעים ב-PDF, נשארים בתנאים של הבעלים שלהם.

### פרטיות
זו פעילות לימודית. כשמפעילים אותה עם Claude חי, הסיפור שהמבוגר כותב ומה שהוא מקליד נשלחים ל-Claude (של Anthropic), בחשבון של מי שמפעיל את הדף. הדף לא מסנן אותם ולא בודק מה יש בהם.

- מומלץ לעדכן את ההורים לפני הפעילות.
- מי שמעביר את הפעילות: לא מעלים שמות או תמונות של ילדים. בסיפור לא כותבים שם של ילד.
- בלי חיבור ל-Claude, מה שמקלידים לא יוצא מהמחשב. הדף כן טוען את הגופן שלו מ-Google Fonts.

אין בדף, במדריך ובבדיקות שמות או תמונות של ילדים. לא מוסיפים כאלה.

## English

### Quick start for the facilitator

**1. Your own copy with live Claude.** You need Claude Code (the Code tab in the Claude desktop app, or the command line), signed in to your claude.ai account and able to publish claude.ai artifacts. Paste this request:

> Clone https://github.com/yhyatt/ai-lab-age-6 and publish a claude.ai artifact from it as separate files, not one page, using only these files: `index.html`, `voice/clips/*.mp3`, `video/bini-what-is-ai-720p.mp4`, `video/poster.jpg`, `story/demo.json`. Give it the capabilities `sample` and `tts`, and give me the link.

Claude runs on your own account. No key is needed. Do not include `.env` or any other file from the folder.

**2. Launch it in class.**
1. On the class computer, Chrome signed in to the same Claude account. Open the link, go full screen and turn on the speakers.
2. Press "למבוגר: בדיקת חיבור וקול", approve "Use Claude", and press it again. It should show "✅ Claude מחובר ורואה ציורים. ✅ הקול המוקלט עובד."
3. Run the activity with the guide (`facilitator-guide-age-6.pdf`). Go through it once before the lesson.

**3. Without Claude.** On GitHub press Code, then Download ZIP, unzip it and open `index.html` in Chrome. Everything works with fallbacks: the story station shows a demo film (loaded from `story/demo.json`, so it needs a server or the published artifact, and if it does not load the station says so). The "Claude מנחש" game needs Claude.

### What it is
A 50-minute classroom activity about AI for six-year-olds, for the whole class in front of a projector: 44 minutes of activities, as in the table, and 6 to spare. The children do not read or type. The adult clicks and reads aloud. The idea: a computer can learn from examples, we are the ones who teach it, and it can be wrong, so we check.

| Minutes | Station |
|---|---|
| 0 to 5 | The human robot (no screen) |
| 5 to 11 | Who learns? Six cards, stand up or sit down |
| 11 to 13 | A video about AI with the robot Bini |
| 13 to 23 | Teach the robot to tell a sun from a snake (draw, or drag ready-made examples) |
| 23 to 25 | Movement game (no screen) |
| 25 to 29 | The next word: how ChatGPT writes, guessing a word and a trick question |
| 29 to 38 | Our story: the children tell a story, Claude draws a film from it (meanwhile they play "Claude guesses"), and we watch the film |
| 38 to 44 | Three safety rules and medals |

Time left? "Claude guesses" (needs Claude: it guesses a secret animal or food, and knows almost everything because it learned from huge amounts of text). Full instructions for the adult: `guide.html` or `facilitator-guide-age-6.pdf`.

### What is here
- `index.html`: the class page, one file.
- `guide.html` and `facilitator-guide-age-6.pdf`: the facilitator guide.
- `voice/`: the robot's fixed lines, recorded (`lines.js`, `clips/`, `clips.json`, `record.py`).
- `video/`: the Bini video and the scripts that make it.
- `story/`: `demo.json`, the demo film of the story station (animated drawings in one file).
- `assets/`: the screenshots shown at the top of this page.
- `tests/`: browser tests.

### In class: privacy and licence
The story the adult writes, and anything else the adult types, is sent to Claude when it is connected, and Claude draws a film from it. Never write children's names. Claude's drawings are filtered: only shapes and motion reach the page, with no code and no links to anything outside. If you share or republish the page, keep the licence notices: link `LICENSE` and `LICENSE-content`.

### Creating the audio
The audio is only needed for preparation. Running the activity needs no key.

1. Requirements: Python 3.11+, ffmpeg with libmp3lame, curl, and Node 18+ (to read `lines.js`).
2. Get a Gemini API key from Google AI Studio.
3. Put it in the environment variable `GEMINI_API_KEY`, or in a `.env` file at the repo root (copy `.env.example`). `.env` is gitignored. The key is never printed or written to any file.
4. To change a line, edit it in `voice/lines.js` **and** the same text in `index.html`. They must match character for character.
5. Run: `python3 -I voice/record.py`
6. It records only new lines (files are named by a hash of the text), then updates `voice/clips.json` and the `const CLIPS={...};` line in `index.html`. `--force` re-records everything. `--only N` records one line (N is its zero-based position in the list `node voice/lines.js` prints). The maps only ever list lines that have a file.
7. Run the tests (`npm test`) to check that no fixed line is missing a recording.

Model: `gemini-3.1-flash-tts-preview`, voice Puck. It was chosen because it ranked first for Hebrew on the ivrit.ai TTS arena: https://ivrit-ai-tts-arena-hebrew.hf.space/leaderboard

Lines that Claude or the class make up are not recorded. The adult reads them.

### Re-making the video
- `python3 -I video/narrate.py`: narration for each scene (`video/scenes.json`), same voice. Existing files are skipped, `--force` re-creates them.
- `python3 -I video/pictures.py`: pictures (also skips existing, `--force` re-creates) with `gemini-3-pro-image`, using the Bini reference `video/pics/bini.jpg`.
- `python3 -I video/assemble.py`: puts it together with ffmpeg into `video/bini-what-is-ai.mp4`. This full-HD video is not kept in the repo (gitignored), only the 720p copy is.
- The 720p copy the page uses: `ffmpeg -i video/bini-what-is-ai.mp4 -vf scale=1280:720:out_range=tv,format=yuv420p -c:v libx264 -profile:v high -crf 24 -c:a copy -movflags +faststart video/bini-what-is-ai-720p.mp4`. The yuv420p format makes it play on every device, including Safari and iPad.
- After re-recording, recheck the picture switch times in `assemble.py`.

### Rebuilding the PDF
Headless Chrome, on macOS: `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --no-pdf-header-footer --print-to-pdf=facilitator-guide-age-6.pdf guide.html`. On Linux or Windows use your Chrome binary.

### Tests
`npm install`, then `npm test`. Needs Node 20+ and Google Chrome installed. The tests fail on page errors, on a fixed line with no recording or no file, on the video station not being reached, on a film not built from the story and drawings Claude made (Claude is mocked in the tests), on a Claude drawing that still holds code, an outside link or an image after filtering, and when the fallback does not end on the computer voice.

### GitHub
- **Tests**: runs on every pull request and every push to `main`. It runs `npm ci` and `npm test`, and checks that every Python file compiles. Screenshots are uploaded as an artifact (7 days) only when a run fails and screenshots exist.
- **Record voice**: records the robot's lines with Gemini and attaches the recordings to the run as an artifact. It only runs by hand, never on a pull request, and it refuses to run on `main`.

To add the key: on GitHub, Settings, Secrets and variables, Actions, New repository secret, named `GEMINI_API_KEY`. Or run `gh secret set GEMINI_API_KEY` and paste the key when it asks. Never put the key in a command line, and never commit it (`.env` is gitignored).

To run Record voice on your branch: Actions tab, Record voice, Run workflow, and choose your branch. Or `gh workflow run record-voice.yml --ref <branch> -f force=false`. You can also pass `-f only=N` for one line. The workflow never writes to your branch. When the run ends, download the `voice-clips` artifact from the run page (kept 7 days), copy its files (`voice/clips/`, `voice/clips.json`, `index.html`) over the same paths in your branch, then commit and push. The Tests workflow then runs on your pull request as usual.

Run Record voice only on a branch whose code you have reviewed: the recording step runs that branch's code with the key. As when run locally, a line that already has a recording is not recorded again, `only` included, unless you also set `force`.

A workflow that is started by hand must already exist on the default branch before it can be run, so Record voice becomes available only after this change is merged.

### Licences
Authors: Yonatan Hyatt and Oren Levin.

Code: MIT (`LICENSE`). Content (guide, pictures, audio, video): CC BY 4.0 (`LICENSE-content`). The robot's recorded lines, the narration and the video's pictures (`video/pics/`) were generated with Google Gemini models. ffmpeg put the video together from the narration and the pictures. The licence covers only what we made: Apple's emoji drawings in the screenshots (`assets/`) and the PDF guide, and the fonts embedded in the PDF, keep their owners' terms.

### Privacy
This is a learning activity. When it runs with live Claude, the story the adult writes and anything else the adult types are sent to Claude (by Anthropic), under the account of whoever runs the page. The page does not filter or check them.

- We suggest telling parents before the activity.
- Whoever runs it: do not upload children's names or photos. The story never names a child.
- Without a Claude connection, typed text never leaves the computer. The page does load its font from Google Fonts.

The page, the guide and the tests contain no children's names or photos. Do not add any.
